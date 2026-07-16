"use client";

import Link from "next/link";
import { useUser } from "@/hooks/use-user";

export function SiteFooter() {
  const { isAuthenticated, loading } = useUser();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-2.5 text-foreground">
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
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Scorecard ISO 9126 untuk website & aplikasi. Manual atau AI.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-6 text-sm">
            <div>
              <p className="mb-2 font-semibold text-foreground">Produk</p>
              <ul className="space-y-1.5 font-medium text-muted-foreground">
                <li>
                  <Link href="/#how" className="hover:text-foreground">
                    Cara kerja
                  </Link>
                </li>
                <li>
                  <Link href="/#product" className="hover:text-foreground">
                    Fitur
                  </Link>
                </li>
                <li>
                  <Link href="/#iso" className="hover:text-foreground">
                    ISO 9126
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-2 font-semibold text-foreground">Akun</p>
              <ul className="space-y-1.5 font-medium text-muted-foreground">
                {!loading && isAuthenticated ? (
                  <>
                    <li>
                      <Link href="/dashboard" className="hover:text-foreground">
                        Dashboard
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/reviews/new"
                        className="hover:text-foreground"
                      >
                        Review baru
                      </Link>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <Link href="/login" className="hover:text-foreground">
                        Masuk
                      </Link>
                    </li>
                    <li>
                      <Link href="/signup" className="hover:text-foreground">
                        Daftar
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Isonorm</span>
          <span className="font-medium">ISO/IEC 9126 · quality desk</span>
        </div>
      </div>
    </footer>
  );
}
