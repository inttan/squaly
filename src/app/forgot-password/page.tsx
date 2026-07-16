import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Lupa password",
  description: "Reset password akun Isonorm.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Reset password"
      subtitle="Kami kirim tautan ke email terdaftar."
    >
      <Suspense fallback={null}>
        <AuthForm mode="forgot" />
      </Suspense>
    </AuthShell>
  );
}
