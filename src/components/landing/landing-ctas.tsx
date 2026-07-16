"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useUser } from "@/hooks/use-user";

export function LandingHeroCtas() {
  const { isAuthenticated, loading } = useUser();

  if (loading) {
    return (
      <div className="mt-8 flex justify-center gap-3">
        <div className="h-11 w-32 animate-pulse rounded-full bg-muted" />
        <div className="h-11 w-36 animate-pulse rounded-full bg-muted" />
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/reviews/new"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-11 rounded-full px-6 text-[15px] font-semibold"
          )}
        >
          Review baru
        </Link>
        <Link
          href="/dashboard"
          className={cn(
            buttonVariants({ size: "lg", variant: "outline" }),
            "h-11 rounded-full px-6 text-[15px] font-semibold"
          )}
        >
          Buka dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
      <Link
        href="/signup"
        className={cn(
          buttonVariants({ size: "lg" }),
          "h-11 rounded-full px-6 text-[15px] font-semibold"
        )}
      >
        Mulai gratis
      </Link>
      <Link
        href="/#how"
        className={cn(
          buttonVariants({ size: "lg", variant: "outline" }),
          "h-11 rounded-full px-6 text-[15px] font-semibold"
        )}
      >
        Lihat cara kerja
      </Link>
    </div>
  );
}

export function LandingFooterCtas() {
  const { isAuthenticated, loading } = useUser();

  if (loading) {
    return (
      <div className="mt-8 flex justify-center gap-3">
        <div className="h-11 w-36 animate-pulse rounded-full bg-background/20" />
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/reviews/new"
          className="inline-flex h-11 items-center rounded-full bg-brand px-6 text-[15px] font-semibold text-brand-foreground"
        >
          Review baru
        </Link>
        <Link
          href="/dashboard"
          className="inline-flex h-11 items-center rounded-full border border-background/25 px-6 text-[15px] font-semibold text-background hover:bg-background/10"
        >
          Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
      <Link
        href="/signup"
        className="inline-flex h-11 items-center rounded-full bg-brand px-6 text-[15px] font-semibold text-brand-foreground"
      >
        Buat akun gratis
      </Link>
      <Link
        href="/login"
        className="inline-flex h-11 items-center rounded-full border border-background/25 px-6 text-[15px] font-semibold text-background hover:bg-background/10"
      >
        Sudah punya akun
      </Link>
    </div>
  );
}
