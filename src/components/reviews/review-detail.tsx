"use client";

import { useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import type { Review } from "@/lib/types";
import {
  ISO_9126,
  characteristicAverage,
  scoreLabel,
  scoreLabelId,
  scoreMeaning,
  scoreToPercent,
  scoreTone,
} from "@/lib/iso9126";
import {
  buildCharacteristicInsights,
  fallbackRecommendations,
  fallbackStrengths,
  fallbackWeaknesses,
} from "@/lib/review-insights";
import { exportReviewPdf } from "@/lib/export-pdf";
import { ScoreRing } from "@/components/reviews/score-ring";
import { QualityRadar } from "@/components/reviews/radar-chart";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Globe,
  LayoutGrid,
  Lightbulb,
  Loader2,
  PenLine,
  TriangleAlert,
  Star,
  TrendingUp,
  TrendingDown,
  Target,
} from "lucide-react";
import { toast } from "sonner";

interface ReviewDetailProps {
  review: Review;
}

const toneClass: Record<ReturnType<typeof scoreTone>, string> = {
  excellent: "bg-emerald-500/12 text-emerald-700 ring-emerald-500/20",
  good: "bg-sky-500/12 text-sky-700 ring-sky-500/20",
  fair: "bg-amber-500/12 text-amber-800 ring-amber-500/25",
  poor: "bg-orange-500/12 text-orange-800 ring-orange-500/25",
  critical: "bg-red-500/12 text-red-700 ring-red-500/20",
};

const chartColors = [
  "bg-rose-400",
  "bg-orange-400",
  "bg-teal-400",
  "bg-blue-400",
  "bg-purple-400",
  "bg-amber-400",
];

