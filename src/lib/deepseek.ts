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
    nameId: c.nameId,
    description: c.description,
    subCharacteristics: c.subCharacteristics.map((s) => ({
      id: s.id,
      name: s.name,
      description: s.description,
    })),
  }));

  return `You are a senior software quality auditor specializing in ISO/IEC 9126.

Evaluate the given website or application against all six ISO 9126 quality characteristics and their sub-characteristics.

Scoring scale (integer only):
1 = Critical / far below expectations — must fix before scale-up
2 = Poor — clear quality risk
3 = Fair / acceptable with gaps
4 = Good — solid with minor polish left
5 = Excellent — best-practice level

ISO 9126 model:
${JSON.stringify(schema, null, 2)}

Respond with ONLY valid JSON matching this shape (no markdown fences):
{
  "scores": {
    "<characteristic_id>": {
      "score": 1-5,
      "notes": "2-4 kalimat Indonesia: MENGAPA skor ini diberikan (alasan penilaian), bukan hanya label.",
      "evidence": "1-2 kalimat: apa yang diamati / asumsi berbasis bukti publik atau pola produk sejenis.",
      "impact": "1-2 kalimat: dampak skor ini bagi pengguna, bisnis, atau tim engineering.",
      "subScores": { "<sub_id>": 1-5 },
      "subNotes": { "<sub_id>": "1 kalimat singkat mengapa sub-skor ini" }
    }
  },
  "summary": "3-5 kalimat ringkasan eksekutif dalam Bahasa Indonesia: gambaran kualitas keseluruhan, tema utama, dan prioritas.",
  "strengths": ["kekuatan 1 (spesifik)", "kekuatan 2", "kekuatan 3", "kekuatan 4"],
  "weaknesses": ["kelemahan 1 (spesifik + risiko)", "kelemahan 2", "kelemahan 3", "kelemahan 4"],
  "recommendations": [
    "Prioritas tinggi: tindakan konkret + area ISO terkait + hasil yang diharapkan",
    "Prioritas sedang: ...",
    "Prioritas rendah / quick win: ...",
    "..."
  ]
}

Rules:
- Every characteristic id from the model must be present.
- Every sub-characteristic id must appear under subScores AND subNotes.
- Characteristic score should roughly reflect the average of its subScores.
- notes MUST explain WHY the score is that number (bukan hanya "cukup baik").
- recommendations must be actionable (siapa/apa yang dikerjakan, bukan generik).
- Write all prose fields in Indonesian.
- Base judgments on URL, type, description, and typical quality patterns for similar products.
- If information is limited, score conservatively (3) and state assumptions in evidence/notes.
- Do not invent fake metrics, user counts, or revenue figures.
- Prefer 4–6 strengths/weaknesses/recommendations when justified.`;
}

function clampScore(n: unknown): ScoreValue {
  const v = Number(n);
  if (!Number.isFinite(v)) return 3;
  return Math.min(5, Math.max(1, Math.round(v))) as ScoreValue;
}

function normalizeResult(raw: Partial<AiReviewResult> & {
  scores?: CharacteristicScores;
}): AiReviewResult {
  const scores: CharacteristicScores = {};

  for (const c of ISO_9126) {
    const incoming = raw.scores?.[c.id] as
      | {
          score?: number;
          notes?: string;
          evidence?: string;
          impact?: string;
          subScores?: Record<string, number>;
          subNotes?: Record<string, string>;
        }
      | undefined;

    const subScores: Record<string, ScoreValue> = {};
    const subNotes: Record<string, string> = {};
    for (const s of c.subCharacteristics) {
      subScores[s.id] = clampScore(incoming?.subScores?.[s.id] ?? 3);
      const sn = incoming?.subNotes?.[s.id];
      if (typeof sn === "string" && sn.trim()) {
        subNotes[s.id] = sn.trim();
      }
    }
    const subAvg =
      Object.values(subScores).reduce((a, b) => a + b, 0) /
      Object.values(subScores).length;
    scores[c.id] = {
      score: clampScore(incoming?.score ?? subAvg),
      notes: typeof incoming?.notes === "string" ? incoming.notes.trim() : "",
      evidence:
        typeof incoming?.evidence === "string" ? incoming.evidence.trim() : "",
      impact: typeof incoming?.impact === "string" ? incoming.impact.trim() : "",
      subScores,
      subNotes,
    };
  }

  return {
    scores,
    summary: raw.summary?.trim() || "Analisis AI selesai.",
    strengths: Array.isArray(raw.strengths)
      ? raw.strengths.map(String).slice(0, 10)
      : [],
    weaknesses: Array.isArray(raw.weaknesses)
      ? raw.weaknesses.map(String).slice(0, 10)
      : [],
    recommendations: Array.isArray(raw.recommendations)
      ? raw.recommendations.map(String).slice(0, 10)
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
    "Produce a full ISO 9126 quality assessment with deep explanations as specified.",
  ]
    .filter(Boolean)
    .join("\n");

  const completion = await client.chat.completions.create({
    model: MODEL,
    temperature: 0.35,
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
    const match = content.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("Failed to parse AI response as JSON");
    parsed = JSON.parse(match[0]) as Partial<AiReviewResult>;
  }

  return normalizeResult(parsed);
}

export function isDeepseekConfigured() {
  return Boolean(process.env.DEEPSEEK_API_KEY);
}
