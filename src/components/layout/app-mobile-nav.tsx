"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
  Menu,
  Sparkles,
} from "lucide-react";

const NAV_ITEMS = [
  {
    href: "/dashboard",
    label: "Panel skor",
    description: "Semua lembar mutu Anda",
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
}

export function AppMobileNav({ open, onOpenChange }: AppMobileNavProps) {
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger
        render={
          <button
            type="button"
            aria-label="Buka menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border/80 bg-card/80 shadow-sm backdrop-blur-sm transition-colors hover:bg-muted sm:hidden"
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
        <div className="relative overflow-hidden border-b border-border/70 bg-gradient-to-br from-brand/8 via-background to-muted/40 px-5 pb-5 pt-5">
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
                  className="size-9 rounded-lg shadow-sm"
                />
                <div>
                  <SheetTitle className="font-heading text-[17px] font-bold tracking-[-0.04em]">
                    Squaly
                  </SheetTitle>
                  <SheetDescription className="text-[11px] font-medium text-muted-foreground">
                    Quality lab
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

          <div className="relative mt-5 flex items-center gap-3 rounded-xl border border-border/60 bg-background/70 p-3 shadow-sm backdrop-blur-md">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-foreground font-heading text-sm font-bold text-background">
              SQ
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-heading text-sm font-bold tracking-tight">
                Tamu
              </p>
              <p className="text-xs text-muted-foreground">
                Mode guest · data di browser
              </p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-brand/12 px-2 py-0.5 text-[10px] font-semibold text-brand">
              <Sparkles className="size-2.5" />
              Guest
            </span>
          </div>
        </div>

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
                  "group flex items-center gap-3 rounded-xl px-3 py-3 transition-all",
                  active
                    ? "bg-foreground text-background shadow-sm"
                    : "text-foreground hover:bg-muted/80"
                )}
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-lg transition-colors",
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

        <div className="mt-auto space-y-3 border-t border-border/70 bg-muted/25 p-4">
          <Link
            href="/reviews/new"
            onClick={() => onOpenChange(false)}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand text-sm font-semibold text-brand-foreground shadow-[0_8px_20px_-8px_var(--glow-brand)] transition-opacity hover:opacity-95"
          >
            <ClipboardPlus className="size-4" />
            Mulai asesmen
          </Link>

          <p className="text-center text-[10px] font-medium tracking-wide text-muted-foreground/80">
            ISO/IEC 9126 · Squaly
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
