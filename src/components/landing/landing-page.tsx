"use client";

/* Landing · Squaly Quality Lab */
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
    title: "Lembar skor berstruktur",
    body: "Enam pilar ISO + sub-skor. Bukan checklist bebas yang sulit dibanding.",
  },
  {
    icon: PenLine,
    title: "Asesmen manual",
    body: "Anda geser sub-skor 1–5; skor utama terhitung otomatis dari rata-rata.",
  },
  {
    icon: Bot,
    title: "Asesmen AI",
    body: "Draf ISO lengkap: skor, bukti, dampak, kekuatan, celah, dan saran aksi.",
  },
  {
    icon: Gauge,
    title: "Profil visual",
    body: "Overall 0–100, radar, dan breakdown per karakteristik di satu layar.",
  },
  {
    icon: Shield,
    title: "Bahasa standar",
    body: "ISO/IEC 9126 — vocab yang dipahami QA, product, dan engineering.",
  },
  {
    icon: FileSearch,
    title: "Siap dibahas",
    body: "Hasil tersimpan di browser. Bandingkan rilis tanpa setup server.",
  },
];

const PIPELINE = [
  { label: "Sasaran", sub: "URL + konteks" },
  { label: "Metode", sub: "Manual / AI" },
  { label: "Skala ISO", sub: "6 karakteristik" },
  { label: "Lembar mutu", sub: "Panel skor" },
];

