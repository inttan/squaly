"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ISO_9126 } from "@/lib/iso9126";
import { cn } from "@/lib/utils";
import {
  Bot,
  Check,
  ChevronRight,
  ClipboardList,
  LayoutDashboard,
  PenLine,
  Target,
} from "lucide-react";

const STEPS = [
  {
    id: "target",
    n: "01",
    title: "Tentukan sasaran",
    body: "Nama, URL, tipe, dan konteks — sama seperti form asesmen di app.",
    icon: Target,
  },
  {
    id: "mode",
    n: "02",
    title: "Pilih metode",
    body: "Manual untuk kontrol penuh, atau AI untuk draf ISO otomatis.",
    icon: ClipboardList,
  },
  {
    id: "score",
    n: "03",
    title: "Isi skala ISO 9126",
    body: "Enam karakteristik · sub-skor 1–5 · skor utama terhitung otomatis.",
    icon: PenLine,
  },
  {
    id: "report",
    n: "04",
    title: "Lembar mutu & panel",
    body: "Hasil tersimpan di meja kerja — siap dibahas dengan tim.",
    icon: LayoutDashboard,
  },
] as const;

const DEMO_SCORES: Record<string, number> = {
  functionality: 4,
  reliability: 3,
  usability: 5,
  efficiency: 4,
  maintainability: 3,
  portability: 4,
};

