"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import {
  ChevronRight,
  ClipboardPlus,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Sparkles,
} from "lucide-react";

const NAV_ITEMS = [
  {
    href: "/dashboard",
    label: "Dashboard",
    description: "Semua scorecard Anda",
    icon: LayoutDashboard,
    match: (path: string) => path.startsWith("/dashboard"),
  },
  {
    href: "/",
    label: "Beranda",
    description: "Kembali ke landing",
    icon: Home,
    match: (path: string) => path === "/",
  },
] as const;

interface AppMobileNavProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: User | null;
  onLogout: () => void;
}

export function AppMobileNav({
  open,
  onOpenChange,
  user,
  onLogout,
}: AppMobileNavProps) {
  const pathname = usePathname();
  const displayName =
    (user?.user_metadata?.full_name as string | undefined)?.trim() ||
    user?.email?.split("@")[0] ||
    "Pengguna";
  const email = user?.email ?? "";
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger
        render={
          <button
            type="button"
            aria-label="Buka menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-background shadow-sm transition-colors hover:bg-muted sm:hidden"
          />
        }
      >
        <Menu className="size-4" strokeWidth={2.25} />
      </SheetTrigger>

      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-[min(100vw-1.25rem,22rem)] gap-0 border-l border-border/80 bg-background p-0 sm:max-w-sm"
      >
        {/* Top brand strip */}
        <div className="relative overflow-hidden border-b border-border/70 bg-[linear-gradient(145deg,oklch(0.97_0.02_50),oklch(0.99_0.005_80)_55%,oklch(0.96_0.03_35))] px-5 pb-5 pt-5">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-8 -top-10 size-36 rounded-full bg-brand/15 blur-2xl"
          />
          <div className="relative flex items-start justify-between gap-3">
            <SheetHeader className="gap-3 p-0 text-left">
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
                    Quality desk
                  </SheetDescription>
                </div>
              </div>
            </SheetHeader>

            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="inline-flex size-9 items-center justify-center rounded-full border border-border/80 bg-background/80 text-muted-foreground backdrop-blur-sm transition-colors hover:bg-background hover:text-foreground"
              aria-label="Tutup menu"
            >
              <span className="text-lg leading-none">×</span>
            </button>
          </div>

          {/* User card */}
          <div className="relative mt-5 flex items-center gap-3 rounded-2xl border border-border/60 bg-background/70 p-3 shadow-sm backdrop-blur-md">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-foreground font-heading text-sm font-bold text-background">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-heading text-sm font-bold tracking-tight">
                {displayName}
              </p>
              {email ? (
                <p className="truncate text-xs text-muted-foreground">{email}</p>
              ) : (
                <p className="text-xs text-muted-foreground">Akun Isonorm</p>
              )}
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-brand/12 px-2 py-0.5 text-[10px] font-semibold text-brand">
              <Sparkles className="size-2.5" />
              Pro
            </span>
          </div>
        </div>

        {/* Nav list */}
        <nav className="flex flex-1 flex-col gap-1.5 px-3 py-4">
          <p className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Navigasi
          </p>
          {NAV_ITEMS.map((item) => {
            const active = item.match(pathname);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => onOpenChange(false)}
                className={cn(
                  "group flex items-center gap-3 rounded-2xl px-3 py-3 transition-all",
                  active
                    ? "bg-foreground text-background shadow-sm"
                    : "text-foreground hover:bg-muted/80"
                )}
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors",
                    active
                      ? "bg-background/15 text-background"
                      : "bg-muted text-foreground group-hover:bg-background"
                  )}
                >
                  <Icon className="size-4" strokeWidth={2.25} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold tracking-tight">
                    {item.label}
                  </span>
                  <span
                    className={cn(
                      "block text-xs",
                      active ? "text-background/70" : "text-muted-foreground"
                    )}
                  >
                    {item.description}
                  </span>
                </span>
                <ChevronRight
                  className={cn(
                    "size-4 shrink-0 opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:opacity-80",
                    active && "text-background opacity-70"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* Footer actions */}
        <div className="mt-auto space-y-3 border-t border-border/70 bg-muted/25 p-4">
          <Link
            href="/reviews/new"
            onClick={() => onOpenChange(false)}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand text-sm font-semibold text-brand-foreground shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_8px_20px_oklch(0.55_0.12_35_/_0.28)] transition-opacity hover:opacity-95"
          >
            <ClipboardPlus className="size-4" />
            Mulai review
          </Link>

          {user && (
            <button
              type="button"
              onClick={() => {
                onOpenChange(false);
                onLogout();
              }}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-border bg-background text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <LogOut className="size-3.5" />
              Keluar dari akun
            </button>
          )}

          <p className="text-center text-[10px] font-medium tracking-wide text-muted-foreground/80">
            ISO/IEC 9126 · Isonorm
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
