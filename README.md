# Isonorm

Platform review kualitas website & aplikasi berbasis **ISO/IEC 9126**.

Manual review atau AI review. Stack: Next.js, Tailwind CSS, shadcn/ui, Supabase, Aceternity UI (navbar).

## Fitur

- Review **manual** — skor 1–5 untuk 6 karakteristik + 22 sub-karakteristik ISO 9126
- Review **AI** — draf assessment otomatis (skor, ringkasan, rekomendasi)
- **Auth wajib** — login sebelum membuat/melihat review
- Dashboard scorecard + radar chart

## Setup

```bash
npm install
cp .env.example .env.local
```

Isi `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
DEEPSEEK_API_KEY=sk-...
```

Jalankan SQL di `supabase/schema.sql`, lalu:

```bash
npm run dev
```

## Catatan

- Auth Supabase **wajib** untuk dashboard & review (tidak ada guest mode).
- Saat **daftar**, email diverifikasi server-side (format, domain MX, disposable, dan mailbox SMTP bila memungkinkan) — **tanpa** wajib konfirmasi lewat link email.
- AI key hanya dipakai di server; model tidak ditampilkan di UI.
