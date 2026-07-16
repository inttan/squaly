"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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
import { useUser } from "@/hooks/use-user";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";

const landingLinks = [
  { name: "Cara kerja", link: "/#how" },
  { name: "Produk", link: "/#product" },
  { name: "ISO 9126", link: "/#iso" },
  { name: "FAQ", link: "/#faq" },
];

interface SiteHeaderProps {
  variant?: "default" | "landing";
}

export function SiteHeader({ variant = "default" }: SiteHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, isAuthenticated } = useUser();
  const isLanding = variant === "landing" && pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setMobileOpen(false);
    toast.success("Berhasil keluar");
    router.push("/");
    router.refresh();
  }

  if (isLanding) {
    return (
      <>
        <div className="h-[4.75rem] sm:h-[5.25rem]" aria-hidden />
        <Navbar>
          <NavBody>
            <NavbarLogo href="/" name="Isonorm" />
            <NavItems items={landingLinks} />
            <div className="relative z-20 flex items-center gap-1.5 sm:gap-2">
              {loading ? (
                <div className="h-10 w-28 animate-pulse rounded-full bg-muted" />
              ) : isAuthenticated ? (
                <>
                  <NavbarButton
                    href="/dashboard"
                    variant="secondary"
                    className="hidden sm:inline-flex"
                  >
                    Dashboard
                  </NavbarButton>
                  <NavbarButton href="/reviews/new" variant="primary">
                    Review baru
                  </NavbarButton>
                </>
              ) : (
                <>
                  <NavbarButton
                    href="/login"
                    variant="secondary"
                    className="hidden sm:inline-flex"
                  >
                    Masuk
                  </NavbarButton>
                  <NavbarButton href="/signup" variant="primary">
                    Mulai gratis
                  </NavbarButton>
                </>
              )}
            </div>
          </NavBody>

          <MobileNav>
            <MobileNavHeader>
              <NavbarLogo href="/" name="Isonorm" />
              <div className="flex items-center gap-1.5 pr-0.5">
                {!loading &&
                  (isAuthenticated ? (
                    <NavbarButton
                      href="/reviews/new"
                      variant="primary"
                      className="h-9 px-3 text-[13px]"
                    >
                      Review
                    </NavbarButton>
                  ) : (
                    <NavbarButton
                      href="/signup"
                      variant="primary"
                      className="h-9 px-3 text-[13px]"
                    >
                      Mulai
                    </NavbarButton>
                  ))}
                <LandingMobileNav
                  open={mobileOpen}
                  onOpenChange={setMobileOpen}
                  isAuthenticated={isAuthenticated}
                  user={user}
                  onLogout={handleLogout}
                />
              </div>
            </MobileNavHeader>
          </MobileNav>
        </Navbar>
      </>
    );
  }

  // In-app header
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/icon-32.png"
            alt=""
            width={32}
            height={32}
            className="size-8 rounded-xl shadow-sm"
          />
          <span className="font-heading text-[17px] font-bold tracking-[-0.04em]">
            Isonorm
          </span>
        </Link>

        <nav className="hidden items-center gap-1 sm:flex">
          <Link
            href="/dashboard"
            className={cn(
              "rounded-full px-3.5 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground",
              pathname.startsWith("/dashboard") && "bg-muted text-foreground"
            )}
          >
            Dashboard
          </Link>
          <Link
            href="/reviews/new"
            className={cn(
              "rounded-full px-3.5 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground",
              pathname.startsWith("/reviews") && "bg-muted text-foreground"
            )}
          >
            Review
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/reviews/new"
            className="hidden h-9 items-center rounded-full bg-brand px-4 text-sm font-semibold text-brand-foreground sm:inline-flex"
          >
            Review baru
          </Link>

          <AppMobileNav
            open={mobileOpen}
            onOpenChange={setMobileOpen}
            user={user}
            onLogout={handleLogout}
          />

          {user && (
            <button
              type="button"
              onClick={handleLogout}
              className="hidden rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
            >
              Keluar
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
