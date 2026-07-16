"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type AuthMode = "login" | "signup" | "forgot";

interface AuthFormProps {
  mode: AuthMode;
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/dashboard";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const configured = isSupabaseConfigured();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!configured) {
      toast.error("Auth belum dikonfigurasi", {
        description: "Set NEXT_PUBLIC_SUPABASE_URL dan ANON_KEY di .env.local",
      });
      return;
    }

    const supabase = createClient();
    if (!supabase) return;

    if ((mode === "login" || mode === "signup") && password.length < 6) {
      toast.error("Password minimal 6 karakter");
      return;
    }

    setLoading(true);
    try {
      if (mode === "forgot") {
        const origin =
          typeof window !== "undefined" ? window.location.origin : "";
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${origin}/login`,
        });
        if (error) throw error;
        setSent(true);
        toast.success("Link reset dikirim (jika email terdaftar)");
        return;
      }

      if (mode === "signup") {
        // Verify email is real (MX/SMTP) — no confirmation link required
        const checkRes = await fetch("/api/auth/validate-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim() }),
        });
        const check = (await checkRes.json()) as {
          ok: boolean;
          message?: string;
        };
        if (!check.ok) {
          throw new Error(
            check.message || "Harus memakai email yang valid."
          );
        }

        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: name.trim() || undefined },
          },
        });
        if (error) throw error;
        toast.success("Akun dibuat");
        router.push(nextPath.startsWith("/") ? nextPath : "/dashboard");
        router.refresh();
        return;
      }

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      toast.success("Berhasil masuk");
      router.push(nextPath.startsWith("/") ? nextPath : "/dashboard");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Autentikasi gagal");
    } finally {
      setLoading(false);
    }
  }

  if (mode === "forgot" && sent) {
    return (
      <div className="rounded-2xl border border-border bg-muted/40 p-5 text-sm leading-relaxed">
        <p className="font-semibold">Cek inbox Anda</p>
        <p className="mt-2 text-muted-foreground">
          Jika <span className="font-medium text-foreground">{email}</span>{" "}
          terdaftar, tautan reset sudah dikirim.
        </p>
        <Link
          href="/login"
          className="mt-4 inline-block font-semibold text-brand underline-offset-4 hover:underline"
        >
          Kembali ke masuk
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!configured && (
        <div className="rounded-2xl border border-border bg-muted/50 px-3.5 py-3 text-xs leading-relaxed text-muted-foreground">
          Supabase belum di-set. Auth diperlukan untuk membuat review.
        </div>
      )}

      {mode === "signup" && (
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-semibold">
            Nama tampilan
          </Label>
          <Input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Nama Anda"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-semibold">
          {mode === "signup" ? "Email kerja" : "Email"}
        </Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="nama@perusahaan.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      {mode !== "forgot" && (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="password" className="text-sm font-semibold">
              Password
            </Label>
            {mode === "login" && (
              <Link
                href="/forgot-password"
                className="text-xs font-semibold text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Lupa password?
              </Link>
            )}
          </div>
          <div
            className={cn(
              "flex h-10 w-full items-center gap-1 rounded-xl border border-input bg-transparent pr-1 transition-colors",
              "focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50",
              "has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50 dark:bg-input/30"
            )}
          >
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              placeholder="Minimal 6 karakter"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="h-full flex-1 border-0 bg-transparent shadow-none focus-visible:border-0 focus-visible:ring-0 dark:bg-transparent"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label={
                showPassword ? "Sembunyikan password" : "Tampilkan password"
              }
              tabIndex={0}
            >
              {showPassword ? (
                <EyeOff className="size-4" strokeWidth={2} />
              ) : (
                <Eye className="size-4" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>
      )}

      <Button
        type="submit"
        disabled={loading}
        className={cn(
          "h-11 w-full rounded-full text-[15px] font-semibold shadow-sm"
        )}
      >
        {loading ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Memproses…
          </>
        ) : mode === "login" ? (
          "Masuk"
        ) : mode === "signup" ? (
          "Buat akun"
        ) : (
          "Kirim link reset"
        )}
      </Button>

      <div className="pt-1 text-center text-sm text-muted-foreground">
        {mode === "login" && (
          <>
            Belum punya akun?{" "}
            <Link
              href="/signup"
              className="font-semibold text-foreground underline-offset-4 hover:underline"
            >
              Daftar gratis
            </Link>
          </>
        )}
        {mode === "signup" && (
          <>
            Sudah punya akun?{" "}
            <Link
              href="/login"
              className="font-semibold text-foreground underline-offset-4 hover:underline"
            >
              Masuk
            </Link>
          </>
        )}
        {mode === "forgot" && (
          <>
            Ingat password?{" "}
            <Link
              href="/login"
              className="font-semibold text-foreground underline-offset-4 hover:underline"
            >
              Masuk
            </Link>
          </>
        )}
      </div>
    </form>
  );
}
