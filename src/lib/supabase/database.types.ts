import type { CharacteristicScores } from "../iso9126";
import type { ReviewMode, ReviewStatus, TargetType } from "../types";

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      reviews: {
        Row: {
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
          ai_raw: Json | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          title: string;
          target_url?: string | null;
          target_type?: TargetType;
          description?: string | null;
          mode: ReviewMode;
          status?: ReviewStatus;
          scores?: CharacteristicScores;
          overall_score?: number;
          summary?: string | null;
          strengths?: string[];
          weaknesses?: string[];
          recommendations?: string[];
          ai_raw?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          title?: string;
          target_url?: string | null;
          target_type?: TargetType;
          description?: string | null;
          mode?: ReviewMode;
          status?: ReviewStatus;
          scores?: CharacteristicScores;
          overall_score?: number;
          summary?: string | null;
          strengths?: string[];
          weaknesses?: string[];
          recommendations?: string[];
          ai_raw?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
