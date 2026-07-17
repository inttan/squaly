"use client";

import {
  ISO_9126,
  type CharacteristicScores,
  type ScoreValue,
} from "@/lib/iso9126";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

interface CharacteristicFormProps {
  scores: CharacteristicScores;
  onChange: (scores: CharacteristicScores) => void;
  readOnly?: boolean;
}

const SCORE_HINTS: Record<ScoreValue, string> = {
  1: "Critical",
  2: "Poor",
  3: "Fair",
  4: "Good",
  5: "Excellent",
};

export function CharacteristicForm({
  scores,
  onChange,
  readOnly = false,
}: CharacteristicFormProps) {
  function updateChar(
    id: string,
    patch: Partial<CharacteristicScores[string]>
  ) {
    onChange({
      ...scores,
      [id]: { ...scores[id], ...patch },
    });
  }

  /** Main score is always derived from sub-characteristic averages. */
  function updateSub(charId: string, subId: string, value: ScoreValue) {
    const current = scores[charId];
    const subScores = { ...(current.subScores ?? {}), [subId]: value };
    const values = Object.values(subScores);
    const avg = Math.round(
      values.reduce((a, b) => a + b, 0) / values.length
    ) as ScoreValue;
    updateChar(charId, { subScores, score: avg });
  }

  return (
    <div className="space-y-6">
      {ISO_9126.map((char, index) => {
        const entry = scores[char.id];
        const mainScore = (entry?.score ?? 3) as ScoreValue;

        return (
          <section
            key={char.id}
            className="rounded-2xl border border-border/70 bg-card/90 p-5 shadow-sm backdrop-blur-sm"
          >
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-heading text-base font-semibold tracking-tight">
                    {char.name}
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    · {char.nameId}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {char.description}
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-1.5">
                <span className="font-heading text-2xl font-semibold tabular-nums">
                  {mainScore}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  / 5
                </span>
              </div>
            </div>

            {/* Main score slider — visible but locked (auto from subs) */}
            <div className="mb-5 space-y-1">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Skor karakteristik</span>
                <span className="font-medium text-foreground">
                  {SCORE_HINTS[mainScore]} · otomatis
                </span>
              </div>
              <Slider
                min={1}
                max={5}
                step={1}
                value={[mainScore]}
                disabled
                aria-readonly
                className="pointer-events-none py-2 opacity-80"
              />
              <div className="flex justify-between font-mono text-[10px] text-muted-foreground">
                <span>1</span>
                <span>2</span>
                <span>3</span>
                <span>4</span>
                <span>5</span>
              </div>
            </div>

            <div className="mb-4 grid gap-3 sm:grid-cols-2">
              {char.subCharacteristics.map((sub) => {
                const subScore =
                  entry?.subScores?.[sub.id] ?? (3 as ScoreValue);
                return (
                  <div
                    key={sub.id}
                    className="rounded-lg border border-border/80 bg-muted/30 p-3"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <Label className="text-sm font-medium">{sub.name}</Label>
                      <span
                        className={cn(
                          "rounded-md px-1.5 py-0.5 font-mono text-xs tabular-nums",
                          subScore >= 4
                            ? "bg-emerald-500/10 text-emerald-700"
                            : subScore <= 2
                              ? "bg-rose-500/10 text-rose-700"
                              : "bg-muted text-muted-foreground"
                        )}
                      >
                        {subScore}
                      </span>
                    </div>
                    <p className="mb-2 text-xs leading-relaxed text-muted-foreground">
                      {sub.description}
                    </p>
                    <Slider
                      min={1}
                      max={5}
                      step={1}
                      value={[subScore]}
                      disabled={readOnly}
                      onValueChange={(v) => {
                        const next = Array.isArray(v) ? v[0] : v;
                        updateSub(char.id, sub.id, next as ScoreValue);
                      }}
                    />
                  </div>
                );
              })}
            </div>

            <div className="space-y-2">
              <Label htmlFor={`notes-${char.id}`} className="text-sm">
                Catatan
              </Label>
              <Textarea
                id={`notes-${char.id}`}
                placeholder="Temuan, bukti, atau asumsi untuk karakteristik ini…"
                value={entry?.notes ?? ""}
                readOnly={readOnly}
                disabled={readOnly}
                onChange={(e) =>
                  updateChar(char.id, { notes: e.target.value })
                }
                rows={2}
                className="resize-none"
              />
            </div>
          </section>
        );
      })}
    </div>
  );
}
