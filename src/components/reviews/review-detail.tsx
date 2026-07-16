"use client";

import Link from "next/link";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import type { Review } from "@/lib/types";
import {
  ISO_9126,
  characteristicAverage,
  scoreLabel,
  scoreToPercent,
} from "@/lib/iso9126";
import { ScoreRing } from "@/components/reviews/score-ring";
import { QualityRadar } from "@/components/reviews/radar-chart";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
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
  ExternalLink,
  Globe,
  LayoutGrid,
  Lightbulb,
  PenLine,
  TriangleAlert,
} from "lucide-react";

interface ReviewDetailProps {
  review: Review;
}

export function ReviewDetail({ review }: ReviewDetailProps) {
  const avg = characteristicAverage(review.scores);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-3">
          <Link
            href="/dashboard"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "-ml-2 gap-1"
            )}
          >
            <ArrowLeft className="size-3.5" />
            Dashboard
          </Link>
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="gap-1 font-normal">
                {review.mode === "ai" ? (
                  <>
                    <Bot className="size-3" /> AI
                  </>
                ) : (
                  <>
                    <PenLine className="size-3" /> Manual
                  </>
                )}
              </Badge>
              <Badge variant="outline" className="gap-1 font-normal">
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
            </div>
            <h1 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              {review.title}
            </h1>
            {review.target_url && (
              <a
                href={review.target_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
              >
                {review.target_url}
                <ExternalLink className="size-3" />
              </a>
            )}
            <p className="mt-2 text-xs text-muted-foreground">
              {format(new Date(review.created_at), "d MMMM yyyy · HH:mm", {
                locale: localeId,
              })}
            </p>
          </div>
        </div>
        <ScoreRing score={review.overall_score} label="Overall" />
      </div>

      {review.summary && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Ringkasan</CardTitle>
            <CardDescription>
              Skor rata-rata {avg}/5 · {scoreLabel(avg)}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed text-foreground/90">
              {review.summary}
            </p>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Profil kualitas</CardTitle>
            <CardDescription>
              Radar keenam karakteristik ISO 9126
            </CardDescription>
          </CardHeader>
          <CardContent>
            <QualityRadar scores={review.scores} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Skor per karakteristik</CardTitle>
            <CardDescription>Skala 1–5, dikonversi ke persen</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {ISO_9126.map((c) => {
              const score = review.scores[c.id]?.score ?? 0;
              const pct = scoreToPercent(score);
              return (
                <div key={c.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{c.name}</span>
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {score}/5 · {pct}%
                    </span>
                  </div>
                  <Progress value={pct} className="h-1.5" />
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {(review.strengths.length > 0 ||
        review.weaknesses.length > 0 ||
        review.recommendations.length > 0) && (
        <div className="grid gap-4 md:grid-cols-3">
          <InsightList
            title="Kekuatan"
            icon={<CheckCircle2 className="size-4 text-emerald-600" />}
            items={review.strengths}
            empty="Belum ada catatan kekuatan"
          />
          <InsightList
            title="Kelemahan"
            icon={<TriangleAlert className="size-4 text-amber-600" />}
            items={review.weaknesses}
            empty="Belum ada catatan kelemahan"
          />
          <InsightList
            title="Rekomendasi"
            icon={<Lightbulb className="size-4 text-sky-600" />}
            items={review.recommendations}
            empty="Belum ada rekomendasi"
          />
        </div>
      )}

      <div className="space-y-4">
        <h2 className="font-heading text-lg font-semibold tracking-tight">
          Detail ISO 9126
        </h2>
        <div className="grid gap-4">
          {ISO_9126.map((c, i) => {
            const entry = review.scores[c.id];
            return (
              <Card key={c.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <CardTitle className="flex items-center gap-2 text-base">
                        <span className="font-mono text-xs text-muted-foreground">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {c.name}
                        <span className="font-normal text-muted-foreground">
                          · {c.nameId}
                        </span>
                      </CardTitle>
                      <CardDescription className="mt-1">
                        {c.description}
                      </CardDescription>
                    </div>
                    <div className="rounded-lg bg-muted px-3 py-1.5 text-center">
                      <p className="font-heading text-xl font-semibold tabular-nums">
                        {entry?.score ?? "—"}
                      </p>
                      <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
                        / 5
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {entry?.notes && (
                    <p className="rounded-lg bg-muted/50 p-3 text-sm leading-relaxed">
                      {entry.notes}
                    </p>
                  )}
                  <div className="grid gap-2 sm:grid-cols-2">
                    {c.subCharacteristics.map((sub) => (
                      <div
                        key={sub.id}
                        className="flex items-center justify-between rounded-md border border-border/70 px-3 py-2 text-sm"
                      >
                        <span className="text-muted-foreground">{sub.name}</span>
                        <span className="font-mono text-xs font-medium tabular-nums">
                          {entry?.subScores?.[sub.id] ?? "—"}/5
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function InsightList({
  title,
  icon,
  items,
  empty,
}: {
  title: string;
  icon: React.ReactNode;
  items: string[];
  empty: string;
}) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-sm font-medium">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">{empty}</p>
        ) : (
          <ul className="space-y-2">
            {items.map((item, idx) => (
              <li
                key={idx}
                className="flex gap-2 text-sm leading-relaxed text-foreground/90"
              >
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-foreground/40" />
                {item}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
