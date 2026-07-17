import { localStore } from "@/lib/local-store";
import type { CreateReviewInput, Review } from "@/lib/types";

/** Guest-mode reviews — stored in the browser (localStorage). */
export async function listReviews(): Promise<Review[]> {
  return localStore.list();
}

export async function getReview(id: string): Promise<Review | null> {
  return localStore.get(id);
}

export async function createReview(input: CreateReviewInput): Promise<Review> {
  return localStore.create(input);
}

export async function deleteReview(id: string): Promise<boolean> {
  return localStore.remove(id);
}
