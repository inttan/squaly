import { createClient as createBrowserClient } from "@/lib/supabase/client";
import { emptyScores, overallScore } from "@/lib/iso9126";
import type { CreateReviewInput, Review } from "@/lib/types";
import { isSupabaseConfigured } from "@/lib/supabase/client";

function requireClient() {
  if (!isSupabaseConfigured()) {
    throw new Error(
      "Supabase belum dikonfigurasi. Login diperlukan untuk menyimpan review."
    );
  }
  const supabase = createBrowserClient();
  if (!supabase) {
    throw new Error("Gagal menginisialisasi Supabase client.");
  }
  return supabase;
}

export async function listReviews(): Promise<Review[]> {
  const supabase = requireClient();

  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as Review[];
}

export async function getReview(id: string): Promise<Review | null> {
  const supabase = requireClient();

  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data as Review | null;
}

export async function createReview(input: CreateReviewInput): Promise<Review> {
  const supabase = requireClient();
  const scores = input.scores ?? emptyScores();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Anda harus masuk untuk membuat review.");
  }

  const { data, error } = await supabase
    .from("reviews")
    .insert({
      title: input.title,
      target_url: input.target_url ?? null,
      target_type: input.target_type,
      description: input.description ?? null,
      mode: input.mode,
      status: "completed" as const,
      scores,
      overall_score: overallScore(scores),
      summary: input.summary ?? null,
      strengths: input.strengths ?? [],
      weaknesses: input.weaknesses ?? [],
      recommendations: input.recommendations ?? [],
      user_id: user.id,
    })
    .select("*")
    .single();

  if (error) throw error;
  return data as Review;
}

export async function deleteReview(id: string): Promise<boolean> {
  const supabase = requireClient();
  const { error } = await supabase.from("reviews").delete().eq("id", id);
  if (error) throw error;
  return true;
}
