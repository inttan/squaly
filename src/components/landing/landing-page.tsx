"use client";

/* Landing · app-aligned workflow · motion + gsap */
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ISO_9126 } from "@/lib/iso9126";
import {
  LandingFooterCtas,
  LandingHeroCtas,
} from "@/components/landing/landing-ctas";
import { WorkflowShowcase } from "@/components/landing/workflow-showcase";
import { Reveal } from "@/components/landing/reveal";
import { FaqAccordion } from "@/components/landing/faq-accordion";
import {
  Bot,
  Check,
  ClipboardList,
  FileSearch,
  Gauge,
  PenLine,
  Shield,
} from "lucide-react";

const DEMO: Record<string, number> = {
  functionality: 4,
  reliability: 3,
  usability: 5,
  efficiency: 4,
  maintainability: 3,
  portability: 4,
};

const FEATURES = [
  {
    icon: ClipboardList,
    title: "Scorecard terstruktur",
    body: "Enam karakteristik ISO + sub-skor. Bukan checklist bebas yang sulit dibandingkan.",
  },
  {
    icon: PenLine,
    title: "Review manual",
    body: "Kontrol penuh. Geser sub-skor 1–5; skor utama terhitung otomatis.",
  },
  {
    icon: Bot,
    title: "Review AI",
    body: "Draf assessment: skor, ringkasan, kekuatan, kelemahan, rekomendasi.",
  },
  {
    icon: Gauge,
    title: "Profil visual",
    body: "Overall 0–100, radar chart, dan breakdown per karakteristik.",
  },
  {
    icon: Shield,
    title: "Berbasis standar",
    body: "ISO/IEC 9126 — bahasa yang dipahami QA & engineering.",
  },
  {
    icon: FileSearch,
    title: "Siap audit",
    body: "Setiap review tersimpan per akun. Bandingkan rilis dengan bukti.",
  },
];

const PIPELINE = [
  { label: "Target", sub: "URL + konteks" },
  { label: "Mode", sub: "Manual / AI" },
  { label: "Skor ISO", sub: "6 karakteristik" },
  { label: "Scorecard", sub: "Dashboard" },
];

const FAQ = [
  {
    q: "Apa bedanya review manual dan AI?",
    a: "Manual: Anda mengisi sub-skor. AI: sistem menyusun draf assessment ISO 9126. Keduanya menghasilkan scorecard yang sama di app.",
  },
  {
    q: "Apakah saya harus login?",
    a: "Ya. Akun diperlukan untuk membuat dan menyimpan review. Tidak ada mode guest.",
  },
  {
    q: "Standar apa yang dipakai?",
    a: "ISO/IEC 9126: Functionality, Reliability, Usability, Efficiency, Maintainability, Portability — plus sub-karakteristik di bawahnya.",
  },
  {
    q: "Apakah AI menggantikan reviewer manusia?",
    a: "Tidak. AI memberi draf. Keputusan akhir tetap di reviewer — review manual penuh tersedia kapan saja.",
  },
];

