"use client";

import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-muted/25">
      <div className="app-shell py-10 sm:py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-2.5 text-foreground">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/icon-32.png"
                alt=""
                width={32}
                height={32}
                className="size-8 rounded-lg shadow-sm ring-1 ring-brand/15"
              />
              <span className="font-heading text-[17px] font-extrabold tracking-[-0.04em]">
                Squaly
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Lembar mutu ISO 9126 untuk website & aplikasi. Manual atau AI.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-6 text-sm">
            <div>
              <p className="mb-2.5 text-[11px] font-bold tracking-[0.12em] text-muted-foreground uppercase">
                Jelajah
              </p>
              <ul className="space-y-2 font-medium text-muted-foreground">
                <li>
                  <Link
                    href="/#how"
                    className="transition-colors hover:text-brand"
                  >
                    Alur
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#product"
                    className="transition-colors hover:text-brand"
                  >
                    Kapabilitas
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#iso"
                    className="transition-colors hover:text-brand"
                  >
                    Model ISO
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-2.5 text-[11px] font-bold tracking-[0.12em] text-muted-foreground uppercase">
                App
              </p>
              <ul className="space-y-2 font-medium text-muted-foreground">
                <li>
                  <Link
                    href="/dashboard"
                    className="transition-colors hover:text-brand"
                  >
                    Panel skor
                  </Link>
                </li>
                <li>
                  <Link
                    href="/reviews/new"
                    className="transition-colors hover:text-brand"
                  >
                    Asesmen baru
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Squaly</span>
          <span className="font-medium tracking-wide">
            ISO/IEC 9126 · quality lab
          </span>
        </div>
      </div>
    </footer>
  );
}
