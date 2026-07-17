"use client";

import Link from "next/link";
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
  ClipboardPlus,
} from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { name: "Alur", href: "/#how" },
  { name: "Kapabilitas", href: "/#product" },
  { name: "Model ISO", href: "/#iso" },
  { name: "Tanya jawab", href: "/#faq" },
];

interface LandingMobileNavProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LandingMobileNav({
  open,
  onOpenChange,
}: LandingMobileNavProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger
        render={
          <button
            type="button"
            aria-label="Buka menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border/80 bg-card/80 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-muted lg:hidden"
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
        <div className="relative overflow-hidden border-b border-border/70 bg-gradient-to-br from-brand/8 via-background to-muted/40 px-5 pb-5 pt-5">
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
              className="inline-flex size-9 items-center justify-center rounded-full border border-border/80 bg-background/80 text-lg leading-none text-muted-foreground backdrop-blur-sm hover:text-foreground"
              aria-label="Tutup"
            >
              ×
            </button>
          </div>
        </div>

        <nav className="flex flex-col gap-1 px-3 py-4">
          <p className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Jelajah
          </p>
          {LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => onOpenChange(false)}
              className="group flex items-center justify-between rounded-xl px-3 py-3.5 text-[15px] font-semibold transition-colors hover:bg-muted"
            >
              {item.name}
              <ChevronRight className="size-4 text-muted-foreground opacity-50 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
            </a>
          ))}
        </nav>

        <div className="mt-auto space-y-2.5 border-t border-border/70 bg-muted/25 p-4">
          <Link
            href="/dashboard"
            onClick={() => onOpenChange(false)}
            className={cn(
              "flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-border bg-background text-sm font-semibold transition-colors hover:bg-muted"
            )}
          >
            <LayoutDashboard className="size-4" />
            Panel skor
          </Link>
          <Link
            href="/reviews/new"
            onClick={() => onOpenChange(false)}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand text-sm font-semibold text-brand-foreground shadow-[0_8px_20px_-8px_var(--glow-brand)]"
          >
            <ClipboardPlus className="size-4" />
            Mulai asesmen
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
