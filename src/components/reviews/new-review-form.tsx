"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  emptyScores,
  type CharacteristicScores,
} from "@/lib/iso9126";
import type { ReviewMode, TargetType } from "@/lib/types";
import { createReview } from "@/lib/reviews";
import { CharacteristicForm } from "@/components/reviews/characteristic-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bot, Loader2, PenLine } from "lucide-react";
import { toast } from "sonner";

export function NewReviewForm() {
  const router = useRouter();
  const submittingRef = useRef(false);
  const [mode, setMode] = useState<ReviewMode>("ai");
  const [title, setTitle] = useState("");
  const [targetUrl, setTargetUrl] = useState("");
  const [targetType, setTargetType] = useState<TargetType>("website");
  const [description, setDescription] = useState("");
  const [scores, setScores] = useState<CharacteristicScores>(emptyScores());
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [aiPhase, setAiPhase] = useState<string | null>(null);

  const locked = loading || done;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submittingRef.current || locked) return;

    if (!title.trim()) {
      toast.error("Nama sasaran wajib diisi");
      return;
    }

    submittingRef.current = true;
    setLoading(true);

    try {
      if (mode === "ai") {
        setAiPhase("Menganalisis target…");
        const res = await fetch("/api/reviews/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: title.trim(),
            target_url: targetUrl.trim() || undefined,
            target_type: targetType,
            description: description.trim() || undefined,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "AI review gagal");
        }

        setAiPhase("Menyimpan hasil…");
        const review = await createReview({
          title: title.trim(),
          target_url: targetUrl.trim() || undefined,
          target_type: targetType,
          description: description.trim() || undefined,
          mode: "ai",
          scores: data.result.scores,
          summary: data.result.summary,
          strengths: data.result.strengths,
          weaknesses: data.result.weaknesses,
          recommendations: data.result.recommendations,
        });

        setDone(true);
        setAiPhase("Selesai · mengalihkan…");
        toast.success("Asesmen AI selesai");
        router.push(`/reviews/${review.id}`);
        // Keep locked until navigation — do not unlock in finally
        return;
      }

      const review = await createReview({
        title: title.trim(),
        target_url: targetUrl.trim() || undefined,
        target_type: targetType,
        description: description.trim() || undefined,
        mode: "manual",
        scores,
        summary: description.trim() || undefined,
      });

      setDone(true);
      setAiPhase("Selesai · mengalihkan…");
      toast.success("Asesmen manual disimpan");
      router.push(`/reviews/${review.id}`);
    } catch (err) {
      submittingRef.current = false;
      setLoading(false);
      setDone(false);
      setAiPhase(null);
      toast.error(err instanceof Error ? err.message : "Terjadi kesalahan");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <Card className="rounded-xl">
        <CardHeader className="pb-4">
          <p className="mb-1 text-[11px] font-bold tracking-[0.12em] text-brand uppercase">
            Langkah 1
          </p>
          <CardTitle className="text-lg font-bold">Sasaran</CardTitle>
        </CardHeader>
        <CardContent className="grid min-w-0 gap-5 sm:grid-cols-2">
          <div className="min-w-0 space-y-2 sm:col-span-2">
            <Label htmlFor="title" className="text-sm font-medium">
              Nama
            </Label>
            <Input
              id="title"
              placeholder="Portal pelanggan"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              disabled={locked}
            />
          </div>

          <div className="min-w-0 space-y-2 sm:col-span-2">
            <Label htmlFor="url" className="text-sm font-medium">
              URL
            </Label>
            <Input
              id="url"
              type="url"
              placeholder="https://example.com"
              value={targetUrl}
              onChange={(e) => setTargetUrl(e.target.value)}
              disabled={locked}
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <Label className="text-sm font-medium">Tipe</Label>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["website", "Website"],
                  ["application", "Aplikasi"],
                ] as const
              ).map(([value, label]) => (
                <Button
                  key={value}
                  type="button"
                  variant={targetType === value ? "default" : "outline"}
                  className="h-10 rounded-xl px-4"
                  disabled={locked}
                  onClick={() => setTargetType(value)}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>

          <div className="min-w-0 space-y-2 sm:col-span-2">
            <Label htmlFor="description" className="text-sm font-medium">
              Konteks
            </Label>
            <Textarea
              id="description"
              placeholder="Fitur utama, pengguna target, stack, catatan yang ingin dinilai…"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              disabled={locked}
              className="max-w-full"
            />
          </div>
        </CardContent>
      </Card>

      <Tabs
        value={mode}
        onValueChange={(v) => {
          if (!locked) setMode(v as ReviewMode);
        }}
        className="w-full"
      >
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="ai" className="gap-1.5" disabled={locked}>
            <Bot className="size-3.5" />
            Asesmen AI
          </TabsTrigger>
          <TabsTrigger value="manual" className="gap-1.5" disabled={locked}>
            <PenLine className="size-3.5" />
            Asesmen manual
          </TabsTrigger>
        </TabsList>

        <TabsContent value="ai" className="mt-6">
          <p className="rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-sm text-muted-foreground">
            AI mengisi skor ISO 9126, alasan, dan ringkasan untuk Anda.
          </p>
        </TabsContent>

        <TabsContent value="manual" className="mt-6 space-y-4">
          <CharacteristicForm
            scores={scores}
            onChange={setScores}
            readOnly={locked}
          />
        </TabsContent>
      </Tabs>

      <div className="sticky bottom-4 z-10 space-y-2 rounded-xl border border-border/70 bg-card/90 p-3 shadow-[0_16px_48px_-16px_oklch(0.3_0.04_170_/_0.3)] backdrop-blur-xl">
        <p className="px-1 text-center text-xs font-medium text-muted-foreground">
          {aiPhase ?? (mode === "ai" ? "Asesmen AI" : "Asesmen manual")}
        </p>
        <Button
          type="submit"
          disabled={locked}
          size="lg"
          className="h-12 w-full rounded-lg text-[15px]"
          aria-busy={locked}
        >
          {locked ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              {done ? "Mengalihkan…" : "Memproses…"}
            </>
          ) : mode === "ai" ? (
            "Jalankan AI"
          ) : (
            "Simpan lembar"
          )}
        </Button>
      </div>
    </form>
  );
}
