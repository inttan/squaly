import Link from "next/link";

/** Closekits-style split auth layout */
export function AuthShell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="grid min-h-full flex-1 lg:grid-cols-2">
      {/* Brand panel */}
      <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-border bg-[oklch(0.985_0.008_55)] px-10 py-10 lg:flex xl:px-14">
        <Link href="/" className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/icon-32.png"
            alt=""
            width={36}
            height={36}
            className="size-9 rounded-xl shadow-sm"
          />
          <span className="font-heading text-[20px] font-bold tracking-[-0.04em]">
            Isonorm
          </span>
        </Link>

        <div className="max-w-md">
          <p className="text-sm font-semibold text-muted-foreground">
            Software quality desk
          </p>
          <h2 className="mt-4 font-heading text-4xl font-bold leading-[1.1] tracking-[-0.04em] text-foreground">
            Review yang bergerak secepat inbox Anda.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            Scorecard ISO 9126, manual atau AI — satu workflow untuk menilai
            website dan aplikasi.
          </p>
        </div>

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Isonorm · ISO/IEC 9126
        </p>
      </aside>

      {/* Form panel */}
      <div className="flex flex-col bg-background">
        <header className="flex h-14 items-center justify-between px-4 sm:px-8 lg:justify-end">
          <Link href="/" className="flex items-center gap-2 lg:hidden">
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
          <Link
            href="/"
            className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            Beranda
          </Link>
        </header>

        <div className="flex flex-1 items-center justify-center px-4 py-10 sm:px-8">
          <div className="w-full max-w-[400px]">
            <div className="mb-8">
              <h1 className="font-heading text-[1.75rem] font-bold tracking-[-0.03em]">
                {title}
              </h1>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                {subtitle}
              </p>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
