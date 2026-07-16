import { NextResponse } from "next/server";
import { z } from "zod";
import { validateRealEmail } from "@/lib/email-validation";

const bodySchema = z.object({
  email: z.string().min(3).max(254),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bodySchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: "Email tidak valid." },
        { status: 400 }
      );
    }

    const result = await validateRealEmail(parsed.data.email);

    return NextResponse.json(result, {
      status: result.ok ? 200 : 422,
    });
  } catch (err) {
    console.error("validate-email error:", err);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Gagal memverifikasi email. Coba lagi beberapa saat.",
      },
      { status: 500 }
    );
  }
}