export function ReviewDetail({ review }: ReviewDetailProps) {
  const avg = characteristicAverage(review.scores);
  const insights = buildCharacteristicInsights(review.scores);
  const strengths = fallbackStrengths(review);
  const weaknesses = fallbackWeaknesses(review);
  const recommendations = fallbackRecommendations(review);
  const [exporting, setExporting] = useState(false);

  function handleExport() {
    setExporting(true);
    try {
      exportReviewPdf(review);
      toast.success("PDF berhasil diunduh");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Gagal mengekspor PDF"
      );
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Back link & Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-3">
          <Link
            href="/dashboard"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "-ml-2 gap-1 rounded-xl"
            )}
          >
            <ArrowLeft className="size-3.5" />
            Panel Skor
          </Link>
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge
                variant="secondary"
                className="gap-1 rounded-lg bg-rose-50 text-rose-700 ring-rose-200 font-medium"
              >
                {review.mode === "ai" ? (
                  <>
                    <Bot className="size-3" /> AI-Powered
                  </>
                ) : (
                  <>
                    <PenLine className="size-3" /> Manual
                  </>
                )}
              </Badge>
              <Badge variant="outline" className="gap-1 rounded-lg font-medium">
                {review.target_type === "website" ? (
                  <>
                    <Globe className="size-3" /> Website
                  </>
                ) : (
                  <>
                    <LayoutGrid className="size-3" /> Aplikasi
                  </>
                )}
              </Badge>
              <Badge
                variant="outline"
                className={cn(
                  "rounded-lg font-medium ring-1",
                  toneClass[scoreTone(avg)]
                )}
              >
                <Star className="mr-1 h-3 w-3" />
                {scoreLabelId(avg)}
              </Badge>
            </div>
            <h1 className="font-heading text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {review.title}
            </h1>
            {review.target_url && (
              <a
                href={review.target_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 text-sm text-rose-600 transition-colors hover:text-rose-700 hover:underline"
              >
                {review.target_url}
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-rose-400" />
              {format(new Date(review.created_at), "d MMMM yyyy · HH:mm", {
                locale: localeId,
              })}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-3">
          <Button
            type="button"
            onClick={handleExport}
            disabled={exporting}
            className="h-10 gap-2 rounded-xl bg-rose-500 text-white shadow-md hover:bg-rose-600 transition-colors"
          >
            {exporting ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Download className="size-4" />
            )}
            Export PDF
          </Button>
          <div className="rounded-2xl border border-rose-100 bg-gradient-to-br from-rose-50 to-white p-4 shadow-sm ring-1 ring-rose-100">
            <ScoreRing score={review.overall_score} label="Overall" />
            <p className="mt-1 text-center text-xs text-slate-500">
              {scoreLabel(avg)} ({avg}/5)
            </p>
          </div>
        </div>
      </div>

      {/* Executive Summary Card */}
      <Card className="overflow-hidden border-rose-100 bg-gradient-to-br from-rose-50 via-white to-white shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-100">
              <FileText className="h-4 w-4 text-rose-600" />
            </div>
            <CardTitle className="text-base font-semibold">Ringkasan Eksekutif</CardTitle>
          </div>
          <CardDescription className="text-sm">
            Skor rata-rata <span className="font-semibold text-rose-600">{avg}/5</span> · {scoreLabel(avg)} · Overall <span className="font-semibold">{review.overall_score}/100</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm leading-relaxed text-slate-700">
            {review.summary?.trim() ||
              `Review ini memperoleh skor keseluruhan ${review.overall_score}/100. Rata-rata karakteristik ISO 9126 adalah ${avg}/5 (${scoreLabelId(avg)}): ${scoreMeaning(avg)}`}
          </p>
          <div className="flex flex-wrap gap-2 rounded-xl bg-white/80 p-3 text-xs text-slate-600">
            <span className="flex items-center gap-1">
              <span className="inline-flex h-2 w-2 rounded-full bg-rose-400" />
              {insights.length} karakteristik utama
            </span>
            <span className="text-rose-200">•</span>
            <span className="flex items-center gap-1">
              <span className="inline-flex h-2 w-2 rounded-full bg-teal-400" />
              {insights.reduce((acc, i) => acc + i.subRows.length, 0)} sub-karakteristik
            </span>
            <span className="text-rose-200">•</span>
            <span className="flex items-center gap-1">
              <span className="inline-flex h-2 w-2 rounded-full bg-amber-400" />
              ISO/IEC 9126
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Radar & Scores Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Target className="h-4 w-4 text-rose-500" />
              Profil Kualitas
            </CardTitle>
            <CardDescription>Visualisasi radar keenam karakteristik ISO 9126</CardDescription>
          </CardHeader>
          <CardContent>
            <QualityRadar scores={review.scores} />
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-rose-500" />
              Skor Per Karakteristik
            </CardTitle>
            <CardDescription>Skala 1-5 dengan label kualitas</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {ISO_9126.map((c, i) => {
              const score = review.scores[c.id]?.score ?? 0;
              const pct = scoreToPercent(score);
              const colorClass = chartColors[i % chartColors.length];
              return (
                <div key={c.id} className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="flex items-center gap-2 font-medium">
                      <span className={cn("h-2 w-2 rounded-full", colorClass)} />
                      {c.name}
                    </span>
                    <span className="flex items-center gap-2 font-mono text-xs tabular-nums text-slate-500">
                      <span
                        className={cn(
                          "rounded-md px-1.5 py-0.5 text-[10px] font-semibold ring-1",
                          toneClass[scoreTone(score)]
                        )}
                      >
                        {scoreLabelId(score)}
                      </span>
                      <span className="font-bold text-slate-700">{score}/5</span>
                      <span className="text-slate-400">· {pct}%</span>
                    </span>
                  </div>
                  <div className="relative h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={cn("h-full rounded-full transition-all", colorClass)}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Insights Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <InsightCard
          title="Kekuatan"
          icon={<CheckCircle2 className="h-4 w-4 text-emerald-600" />}
          items={strengths}
          empty="Belum ada catatan kekuatan"
          accent="emerald"
        />
        <InsightCard
          title="Celah & Kelemahan"
          icon={<TriangleAlert className="h-4 w-4 text-amber-600" />}
          items={weaknesses}
          empty="Belum ada catatan kelemahan"
          accent="amber"
        />
        <InsightCard
          title="Saran & Rekomendasi"
          icon={<Lightbulb className="h-4 w-4 text-sky-600" />}
          items={recommendations}
          empty="Belum ada rekomendasi"
          accent="sky"
        />
      </div>

      {/* Detailed Analysis */}
      <div className="space-y-4">
        <div>
          <h2 className="font-heading text-lg font-extrabold tracking-tight flex items-center gap-2">
            <TrendingDown className="h-5 w-5 text-rose-500" />
            Penjelasan Penilaian ISO 9126
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Mengapa skor diberikan, bukti/observasi, dampak, dan breakdown sub-karakteristik.
          </p>
        </div>
        <div className="grid gap-4">
          {insights.map((insight, i) => (
            <Card key={insight.id} className="overflow-hidden border-slate-200 shadow-sm transition-shadow hover:shadow-md">
              <CardHeader className="pb-4 bg-gradient-to-r from-slate-50 to-white">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-rose-100 text-xs font-bold text-rose-600">
                        {i + 1}
                      </span>
                      <CardTitle className="text-base font-semibold">
                        {insight.name}
                      </CardTitle>
                      <span className="text-sm text-slate-400">· {insight.nameId}</span>
                      <span
                        className={cn(
                          "rounded-lg px-2 py-0.5 text-[11px] font-semibold ring-1",
                          toneClass[scoreTone(insight.score || 1)]
                        )}
                      >
                        {insight.label}
                      </span>
                    </div>
                    <CardDescription className="text-sm">
                      {insight.description}
                    </CardDescription>
                  </div>
                  <div className="flex flex-col items-center rounded-xl bg-gradient-to-br from-rose-500 to-rose-600 px-4 py-2 text-center text-white shadow-md">
                    <p className="font-heading text-2xl font-extrabold tabular-nums">
                      {insight.score || "—"}
                    </p>
                    <p className="text-[10px] font-medium tracking-wide opacity-80 uppercase">/ 5</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Notes Box */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-rose-600">
                    <Star className="h-3.5 w-3.5" />
                    Mengapa Dinilai Demikian
                  </p>
                  <p className="text-sm leading-relaxed text-slate-700">
                    {insight.notes}
                  </p>
                </div>

                {/* Evidence & Impact */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                      <Target className="h-3.5 w-3.5" />
                      Bukti / Observasi
                    </p>
                    <p className="text-sm leading-relaxed text-slate-700">{insight.evidence}</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                      <TrendingUp className="h-3.5 w-3.5" />
                      Dampak
                    </p>
                    <p className="text-sm leading-relaxed text-slate-700">{insight.impact}</p>
                  </div>
                </div>

                {/* Sub-characteristics */}
                <div>
                  <p className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Sub-Karakteristik ({insight.subRows.length})
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {insight.subRows.map((sub) => (
                      <div
                        key={sub.id}
                        className="rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-3 transition-colors hover:bg-slate-50"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-medium text-sm">{sub.name}</span>
                          <span className={cn(
                            "rounded-md px-2 py-0.5 font-mono text-xs font-bold",
                            sub.score >= 4
                              ? "bg-emerald-100 text-emerald-700"
                              : sub.score <= 2
                                ? "bg-red-100 text-red-700"
                                : "bg-slate-200 text-slate-600"
                          )}>
                            {sub.score || "—"}/5
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-slate-500">
                          {sub.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Export CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-dashed border-rose-200 bg-gradient-to-r from-rose-50 via-white to-rose-50 px-6 py-5">
        <div>
          <p className="text-base font-semibold text-slate-900">Simpan Laporan Resmi</p>
          <p className="mt-1 text-sm text-slate-500">
            PDF berisi skor lengkap, penjelasan detail, dan rekomendasi — cocok untuk arsip atau dokumentasi.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={handleExport}
          disabled={exporting}
          className="h-11 gap-2 rounded-xl border-rose-200 bg-white px-5 text-rose-600 shadow-sm hover:bg-rose-50 hover:border-rose-300 transition-all"
        >
          {exporting ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Download className="size-4" />
          )}
          Unduh PDF
        </Button>
      </div>
    </div>
  );
}

function InsightCard({
  title,
  icon,
  items,
  empty,
  accent,
}: {
  title: string;
  icon: React.ReactNode;
  items: string[];
  empty: string;
  accent: "emerald" | "amber" | "sky";
}) {
  const bgClass = accent === "emerald"
    ? "from-emerald-50/50 to-white border-emerald-100"
    : accent === "amber"
      ? "from-amber-50/50 to-white border-amber-100"
      : "from-sky-50/50 to-white border-sky-100";

  const bulletClass = accent === "emerald"
    ? "bg-emerald-400"
    : accent === "amber"
      ? "bg-amber-400"
      : "bg-sky-400";

  return (
    <Card className={cn("h-full bg-gradient-to-br", bgClass, "border shadow-sm")}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-sm font-semibold">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-sm text-slate-500">{empty}</p>
        ) : (
          <ul className="space-y-2.5">
            {items.map((item, idx) => (
              <li
                key={idx}
                className="flex gap-2.5 text-sm leading-relaxed text-slate-700"
              >
                <span
                  className={cn(
                    "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
                    bulletClass
                  )}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
