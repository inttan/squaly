import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function LandingHeroCtas() {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
      <Link
        href="/reviews/new"
        className={cn(
          buttonVariants({ size: "lg" }),
          "h-11 rounded-lg px-6 text-[15px]"
        )}
      >
        Mulai asesmen
      </Link>
      <Link
        href="/#how"
        className={cn(
          buttonVariants({ size: "lg", variant: "outline" }),
          "h-11 rounded-lg px-6 text-[15px]"
        )}
      >
        Lihat alur
      </Link>
    </div>
  );
}

export function LandingFooterCtas() {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
      <Link
        href="/reviews/new"
        className="inline-flex h-11 items-center rounded-lg bg-white px-6 text-[15px] font-semibold text-[oklch(0.24_0.04_340)] shadow-lg shadow-black/20 transition-opacity hover:opacity-90"
      >
        Mulai asesmen
      </Link>
      <Link
        href="/dashboard"
        className="inline-flex h-11 items-center rounded-lg border border-white/25 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
      >
        Panel skor
      </Link>
    </div>
  );
}
