"use client";

import type { User } from "@supabase/supabase-js";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  ChevronRight,
  LayoutDashboard,
  LogIn,
  LogOut,
  ClipboardPlus,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { name: "Cara kerja", href: "/#how" },
  { name: "Produk", href: "/#product" },
  { name: "ISO 9126", href: "/#iso" },
  { name: "FAQ", href: "/#faq" },
];

interface LandingMobileNavProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isAuthenticated: boolean;
  user: User | null;
  onLogout: () => void;
}

export function LandingMobileNav({
  open,
  onOpenChange,
  isAuthenticated,
  user,
  onLogout,
}: LandingMobileNavProps) {
  const displayName =
    (user?.user_metadata?.full_name as string | undefined)?.trim() ||
    user?.email?.split("@")[0] ||
    "Pengguna";

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger
        render={
          <button
            type="button"
            aria-label="Buka menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-background text-foreground shadow-sm transition-colors hover:bg-muted lg:hidden"
          />
        }
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          className="size-4"
        >
          <path d="M4 5h16" />
          <path d="M4 12h16" />
          <path d="M4 19h16" />
        </svg>
      </SheetTrigger>

      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-[min(100vw-1.25rem,22rem)] gap-0 border-l border-border/80 bg-background p-0 sm:max-w-sm"
      >
        <div className="relative overflow-hidden border-b border-border/70 bg-[linear-gradient(145deg,oklch(0.97_0.02_50),oklch(0.99_0.005_80)_55%,oklch(0.96_0.03_35))] px-5 pb-5 pt-5">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-8 -top-10 size-36 rounded-full bg-brand/15 blur-2xl"
          />
          <div className="relative flex items-start justify-between">
            <SheetHeader className="gap-0 p-0 text-left">
              <div className="flex items-center gap-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/icon-32.png"
                  alt=""
                  width={36}
                  height={36}
                  className="size-9 rounded-xl shadow-sm"
                />
                <div>
                  <SheetTitle className="font-heading text-[17px] font-bold tracking-[-0.04em]">
                    Isonorm
                  </SheetTitle>
                  <SheetDescription className="text-[11px] font-medium text-muted-foreground">
                    Software quality desk
                  </SheetDescription>
                </div>
              </div>
            </SheetHeader>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="inline-flex size-9 items-center justify-center rounded-full border border-border/80 bg-background/80 text-lg leading-none text-muted-foreground backdrop-blur-sm hover:text-foreground"
              aria-label="Tutup"
            >
              ×
            </button>
          </div>

          {isAuthenticated && (
            <div className="relative mt-5 rounded-2xl border border-border/60 bg-background/70 px-3 py-2.5 text-sm backdrop-blur-md">
              <p className="font-semibold tracking-tight">{displayName}</p>
              <p className="truncate text-xs text-muted-foreground">
                {user?.email}
              </p>
            </div>
          )}
        </div>

        <nav className="flex flex-col gap-1 px-3 py-4">
          <p className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Jelajahi
          </p>
          {LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => onOpenChange(false)}
              className="group flex items-center justify-between rounded-2xl px-3 py-3.5 text-[15px] font-semibold transition-colors hover:bg-muted"
            >
              {item.name}
              <ChevronRight className="size-4 text-muted-foreground opacity-50 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
            </a>
          ))}
        </nav>

        <div className="mt-auto space-y-2.5 border-t border-border/70 bg-muted/25 p-4">
          {isAuthenticated ? (
            <>
              <a
                href="/dashboard"
                onClick={() => onOpenChange(false)}
                className={cn(
                  "flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-background text-sm font-semibold transition-colors hover:bg-muted"
                )}
              >
                <LayoutDashboard className="size-4" />
                Dashboard
              </a>
              <a
                href="/reviews/new"
                onClick={() => onOpenChange(false)}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand text-sm font-semibold text-brand-foreground shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_8px_20px_oklch(0.55_0.12_35_/_0.28)]"
              >
                <ClipboardPlus className="size-4" />
                Mulai review
              </a>
              <button
                type="button"
                onClick={() => {
                  onOpenChange(false);
                  onLogout();
                }}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold text-muted-foreground hover:bg-background hover:text-foreground"
              >
                <LogOut className="size-3.5" />
                Keluar
              </button>
            </>
          ) : (
            <>
              <a
                href="/login"
                onClick={() => onOpenChange(false)}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-background text-sm font-semibold hover:bg-muted"
              >
                <LogIn className="size-4" />
                Masuk
              </a>
              <a
                href="/signup"
                onClick={() => onOpenChange(false)}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand text-sm font-semibold text-brand-foreground shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_8px_20px_oklch(0.55_0.12_35_/_0.28)]"
              >
                <Sparkles className="size-4" />
                Mulai gratis
              </a>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
