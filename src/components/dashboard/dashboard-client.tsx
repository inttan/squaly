"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { listReviews, deleteReview } from "@/lib/reviews";
import type { Review } from "@/lib/types";
import { ReviewCard } from "@/components/reviews/review-card";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { FileSearch, Loader2, Plus, RefreshCw, Trash2 } from "lucide-react";
import { toast } from "sonner";

export function DashboardClient() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<Review | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const data = await listReviews();
      setReviews(data);
    } catch {
      toast.error("Gagal memuat review");
    } finally {
      setLoading(false);
    }
  }

  // Initial load: avoid sync setState in effect (react-hooks/set-state-in-effect)
  useEffect(() => {
    let cancelled = false;
    void listReviews()
      .then((data) => {
        if (!cancelled) setReviews(data);
      })
      .catch(() => {
        if (!cancelled) toast.error("Gagal memuat review");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteReview(deleteTarget.id);
      setReviews((prev) => prev.filter((r) => r.id !== deleteTarget.id));
      toast.success("Review dihapus");
      setDeleteTarget(null);
    } catch {
      toast.error("Gagal menghapus review");
    } finally {
      setDeleting(false);
    }
  }

  const avgOverall =
    reviews.length === 0
      ? 0
      : Math.round(
          reviews.reduce((a, r) => a + r.overall_score, 0) / reviews.length
        );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1 text-[11px] font-bold tracking-[0.12em] text-brand uppercase">
            Meja kerja
          </p>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
            Panel skor
          </h1>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            Semua lembar mutu tersimpan di browser ini.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={load}
            disabled={loading}
            className="rounded-lg"
          >
            <RefreshCw
              className={loading ? "size-3.5 animate-spin" : "size-3.5"}
            />
            Muat ulang
          </Button>
          <Link
            href="/reviews/new"
            className={cn(buttonVariants({ size: "sm" }), "gap-1.5 rounded-lg")}
          >
            <Plus className="size-3.5" />
            Asesmen baru
          </Link>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Total asesmen" value={String(reviews.length)} accent />
        <Stat
          label="Via AI"
          value={String(reviews.filter((r) => r.mode === "ai").length)}
        />
        <Stat
          label="Rata-rata overall"
          value={reviews.length ? String(avgOverall) : "—"}
        />
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-44 animate-pulse rounded-xl border border-border/60 bg-muted/40"
            />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-brand/25 bg-gradient-to-b from-brand/[0.05] to-transparent px-6 py-16 text-center sm:py-20">
          <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-brand/10 ring-1 ring-brand/15">
            <FileSearch className="size-5 text-brand" />
          </div>
          <h2 className="font-heading text-base font-bold">
            Belum ada asesmen
          </h2>
          <p className="mt-1 max-w-xs text-sm text-muted-foreground">
            Mulai dengan metode manual atau AI.
          </p>
          <Link
            href="/reviews/new"
            className={cn(buttonVariants(), "mt-5 gap-1.5 rounded-lg")}
          >
            <Plus className="size-3.5" />
            Asesmen baru
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {reviews.map((review) => (
            <div key={review.id} className="group relative">
              <ReviewCard review={review} />
              <button
                type="button"
                className="absolute right-3 top-3 z-10 rounded-md bg-card/95 px-2.5 py-1 text-[11px] font-semibold text-muted-foreground opacity-100 shadow-sm ring-1 ring-border/80 transition-all hover:bg-destructive/10 hover:text-destructive sm:opacity-0 sm:group-hover:opacity-100"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setDeleteTarget(review);
                }}
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
      )}

      <Dialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open && !deleting) setDeleteTarget(null);
        }}
      >
        <DialogContent
          showCloseButton={false}
          className="w-[calc(100%-2rem)] max-w-sm gap-0 overflow-hidden rounded-2xl border-border/70 p-0 sm:max-w-sm"
        >
          <div className="px-6 pt-6 pb-2">
            <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-destructive/10 ring-1 ring-destructive/15">
              <Trash2 className="size-5 text-destructive" />
            </div>
            <DialogHeader className="gap-2 text-center sm:text-center">
              <DialogTitle className="font-heading text-lg font-bold tracking-tight">
                Hapus review?
              </DialogTitle>
              <DialogDescription className="text-sm leading-relaxed">
                {deleteTarget ? (
                  <>
                    <span className="font-medium text-foreground">
                      {deleteTarget.title}
                    </span>
                    <br />
                    akan dihapus permanen dan tidak bisa dikembalikan.
                  </>
                ) : (
                  "Review akan dihapus permanen."
                )}
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="flex flex-col gap-2 px-6 pt-4 pb-6 sm:flex-row-reverse">
            <Button
              type="button"
              variant="destructive"
              className="h-10 w-full rounded-xl sm:flex-1"
              disabled={deleting}
              onClick={confirmDelete}
            >
              {deleting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Menghapus…
                </>
              ) : (
                "Hapus"
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-10 w-full rounded-xl sm:flex-1"
              disabled={deleting}
              onClick={() => setDeleteTarget(null)}
            >
              Batal
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border px-4 py-4 shadow-sm backdrop-blur-sm",
        accent
          ? "border-brand/20 bg-gradient-to-br from-brand/10 to-card"
          : "border-border/70 bg-card/90"
      )}
    >
      <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
        {label}
      </p>
      <p
        className={cn(
          "mt-1.5 font-heading text-2xl font-extrabold tabular-nums tracking-tight sm:text-3xl",
          accent && "text-gradient"
        )}
      >
        {value}
      </p>
    </div>
  );
}
