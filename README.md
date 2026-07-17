# Squaly

Platform review kualitas website & aplikasi berbasis **ISO/IEC 9126**.

Manual review atau AI review. Stack: Next.js, Tailwind CSS, shadcn/ui, Aceternity UI (navbar).

## Fitur

- Review **manual** — skor 1–5 untuk 6 karakteristik + 22 sub-karakteristik ISO 9126
- Review **AI** — draf assessment otomatis (skor, ringkasan, rekomendasi)
- **Guest mode** — tanpa login; review disimpan di browser (localStorage)
- Dashboard scorecard + radar chart

## Setup

```bash
npm install
cp .env.example .env.local
```

Isi `.env.local` (opsional, hanya untuk AI review):

```env
DEEPSEEK_API_KEY=sk-...
```

Jalankan:

```bash
npm run dev
```

## Catatan

- Tidak ada autentikasi / Supabase. Dashboard & review langsung bisa dipakai.
- Data review tersimpan di localStorage browser (key: `squaly-reviews-v1`).
- Export PDF tersedia di halaman detail review.
- AI key hanya dipakai di server; model tidak ditampilkan di UI.
