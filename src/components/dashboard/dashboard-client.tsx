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

  useEffect(() => {
    load();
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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Dashboard
          </h1>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={load}
            disabled={loading}
            className="rounded-full"
          >
            <RefreshCw
              className={loading ? "size-3.5 animate-spin" : "size-3.5"}
            />
            Refresh
          </Button>
          <Link
            href="/reviews/new"
            className={cn(buttonVariants({ size: "sm" }), "gap-1.5 rounded-full")}
          >
            <Plus className="size-3.5" />
            Review baru
          </Link>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Total review" value={String(reviews.length)} />
        <Stat
          label="Review AI"
          value={String(reviews.filter((r) => r.mode === "ai").length)}
        />
        <Stat
          label="Rata-rata skor"
          value={reviews.length ? String(avgOverall) : "—"}
        />
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-40 animate-pulse rounded-xl border border-border bg-muted/40"
            />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border px-6 py-20 text-center">
          <div className="mb-4 flex size-11 items-center justify-center rounded-full bg-muted">
            <FileSearch className="size-4 text-muted-foreground" />
          </div>
          <h2 className="font-heading text-base font-semibold">
            Belum ada review
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Mulai dengan manual atau AI.
          </p>
          <Link
            href="/reviews/new"
            className={cn(buttonVariants(), "mt-5 gap-1.5 rounded-full")}
          >
            <Plus className="size-3.5" />
            Review baru
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <div key={review.id} className="group relative">
              <ReviewCard review={review} />
              <button
                type="button"
                className="absolute right-3 top-3 z-10 rounded-md bg-background/90 px-2 py-1 text-[11px] font-medium text-muted-foreground opacity-100 shadow-sm ring-1 ring-border transition-colors hover:bg-muted hover:text-foreground sm:opacity-0 sm:group-hover:opacity-100"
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
          className="w-[calc(100%-2rem)] max-w-sm gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-sm"
        >
          <div className="px-6 pt-6 pb-2">
            <div className="mx-auto mb-4 flex size-11 items-center justify-center rounded-full bg-destructive/10">
              <Trash2 className="size-5 text-destructive" />
            </div>
            <DialogHeader className="gap-2 text-center sm:text-center">
              <DialogTitle className="font-heading text-lg font-semibold tracking-tight">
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
              className="h-10 w-full rounded-full sm:flex-1"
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
              className="h-10 w-full rounded-full sm:flex-1"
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

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card px-4 py-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-heading text-2xl font-semibold tabular-nums tracking-tight">
        {value}
      </p>
    </div>
  );
}
