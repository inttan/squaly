import type { CharacteristicScores } from "./iso9126";

export type ReviewMode = "manual" | "ai";
export type TargetType = "website" | "application";
export type ReviewStatus = "draft" | "completed" | "processing" | "failed";

export interface Review {
  id: string;
  user_id: string | null;
  title: string;
  target_url: string | null;
  target_type: TargetType;
  description: string | null;
  mode: ReviewMode;
  status: ReviewStatus;
  scores: CharacteristicScores;
  overall_score: number;
  summary: string | null;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  ai_raw: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

export interface CreateReviewInput {
  title: string;
  target_url?: string;
  target_type: TargetType;
  description?: string;
  mode: ReviewMode;
  scores?: CharacteristicScores;
  summary?: string;
  strengths?: string[];
  weaknesses?: string[];
  recommendations?: string[];
}

export interface AiReviewResult {
  scores: CharacteristicScores;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}
