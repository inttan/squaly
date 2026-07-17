"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Review } from "@/lib/types";
import { characteristicAverage, scoreLabel } from "@/lib/iso9126";
import { ArrowUpRight, Bot, Globe, LayoutGrid, PenLine } from "lucide-react";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const avg = characteristicAverage(review.scores);
  const label = scoreLabel(avg);

  return (
    <Link href={`/reviews/${review.id}`} className="group block">
      <Card className="h-full rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-[0_16px_40px_-24px_var(--glow-brand)]">
        <CardHeader className="pb-3">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Badge
              variant="secondary"
              className="gap-1 rounded-md font-medium"
            >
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
            <Badge variant="outline" className="gap-1 rounded-md font-medium">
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
          <CardTitle className="flex items-start justify-between gap-2 text-base font-bold leading-snug">
            <span className="line-clamp-2 transition-colors group-hover:text-brand">
              {review.title}
            </span>
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand group-hover:opacity-100" />
          </CardTitle>
          {review.target_url && (
            <p className="truncate text-xs text-muted-foreground">
              {review.target_url}
            </p>
          )}
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-end justify-between gap-3 border-t border-border/60 pt-4">
            <div>
              <p className="font-heading text-3xl font-extrabold tabular-nums tracking-tight text-gradient">
                {review.overall_score}
              </p>
              <p className="text-xs text-muted-foreground">
                {label} · avg {avg}/5
              </p>
            </div>
            <p className="text-right text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(review.created_at), {
                addSuffix: true,
                locale: localeId,
              })}
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
