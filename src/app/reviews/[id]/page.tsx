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
        <div className="app-shell max-w-5xl py-8 sm:py-10 lg:py-12">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-24 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
              Memuat lembar mutu…
            </div>
          ) : missing || !review ? (
            <div className="py-24 text-center">
              <h1 className="font-heading text-xl font-extrabold">
                Asesmen tidak ditemukan
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Mungkin sudah dihapus atau ID-nya salah.
              </p>
              <Link
                href="/dashboard"
                className={`${buttonVariants()} mt-6 rounded-lg`}
              >
                Kembali ke panel skor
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