const FAQ = [
  {
    q: "Apa bedanya asesmen manual dan AI?",
    a: "Manual: Anda mengisi sub-skor. AI: sistem menyusun draf ISO 9126. Keduanya menghasilkan lembar mutu yang sama di app.",
  },
  {
    q: "Apakah saya harus punya akun?",
    a: "Tidak. Squaly mode tamu — langsung asesmen tanpa daftar. Data tersimpan di browser Anda.",
  },
  {
    q: "Standar apa yang dipakai?",
    a: "ISO/IEC 9126: Functionality, Reliability, Usability, Efficiency, Maintainability, Portability — plus sub-karakteristik di bawahnya.",
  },
  {
    q: "Apakah AI menggantikan reviewer manusia?",
    a: "Tidak. AI memberi draf. Keputusan akhir tetap di reviewer — mode manual penuh selalu tersedia.",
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
        ".hero-eyebrow, .hero-title, .hero-lede, .hero-ctas, .hero-pipe",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: "power3.out",
          delay: 0.04,
        }
      );

      gsap.fromTo(
        ".hero-mock",
        { y: 32, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.2 }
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
        duration: 0.75,
        stagger: 0.05,
        ease: "power2.out",
        delay: 0.5,
        transformOrigin: "left center",
      }
    );
  }, [reduce]);

  return (
    <main className="flex-1 overflow-x-clip">
      {/* Hero — split on desktop agar tidak gepeng */}
      <section ref={heroRef} className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 mesh-bg opacity-90"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] grid-fade"
        />

        <div className="app-shell pb-14 pt-6 sm:pb-20 sm:pt-10 lg:pb-24 lg:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            <div className="lg:col-span-5 xl:col-span-5">
              <p className="hero-eyebrow mb-4 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/8 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-brand uppercase">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-40" />
                  <span className="relative inline-flex size-2 rounded-full bg-brand" />
                </span>
                Quality lab · ISO 9126
              </p>
              <h1 className="hero-title font-heading text-[2.35rem] font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-[3.15rem] xl:text-[3.4rem]">
                Mutu produk
                <br />
                <span className="text-gradient">yang bisa dibaca.</span>
              </h1>
              <p className="hero-lede mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                Sasaran → metode → skala ISO → lembar mutu. Alur ringkas untuk
                website & aplikasi — di desktop lega, di HP tetap enak dibaca.
              </p>
              <div className="hero-ctas">
                <LandingHeroCtas />
              </div>

              <div className="hero-pipe mt-9 flex flex-wrap gap-2">
                {PIPELINE.map((p, i) => (
                  <div key={p.label} className="flex items-center gap-2">
                    <div className="rounded-lg border border-border/80 bg-card/90 px-3 py-2 shadow-sm">
                      <p className="font-heading text-xs font-bold tracking-tight sm:text-[13px]">
                        {p.label}
                      </p>
                      <p className="text-[10px] font-medium text-muted-foreground">
                        {p.sub}
                      </p>
                    </div>
                    {i < PIPELINE.length - 1 && (
                      <span
                        aria-hidden
                        className="hidden h-px w-4 bg-border sm:block"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Preview card — full width on mobile, right column on desktop */}
            <div className="hero-mock lg:col-span-7 xl:col-span-7">
              <div
                aria-hidden
                className="absolute -inset-3 -z-10 hidden rounded-2xl bg-brand/12 blur-2xl lg:block"
              />
              <div className="panel-card overflow-hidden">
                <div className="flex items-center justify-between border-b border-border/70 bg-gradient-to-r from-muted/60 to-brand/5 px-4 py-3 sm:px-5">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="size-2 shrink-0 rounded-full bg-brand" />
                    <span className="font-heading text-sm font-bold tracking-tight">
                      Squaly
                    </span>
                    <span className="text-border">·</span>
                    <span className="truncate text-[12px] font-medium text-muted-foreground">
                      Lembar mutu
                    </span>
                  </div>
                  <span className="shrink-0 rounded-md bg-brand/12 px-2 py-0.5 text-[10px] font-bold tracking-wide text-brand uppercase">
                    contoh
                  </span>
                </div>

                <div className="grid sm:grid-cols-[9.5rem_1fr]">
                  <aside className="hidden border-r border-border/70 bg-muted/35 p-4 sm:block">
                    <p className="mb-3 text-[10px] font-bold tracking-[0.12em] text-muted-foreground uppercase">
                      Meja kerja
                    </p>
                    <ul className="space-y-1 text-[13px] font-medium text-muted-foreground">
                      <li className="rounded-lg bg-brand/12 px-2.5 py-2 font-semibold text-brand ring-1 ring-brand/20">
                        Asesmen
                      </li>
                      <li className="rounded-lg px-2.5 py-2">Manual</li>
                      <li className="rounded-lg px-2.5 py-2">AI</li>
                      <li className="rounded-lg px-2.5 py-2">ISO 9126</li>
                    </ul>
                  </aside>

                  <div className="p-4 sm:p-6">
                    <div className="mb-5 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">
                          Portal layanan
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          Website · draf AI
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="font-heading text-3xl font-extrabold tabular-nums tracking-tight text-gradient sm:text-4xl">
                          76
                        </p>
                        <p className="text-[11px] font-medium text-muted-foreground">
                          / 100 overall
                        </p>
                      </div>
                    </div>

                    <div ref={barsRef} className="space-y-3 sm:space-y-3.5">
                      {ISO_9126.map((c) => {
                        const score = DEMO[c.id] ?? 3;
                        return (
                          <div key={c.id} className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span className="truncate font-medium text-muted-foreground">
                                {c.name}
                              </span>
                              <span className="shrink-0 font-semibold tabular-nums">
                                {score}/5
                              </span>
                            </div>
                            <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                              <div
                                data-bar
                                className="h-full origin-left rounded-full bg-gradient-to-r from-brand to-rose-200"
                                style={{ width: `${(score / 5) * 100}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-2 border-t border-border/70 pt-4">
                      {["Kekuatan", "Celah", "Saran"].map((label) => (
                        <div
                          key={label}
                          className="rounded-lg border border-border/50 bg-muted/40 px-2 py-2 text-center sm:px-2.5"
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
          </div>
        </div>
      </section>

      <WorkflowShowcase />

      {/* Kapabilitas */}
      <section id="product" className="border-t border-border/60">
        <div className="app-shell py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="mb-3 text-xs font-bold tracking-[0.14em] text-brand uppercase">
              Kapabilitas
            </p>
            <h2 className="font-heading text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[2.15rem]">
              Alat yang cukup untuk menilai mutu — tanpa bloat
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Lembar skor, mode manual atau AI, dan ringkasan yang siap dibahas
              dengan tim.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.05}>
                <article className="group panel-card accent-rail h-full p-5 transition-all hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-[0_16px_40px_-24px_var(--glow-brand)] sm:p-6">
                  <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-brand/12 ring-1 ring-brand/15">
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

          <Reveal className="mt-6 sm:mt-8">
            <div className="grid gap-3 sm:grid-cols-2 lg:gap-4">
              <div className="panel-card p-6 sm:p-7">
                <p className="text-[11px] font-bold tracking-[0.12em] text-muted-foreground uppercase">
                  Metode
                </p>
                <h3 className="mt-2 font-heading text-xl font-extrabold">
                  Manual
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Anda menilai sub-karakteristik. Skor utama terkunci dari
                  rata-rata.
                </p>
                <ul className="mt-4 space-y-2">
                  {[
                    "22 sub-karakteristik",
                    "Catatan per standar",
                    "Kontrol penuh reviewer",
                  ].map((t) => (
                    <li
                      key={t}
                      className="flex items-center gap-2 text-sm font-medium"
                    >
                      <span className="flex size-5 items-center justify-center rounded-md bg-brand/10">
                        <Check
                          className="size-3 text-brand"
                          strokeWidth={2.5}
                        />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-brand/30 bg-gradient-to-br from-brand/12 via-card to-rose-200/15 p-6 shadow-sm ring-1 ring-brand/10 sm:p-7">
                <p className="text-[11px] font-bold tracking-[0.12em] text-brand uppercase">
                  Metode
                </p>
                <h3 className="mt-2 font-heading text-xl font-extrabold">AI</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Satu aksi — draf ISO 9126 dari sasaran & konteks Anda.
                </p>
                <ul className="mt-4 space-y-2">
                  {[
                    "Skor + sub-skor + alasan",
                    "Ringkasan & insight",
                    "Siap ditinjau di lembar mutu",
                  ].map((t) => (
                    <li
                      key={t}
                      className="flex items-center gap-2 text-sm font-medium"
                    >
                      <span className="flex size-5 items-center justify-center rounded-md bg-brand/15">
                        <Check
                          className="size-3 text-brand"
                          strokeWidth={2.5}
                        />
                      </span>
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
      <section id="iso" className="border-t border-border/60 bg-muted/30">
        <div className="app-shell py-16 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <Reveal className="lg:col-span-4">
              <p className="mb-3 text-xs font-bold tracking-[0.14em] text-brand uppercase">
                Model
              </p>
              <h2 className="font-heading text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">
                Enam pilar ISO/IEC 9126
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Model yang sama di form manual, output AI, radar, dan panel skor.
              </p>
            </Reveal>
            <ul className="grid gap-2 sm:grid-cols-2 lg:col-span-8 lg:gap-3">
              {ISO_9126.map((c, i) => (
                <Reveal key={c.id} delay={i * 0.04}>
                  <li className="panel-card flex items-start gap-3 px-4 py-3.5 transition-colors hover:border-brand/25">
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-brand/12 font-mono text-[11px] font-bold text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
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
      <section id="faq" className="border-t border-border/60">
        <div className="app-shell py-16 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-4">
              <p className="mb-3 text-xs font-bold tracking-[0.14em] text-brand uppercase">
                Tanya jawab
              </p>
              <h2 className="font-heading text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">
                Jawaban singkat
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Hal yang sering ditanya sebelum mulai asesmen.
              </p>
            </Reveal>
            <Reveal className="lg:col-span-8" delay={0.05}>
              <FaqAccordion items={FAQ} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/60">
        <div className="app-shell py-16 sm:py-20 lg:py-24">
          <Reveal>
            <motion.div
              className="surface-dark relative overflow-hidden rounded-2xl px-6 py-12 text-center text-white sm:px-12 sm:py-16 lg:px-16"
              whileInView={{ scale: 1 }}
              initial={{ scale: 0.99 }}
              transition={{ duration: 0.45 }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 grid-fade opacity-35"
              />
              <div className="relative mx-auto max-w-2xl">
                <h2 className="font-heading text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[2.15rem]">
                  Sasaran. Skala. Lembar mutu.
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm text-white/65 sm:text-base">
                  Langsung mulai asesmen ISO 9126 — tanpa daftar atau login.
                </p>
                <LandingFooterCtas />
              </div>
            </motion.div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
