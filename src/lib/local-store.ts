import type { Review } from "./types";
import type { CreateReviewInput } from "./types";
import { emptyScores, overallScore } from "./iso9126";

const STORAGE_KEY = "isonorm-reviews-v1";

function readAll(): Review[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Review[];
  } catch {
    return [];
  }
}

function writeAll(reviews: Review[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
}

function uid() {
  return crypto.randomUUID();
}

export const localStore = {
  list(): Review[] {
    return readAll().sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  },

  get(id: string): Review | null {
    return readAll().find((r) => r.id === id) ?? null;
  },

  create(input: CreateReviewInput): Review {
    const now = new Date().toISOString();
    const scores = input.scores ?? emptyScores();
    const review: Review = {
      id: uid(),
      user_id: "local",
      title: input.title,
      target_url: input.target_url ?? null,
      target_type: input.target_type,
      description: input.description ?? null,
      mode: input.mode,
      status: "completed",
      scores,
      overall_score: overallScore(scores),
      summary: input.summary ?? null,
      strengths: input.strengths ?? [],
      weaknesses: input.weaknesses ?? [],
      recommendations: input.recommendations ?? [],
      ai_raw: null,
      created_at: now,
      updated_at: now,
    };
    const all = readAll();
    all.unshift(review);
    writeAll(all);
    return review;
  },

  update(id: string, patch: Partial<Review>): Review | null {
    const all = readAll();
    const idx = all.findIndex((r) => r.id === id);
    if (idx === -1) return null;
    const next: Review = {
      ...all[idx],
      ...patch,
      updated_at: new Date().toISOString(),
      overall_score: patch.scores
        ? overallScore(patch.scores)
        : all[idx].overall_score,
    };
    all[idx] = next;
    writeAll(all);
    return next;
  },

  remove(id: string): boolean {
    const all = readAll();
    const next = all.filter((r) => r.id !== id);
    if (next.length === all.length) return false;
    writeAll(next);
    return true;
  },
};
