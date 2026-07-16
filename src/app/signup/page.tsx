import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Daftar",
  description: "Buat akun Isonorm — gratis, tanpa kartu kredit.",
};

export default function SignupPage() {
  return (
    <AuthShell
      title="Mulai gratis dengan Isonorm"
      subtitle="Buat akun. Tanpa kartu kredit. Upgrade kapan saja."
    >
      <Suspense fallback={null}>
        <AuthForm mode="signup" />
      </Suspense>
    </AuthShell>
  );
}