export function LandingPage() {
  const heroRef = useRef<HTMLElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-eyebrow, .hero-title, .hero-lede, .hero-ctas",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.05,
        }
      );

      gsap.fromTo(
        ".hero-mock",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, ease: "power3.out", delay: 0.25 }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [reduce]);

  useEffect(() => {
    if (reduce || !barsRef.current) return;
    const bars = barsRef.current.querySelectorAll<HTMLElement>("[data-bar]");
    gsap.fromTo(
      bars,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.8,
        stagger: 0.06,
        ease: "power2.out",
        delay: 0.55,
        transformOrigin: "left center",
      }
    );
  }, [reduce]);

  return (
    <main className="flex-1 overflow-x-clip">
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative mx-auto max-w-5xl px-4 pb-10 pt-6 sm:px-6 sm:pb-16 sm:pt-12"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-20 mx-auto h-64 max-w-3xl rounded-full bg-brand/8 blur-3xl"
        />

        <div className="relative mx-auto max-w-2xl text-center">
          <p className="hero-eyebrow mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[13px] font-semibold text-muted-foreground">
            <span className="size-1.5 rounded-full bg-brand" />
            ISO 9126 · quality review
          </p>
          <h1 className="hero-title font-heading text-[2.55rem] font-bold leading-[1.05] tracking-[-0.04em] sm:text-[3.35rem] sm:leading-[1.03]">
            Review kualitas
            <br />
            <span className="text-muted-foreground">yang bisa diukur.</span>
          </h1>
          <p className="hero-lede mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Target → mode → skor ISO → scorecard.
          </p>
          <div className="hero-ctas">
            <LandingHeroCtas />
          </div>
        </div>

        {/* Mini pipeline strip */}
        <Reveal className="mx-auto mt-10 max-w-3xl" delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-0">
            {PIPELINE.map((p, i) => (
              <div key={p.label} className="flex items-center">
                <div className="rounded-2xl border border-border bg-card px-3.5 py-2.5 text-center shadow-sm sm:px-4">
                  <p className="font-heading text-xs font-bold tracking-tight sm:text-sm">
                    {p.label}
                  </p>
                  <p className="text-[10px] font-medium text-muted-foreground sm:text-[11px]">
                    {p.sub}
                  </p>
                </div>
                {i < PIPELINE.length - 1 && (
                  <div
                    aria-hidden
                    className="mx-1 hidden h-px w-6 bg-border sm:block sm:w-8"
                  />
                )}
              </div>
            ))}
          </div>
        </Reveal>

        {/* Scorecard mock — mirrors app detail */}
        <div className="hero-mock relative mx-auto mt-12 max-w-3xl sm:mt-14">
          <div className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-[0_28px_80px_-28px_oklch(0.35_0.05_40_/_0.28)]">
            <div className="flex items-center justify-between border-b border-border bg-muted/30 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2">
                <span className="font-heading text-sm font-bold tracking-tight">
                  Isonorm
                </span>
                <span className="text-border">·</span>
                <span className="text-[12px] font-medium text-muted-foreground">
                  Scorecard
                </span>
              </div>
              <span className="rounded-full bg-background px-2.5 py-0.5 text-[10px] font-semibold text-muted-foreground ring-1 ring-border">
                contoh
              </span>
            </div>

            <div className="grid sm:grid-cols-[150px_1fr]">
              <aside className="hidden border-r border-border bg-muted/25 p-4 sm:block">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Workspace
                </p>
                <ul className="space-y-1 text-[13px] font-medium text-muted-foreground">
                  <li className="rounded-xl bg-background px-2.5 py-2 text-foreground shadow-sm ring-1 ring-border/60">
                    Reviews
                  </li>
                  <li className="px-2.5 py-2">Manual</li>
                  <li className="px-2.5 py-2">AI</li>
                  <li className="px-2.5 py-2">ISO 9126</li>
                </ul>
              </aside>

              <div className="p-4 sm:p-6">
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold">Portal layanan</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Website · draft AI
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-heading text-3xl font-bold tabular-nums tracking-tight text-brand">
                      76
                    </p>
                    <p className="text-[11px] font-medium text-muted-foreground">
                      / 100 overall
                    </p>
                  </div>
                </div>

                <div ref={barsRef} className="space-y-3.5">
                  {ISO_9126.map((c) => {
                    const score = DEMO[c.id] ?? 3;
                    return (
                      <div key={c.id} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-muted-foreground">
                            {c.name}
                          </span>
                          <span className="font-semibold tabular-nums">
                            {score}/5
                          </span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                          <div
                            data-bar
                            className="h-full origin-left rounded-full bg-brand"
                            style={{ width: `${(score / 5) * 100}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-border pt-4">
                  {["Kekuatan", "Kelemahan", "Rekomendasi"].map((label) => (
                    <div
                      key={label}
                      className="rounded-xl bg-muted/50 px-2.5 py-2 text-center"
                    >
                      <p className="text-[10px] font-semibold text-muted-foreground">
                        {label}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold">3 item</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive workflow — mirrors app */}
      <WorkflowShowcase />

      {/* Product */}
      <section id="product" className="border-t border-border">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
          <Reveal className="mx-auto max-w-xl text-center">
            <p className="mb-3 text-sm font-semibold text-brand">Produk</p>
            <h2 className="font-heading text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
              Semua yang Anda butuhkan untuk menilai kualitas
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Scorecard, mode manual atau AI, dan laporan yang siap dibahas.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.05}>
                <article className="h-full rounded-3xl border border-border bg-card p-5 transition-colors hover:bg-muted/30">
                  <div className="mb-3 flex size-10 items-center justify-center rounded-xl border border-border bg-muted/40">
                    <f.icon className="size-4 text-brand" strokeWidth={2} />
                  </div>
                  <h3 className="font-heading text-[15px] font-bold tracking-tight">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {f.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl border border-border p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Mode
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold">Manual</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Anda menilai sub-karakteristik. Main score terkunci otomatis.
                </p>
                <ul className="mt-4 space-y-2">
                  {[
                    "22 sub-karakteristik",
                    "Catatan per standar",
                    "Kontrol penuh",
                  ].map((t) => (
                    <li
                      key={t}
                      className="flex items-center gap-2 text-sm font-medium"
                    >
                      <Check className="size-3.5 text-brand" strokeWidth={2.5} />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-border bg-muted/35 p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Mode
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold">AI</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Satu klik — draf ISO 9126 dari target & konteks Anda.
                </p>
                <ul className="mt-4 space-y-2">
                  {[
                    "Skor + sub-skor",
                    "Ringkasan & insight",
                    "Siap ditinjau di scorecard",
                  ].map((t) => (
                    <li
                      key={t}
                      className="flex items-center gap-2 text-sm font-medium"
                    >
                      <Check className="size-3.5 text-brand" strokeWidth={2.5} />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ISO */}
      <section id="iso" className="border-t border-border bg-muted/20">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5">
              <p className="mb-3 text-sm font-semibold text-brand">Standar</p>
              <h2 className="font-heading text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
                Enam karakteristik ISO/IEC 9126
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Model yang sama di form manual, output AI, radar chart, dan
                dashboard.
              </p>
            </Reveal>
            <ul className="grid gap-2 sm:grid-cols-2 lg:col-span-7">
              {ISO_9126.map((c, i) => (
                <Reveal key={c.id} delay={i * 0.04}>
                  <li className="flex items-start gap-3 rounded-2xl border border-border bg-card px-4 py-3.5">
                    <span className="mt-0.5 font-mono text-[11px] font-semibold text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-sm font-bold">{c.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {c.subCharacteristics.length} sub · {c.nameId}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-border">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
          <Reveal className="mx-auto max-w-xl text-center">
            <p className="mb-3 text-sm font-semibold text-brand">FAQ</p>
            <h2 className="font-heading text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
              Jawaban singkat
            </h2>
          </Reveal>
          <Reveal className="mx-auto mt-10 max-w-2xl">
            <FaqAccordion items={FAQ} />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
          <Reveal>
            <motion.div
              className="rounded-[1.75rem] border border-border bg-foreground px-6 py-12 text-center text-background sm:px-12 sm:py-16"
              whileInView={{ scale: 1 }}
              initial={{ scale: 0.985 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-heading text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
                Target. Skor. Scorecard.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-background/70">
                Buat akun dan mulai review ISO 9126 pertama Anda.
              </p>
              <LandingFooterCtas />
            </motion.div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
