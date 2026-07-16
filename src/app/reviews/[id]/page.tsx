"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ReviewDetail } from "@/components/reviews/review-detail";
import { getReview } from "@/lib/reviews";
import type { Review } from "@/lib/types";
import { buttonVariants } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export default function ReviewDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [review, setReview] = useState<Review | null>(null);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const data = await getReview(id);
      if (cancelled) return;
      if (!data) setMissing(true);
      else setReview(data);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-24 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
              Memuat review…
            </div>
          ) : missing || !review ? (
            <div className="py-24 text-center">
              <h1 className="font-heading text-xl font-semibold">
                Review tidak ditemukan
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Mungkin sudah dihapus atau ID-nya salah.
              </p>
              <Link
                href="/dashboard"
                className={`${buttonVariants()} mt-6`}
              >
                Kembali ke dashboard
              </Link>
            </div>
          ) : (
            <ReviewDetail review={review} />
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
