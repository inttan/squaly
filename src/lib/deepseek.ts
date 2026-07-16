import OpenAI from "openai";
import { ISO_9126, type CharacteristicScores, type ScoreValue } from "./iso9126";
import type { AiReviewResult, TargetType } from "./types";

const MODEL = "deepseek-v4-flash";

function getClient() {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    throw new Error(
      "AI API key is not set. Add DEEPSEEK_API_KEY to your .env.local file."
    );
  }

  return new OpenAI({
    apiKey,
    baseURL: "https://api.deepseek.com",
  });
}

function buildSystemPrompt() {
  const schema = ISO_9126.map((c) => ({
    id: c.id,
    name: c.name,
    description: c.description,
    subCharacteristics: c.subCharacteristics.map((s) => ({
      id: s.id,
      name: s.name,
      description: s.description,
    })),
  }));

  return `You are an expert software quality auditor specializing in ISO/IEC 9126.

Evaluate the given website or application against all six ISO 9126 quality characteristics and their sub-characteristics.

Scoring scale (integer only):
1 = Critical / far below expectations
2 = Poor
3 = Fair / acceptable with gaps
4 = Good
5 = Excellent

ISO 9126 model:
${JSON.stringify(schema, null, 2)}

Respond with ONLY valid JSON matching this shape (no markdown fences):
{
  "scores": {
    "<characteristic_id>": {
      "score": 1-5,
      "notes": "brief evidence-based note in Indonesian",
      "subScores": { "<sub_id>": 1-5 }
    }
  },
  "summary": "2-4 sentence overall assessment in Indonesian",
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "weaknesses": ["weakness 1", "weakness 2", "weakness 3"],
  "recommendations": ["actionable rec 1", "actionable rec 2", "actionable rec 3"]
}

Rules:
- Every characteristic id from the model must be present.
- Every sub-characteristic id must be present under subScores.
- Characteristic score should roughly reflect the average of its subScores.
- Base judgments on the provided URL, type, description, and public knowledge of typical quality patterns for similar products.
- If information is limited, score conservatively (3) and state assumptions in notes.
- Write notes, summary, strengths, weaknesses, and recommendations in Indonesian.
- Do not invent fake metrics or user counts.`;
}

function clampScore(n: unknown): ScoreValue {
  const v = Number(n);
  if (!Number.isFinite(v)) return 3;
  return Math.min(5, Math.max(1, Math.round(v))) as ScoreValue;
}

function normalizeResult(raw: Partial<AiReviewResult>): AiReviewResult {
  const scores: CharacteristicScores = {};

  for (const c of ISO_9126) {
    const incoming = raw.scores?.[c.id];
    const subScores: Record<string, ScoreValue> = {};
    for (const s of c.subCharacteristics) {
      subScores[s.id] = clampScore(incoming?.subScores?.[s.id] ?? 3);
    }
    const subAvg =
      Object.values(subScores).reduce((a, b) => a + b, 0) /
      Object.values(subScores).length;
    scores[c.id] = {
      score: clampScore(incoming?.score ?? subAvg),
      notes: incoming?.notes ?? "",
      subScores,
    };
  }

  return {
    scores,
    summary: raw.summary?.trim() || "Analisis AI selesai.",
    strengths: Array.isArray(raw.strengths)
      ? raw.strengths.map(String).slice(0, 8)
      : [],
    weaknesses: Array.isArray(raw.weaknesses)
      ? raw.weaknesses.map(String).slice(0, 8)
      : [],
    recommendations: Array.isArray(raw.recommendations)
      ? raw.recommendations.map(String).slice(0, 8)
      : [],
  };
}

export async function runAiReview(input: {
  title: string;
  target_url?: string;
  target_type: TargetType;
  description?: string;
}): Promise<AiReviewResult> {
  const client = getClient();

  const userPrompt = [
    `Title: ${input.title}`,
    `Type: ${input.target_type}`,
    input.target_url ? `URL: ${input.target_url}` : null,
    input.description ? `Description / context:\n${input.description}` : null,
    "",
    "Produce a full ISO 9126 quality assessment as specified.",
  ]
    .filter(Boolean)
    .join("\n");

  const completion = await client.chat.completions.create({
    model: MODEL,
    temperature: 0.3,
    messages: [
      { role: "system", content: buildSystemPrompt() },
      { role: "user", content: userPrompt },
    ],
    response_format: { type: "json_object" },
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new Error("Empty response from AI");
  }

  let parsed: Partial<AiReviewResult>;
  try {
    parsed = JSON.parse(content) as Partial<AiReviewResult>;
  } catch {
    // Try to extract JSON if model wrapped it
    const match = content.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("Failed to parse AI response as JSON");
    parsed = JSON.parse(match[0]) as Partial<AiReviewResult>;
  }

  return normalizeResult(parsed);
}

export function isDeepseekConfigured() {
  return Boolean(process.env.DEEPSEEK_API_KEY);
}
