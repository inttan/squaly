"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  NavbarLogo,
  NavbarButton,
} from "@/components/ui/resizable-navbar";
import { AppMobileNav } from "@/components/layout/app-mobile-nav";
import { LandingMobileNav } from "@/components/layout/landing-mobile-nav";
import { cn } from "@/lib/utils";

const landingLinks = [
  { name: "Alur", link: "/#how" },
  { name: "Kapabilitas", link: "/#product" },
  { name: "Model ISO", link: "/#iso" },
  { name: "Tanya", link: "/#faq" },
];

interface SiteHeaderProps {
  variant?: "default" | "landing";
}

export function SiteHeader({ variant = "default" }: SiteHeaderProps) {
  const pathname = usePathname();
  const isLanding = variant === "landing" && pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  if (isLanding) {
    return (
      <>
        <div className="h-[4.75rem] sm:h-[5.25rem]" aria-hidden />
        <Navbar>
          <NavBody>
            <NavbarLogo href="/" name="Squaly" />
            <NavItems items={landingLinks} />
            <div className="relative z-20 flex items-center gap-1.5 sm:gap-2">
              <NavbarButton
                href="/dashboard"
                variant="secondary"
                className="hidden sm:inline-flex"
              >
                Panel skor
              </NavbarButton>
              <NavbarButton href="/reviews/new" variant="primary">
                Asesmen baru
              </NavbarButton>
            </div>
          </NavBody>

          <MobileNav>
            <MobileNavHeader>
              <NavbarLogo href="/" name="Squaly" />
              <div className="flex items-center gap-1.5 pr-0.5">
                <NavbarButton
                  href="/reviews/new"
                  variant="primary"
                  className="h-9 px-3 text-[13px]"
                >
                  Asesmen
                </NavbarButton>
                <LandingMobileNav open={mobileOpen} onOpenChange={setMobileOpen} />
              </div>
            </MobileNavHeader>
          </MobileNav>
        </Navbar>
      </>
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="app-shell flex h-14 items-center justify-between gap-3 sm:h-16 sm:gap-4">
        <Link href="/dashboard" className="flex min-w-0 items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/icon-32.png"
            alt=""
            width={32}
            height={32}
            className="size-8 shrink-0 rounded-lg shadow-sm ring-1 ring-brand/15"
          />
          <span className="font-heading text-[17px] font-extrabold tracking-[-0.04em]">
            Squaly
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-lg border border-border/60 bg-muted/45 p-1 sm:flex">
          <Link
            href="/dashboard"
            className={cn(
              "rounded-md px-3.5 py-1.5 text-sm font-semibold text-muted-foreground transition-all hover:text-foreground",
              pathname.startsWith("/dashboard") &&
                "bg-card text-foreground shadow-sm ring-1 ring-border/60"
            )}
          >
            Panel skor
          </Link>
          <Link
            href="/reviews/new"
            className={cn(
              "rounded-md px-3.5 py-1.5 text-sm font-semibold text-muted-foreground transition-all hover:text-foreground",
              pathname.startsWith("/reviews") &&
                "bg-card text-foreground shadow-sm ring-1 ring-border/60"
            )}
          >
            Asesmen
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/reviews/new"
            className="hidden h-9 items-center rounded-lg bg-brand px-4 text-sm font-semibold text-brand-foreground shadow-[0_8px_20px_-8px_var(--glow-brand)] sm:inline-flex"
          >
            Asesmen baru
          </Link>

          <AppMobileNav open={mobileOpen} onOpenChange={setMobileOpen} />
        </div>
      </div>
    </header>
  );
}