export function WorkflowShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Auto-advance steps
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % STEPS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [paused]);

  // GSAP progress bar + panel punch
  useEffect(() => {
    if (progressRef.current) {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: (active + 1) / STEPS.length,
          duration: 0.65,
          ease: "power3.out",
          transformOrigin: "left center",
        }
      );
    }
    if (panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { y: 10, opacity: 0.65 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" }
      );
    }
  }, [active]);

  return (
    <section
      id="how"
      className="relative border-t border-border/60 bg-muted/25"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 mesh-bg opacity-40"
      />
      <div className="app-shell relative py-16 sm:py-20 lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-bold tracking-[0.14em] text-brand uppercase">
            Alur kerja
          </p>
          <h2 className="font-heading text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl lg:text-[2.15rem]">
            Dari sasaran sampai lembar mutu
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Empat langkah terstruktur — tanpa tebak-tebakan.
          </p>
        </div>

        {/* Progress track */}
        <div className="mt-8 max-w-3xl sm:mt-10">
          <div className="h-1.5 overflow-hidden rounded-full bg-border/80">
            <div
              ref={progressRef}
              className="h-full origin-left rounded-full bg-gradient-to-r from-brand to-rose-200"
              style={{ transform: "scaleX(0.25)" }}
            />
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Step rail */}
          <ol className="flex flex-col gap-2 lg:col-span-5">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const isActive = i === active;
              const isDone = i < active;
              return (
                <li key={step.id}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className={cn(
                      "group flex w-full items-start gap-3 rounded-xl border px-4 py-4 text-left transition-all",
                      isActive
                        ? "border-brand/30 bg-card/95 shadow-[0_12px_32px_-16px_var(--glow-brand)] ring-1 ring-brand/15 backdrop-blur-sm"
                        : "border-transparent bg-transparent hover:bg-card/60"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors",
                        isActive
                          ? "bg-brand text-brand-foreground shadow-md shadow-brand/25"
                          : isDone
                            ? "bg-brand/15 text-brand"
                            : "bg-muted text-muted-foreground"
                      )}
                    >
                      {isDone && !isActive ? (
                        <Check className="size-4" strokeWidth={2.5} />
                      ) : (
                        <Icon className="size-4" strokeWidth={2.25} />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-semibold text-muted-foreground">
                          {step.n}
                        </span>
                        <span
                          className={cn(
                            "font-heading text-[15px] font-bold tracking-tight",
                            isActive ? "text-foreground" : "text-foreground/80"
                          )}
                        >
                          {step.title}
                        </span>
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                        {step.body}
                      </span>
                    </span>
                    <ChevronRight
                      className={cn(
                        "mt-2 size-4 shrink-0 transition-opacity",
                        isActive ? "opacity-60" : "opacity-0 group-hover:opacity-40"
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Live app mock */}
          <div className="lg:col-span-7">
            <div
              ref={panelRef}
              className="panel-card overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-border/70 bg-gradient-to-r from-muted/50 to-brand/5 px-4 py-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="size-2 shrink-0 rounded-full bg-brand" />
                  <span className="font-heading text-sm font-bold">Squaly</span>
                  <span className="text-border">·</span>
                  <span className="truncate text-xs font-medium text-muted-foreground">
                    {STEPS[active].title}
                  </span>
                </div>
                <span className="shrink-0 rounded-md bg-brand/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-brand uppercase">
                  pratinjau
                </span>
              </div>

              <div className="min-h-[340px] p-4 sm:min-h-[380px] sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={STEPS[active].id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {active === 0 && <PanelTarget />}
                    {active === 1 && <PanelMode />}
                    {active === 2 && <PanelScore />}
                    {active === 3 && <PanelReport />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div
        className={cn(
          "rounded-xl border border-border bg-background px-3 py-2.5 text-sm",
          mono && "font-mono text-[13px]"
        )}
      >
        {value}
      </div>
    </div>
  );
}

function PanelTarget() {
  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Asesmen baru · Sasaran
      </p>
      <Field label="Nama" value="Portal layanan internal" />
      <Field label="URL" value="https://portal.acme.internal" mono />
      <div className="flex flex-wrap gap-2">
        <span className="rounded-lg bg-brand px-3.5 py-1.5 text-xs font-semibold text-brand-foreground shadow-sm shadow-brand/20">
          Website
        </span>
        <span className="rounded-lg border border-border px-3.5 py-1.5 text-xs font-semibold text-muted-foreground">
          Aplikasi
        </span>
      </div>
      <Field
        label="Konteks"
        value="SSO, dashboard KPI, role admin/user. Fokus reliability & usability."
      />
    </div>
  );
}

function PanelMode() {
  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Metode penilaian
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <PenLine className="mb-3 size-5 text-muted-foreground" />
          <p className="font-heading text-sm font-bold">Manual</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Geser sub-skor ISO. Skor utama otomatis.
          </p>
        </div>
        <div className="rounded-xl border border-brand/40 bg-gradient-to-br from-brand/10 to-rose-200/15 p-4 ring-1 ring-brand/20">
          <Bot className="mb-3 size-5 text-brand" />
          <p className="font-heading text-sm font-bold">AI</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Draf skor + ringkasan + saran aksi.
          </p>
          <span className="mt-3 inline-block rounded-md bg-brand px-2.5 py-0.5 text-[10px] font-semibold text-brand-foreground">
            Dipilih
          </span>
        </div>
      </div>
      <div className="rounded-lg border border-dashed border-border bg-muted/20 px-4 py-3 text-xs text-muted-foreground">
        Output AI terstruktur ISO 9126 — siap ditinjau di lembar mutu.
      </div>
    </div>
  );
}

function PanelScore() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Functionality · sub-skor
        </p>
        <span className="rounded-lg bg-muted px-2.5 py-1 font-heading text-sm font-bold tabular-nums">
          4<span className="text-xs font-medium text-muted-foreground"> /5</span>
        </span>
      </div>
      {[
        { name: "Suitability", v: 4 },
        { name: "Accuracy", v: 5 },
        { name: "Security", v: 3 },
        { name: "Interoperability", v: 4 },
      ].map((s) => (
        <div key={s.name} className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="font-medium">{s.name}</span>
            <span className="font-mono tabular-nums text-muted-foreground">
              {s.v}/5
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-brand to-rose-200"
              initial={{ width: 0 }}
              animate={{ width: `${(s.v / 5) * 100}%` }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      ))}
      <p className="text-[11px] text-muted-foreground">
        Skor utama terkunci · dihitung dari rata-rata sub
      </p>
    </div>
  );
}

function PanelReport() {
  const overall = 76;
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">Portal layanan internal</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Website · AI draft · selesai
          </p>
        </div>
        <div className="text-right">
          <motion.p
            className="font-heading text-3xl font-extrabold tabular-nums text-gradient"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {overall}
          </motion.p>
          <p className="text-[11px] text-muted-foreground">/ 100 overall</p>
        </div>
      </div>
      <div className="space-y-2.5">
        {ISO_9126.map((c, i) => {
          const score = DEMO_SCORES[c.id] ?? 3;
          return (
            <div key={c.id} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">{c.name}</span>
                <span className="font-mono tabular-nums">{score}/5</span>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full rounded-full bg-foreground/75"
                  initial={{ width: 0 }}
                  animate={{ width: `${(score / 5) * 100}%` }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-3 gap-2 border-t border-border pt-3">
        {["Kekuatan", "Celah", "Saran"].map((l) => (
          <div
            key={l}
            className="rounded-lg bg-muted/50 px-2 py-2 text-center text-[10px] font-semibold text-muted-foreground"
          >
            {l}
          </div>
        ))}
      </div>
    </div>
  );
}
