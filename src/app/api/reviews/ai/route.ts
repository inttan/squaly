import { NextResponse } from "next/server";
import { z } from "zod";
import { runAiReview, isDeepseekConfigured } from "@/lib/deepseek";

const bodySchema = z.object({
  title: z.string().min(1).max(200),
  target_url: z.string().url().optional().or(z.literal("")),
  target_type: z.enum(["website", "application"]),
  description: z.string().max(4000).optional(),
});

export async function POST(request: Request) {
  try {
    if (!isDeepseekConfigured()) {
      return NextResponse.json(
        {
          error:
            "AI belum dikonfigurasi. Tambahkan DEEPSEEK_API_KEY di .env.local.",
        },
        { status: 503 }
      );
    }

    const json = await request.json();
    const parsed = bodySchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Input tidak valid", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { title, target_url, target_type, description } = parsed.data;

    const result = await runAiReview({
      title,
      target_url: target_url || undefined,
      target_type,
      description,
    });

    return NextResponse.json({ result });
  } catch (err) {
    console.error("AI review error:", err);
    const message =
      err instanceof Error ? err.message : "Gagal menjalankan AI review";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
