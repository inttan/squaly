# DOKUMEN PERANCANGAN SISTEM

## SQUALY: TOOL PENILAIAN KUALITAS PERANGKAT LUNAK BERBASIS ISO/IEC 9126

---

**Program Studi:** Sistem Informasi

**Mata Kuliah:** Analisis dan Perancangan Sistem

**Dosen Pengampu:** [Nama Dosen]

---

**Nama Kelompok:** [Nama Kelompok]

**Anggota Kelompok:**

1. [Nama Anggota 1]
2. [Nama Anggota 2]
3. [Nama Anggota 3]

---

**Tanggal Penyusunan:** 17 Juli 2026

---

## KATA PENGANTAR

Puji dan syukur penulis panjatkan kepada Tuhan Yang Maha Esa, karena atas berkat rahmat dan karunia-Nya, penulis dapat menyelesaikan dokumen perancangan sistem yang berjudul "SQUALY: Tool Penilaian Kualitas Perangkat Lunak Berbasis ISO/IEC 9126" dengan baik dan tepat waktu.

Dokumen ini disusun sebagai salah satu tugas akhir mata kuliah Analisis dan Perancangan Sistem. Melalui dokumen ini, penulis berharap dapat memberikan kontribusi dalam bidang quality assurance perangkat lunak dengan menghadirkan suatu tool yang dapat membantu evaluator dalam menilai kualitas perangkat lunak secara sistematis dan terstruktur.

Penulis menyadari bahwa dokumen ini masih jauh dari sempurna. Oleh karena itu, penulis sangat mengharapkan kritik dan saran yang bersifat membangun dari pembaca demi perbaikan dan penyempurnaan dokumen ini di masa yang akan datang.

---

## DAFTAR ISI

---

## BAB I

## PENDAHULUAN

### 1.1 Latar Belakang

Perangkat lunak telah menjadi bagian yang tidak terpisahkan dari kehidupan modern. Hampir seluruh aspek kehidupan manusia, mulai dari komunikasi, pendidikan, bisnis, hingga hiburan, bergantung pada perangkat lunak yang berkualitas. Oleh karena itu, penjaminan kualitas perangkat lunak menjadi hal yang sangat krusial untuk diperhatikan oleh para pengembang dan pelaku industri teknologi informasi.

ISO/IEC 9126 merupakan standar internasional yang secara khusus diciptakan untuk mendefinisikan model kualitas perangkat lunak. Standar ini mencakup enam karakteristik utama dan dua puluh dua sub-karakteristik yang dapat digunakan sebagai acuan dalam menilai dan mengukur kualitas perangkat lunak secara komprehensif. Penerapan standar ini memungkinkan evaluator untuk memberikan penilaian yang objektif, terstruktur, dan dapat dibandingkan antar produk perangkat lunak.

Dalam praktiknya, evaluasi kualitas perangkat lunak secara manual membutuhkan waktu yang tidak sedikit dan keahlian khusus di bidang quality assurance. Selain itu, dokumentasi hasil evaluasi yang sering kali tidak terstruktur dengan baik menjadi hambatan tersendiri dalam komunikasi antar tim pengembang dan stakeholder. Hal ini mendorong perlunya suatu tools yang dapat membantu dan mempercepat proses evaluasi kualitas perangkat lunak.

Berdasarkan permasalahan tersebut, dikembangkanlah Squaly sebagai web-based quality assessment tool yang mampu membantu evaluator dalam menilai kualitas perangkat lunak berbasis standar ISO/IEC 9126 secara lebih efisien. Dengan adanya dukungan kecerdasan buatan (Artificial Intelligence) dalam proses evaluasinya, tools ini diharapkan dapat memberikan hasil penilaian yang komprehensif dalam waktu yang relatif singkat.

### 1.2 Rumusan Masalah

Berdasarkan latar belakang yang telah diuraikan, maka rumusan masalah dalam perancangan sistem ini adalah sebagai berikut:

1. Bagaimana merancang suatu sistem yang dapat melakukan penilaian kualitas perangkat lunak berdasarkan standar ISO/IEC 9126?
2. Bagaimana mengintegrasikan kecerdasan buatan dalam proses evaluasi untuk mempercepat dan meningkatkan akurasi penilaian?
3. Bagaimana merancang sistem yang dapat menghasilkan dokumentasi penilaian dalam format yang profesional dan mudah dipahami?
4. Bagaimana merancang antarmuka pengguna yang intuitif dan mudah digunakan oleh berbagai kalangan pengguna?

### 1.3 Tujuan Perancangan

Sejalan dengan rumusan masalah yang telah diuraikan, maka tujuan dari perancangan sistem ini adalah sebagai berikut:

1. Merancang suatu sistem penilaian kualitas perangkat lunak berbasis standar ISO/IEC 9126 yang komprehensif.
2. Mengintegrasikan teknologi kecerdasan buatan untuk mempercepat proses evaluasi dan memberikan hasil analisis yang mendalam.
3. Merancang fitur export laporan dalam format PDF yang profesional untuk keperluan dokumentasi.
4. Menciptakan antarmuka pengguna yang user-friendly dan responsif untuk berbagai perangkat.

### 1.4 Ruang Lingkup

Ruang lingkup perancangan dan pengembangan sistem Squaly adalah sebagai berikut:

1. Sistem hanya mencakup keenam karakteristik utama dan dua puluh dua sub-karakteristik sesuai standar ISO/IEC 9126.
2. Sistem menyediakan dua mode penilaian, yaitu mode kecerdasan buatan (AI-Powered) dan mode manual.
3. Sistem menggunakan API DeepSeek untuk mendukung fitur AI-Powered assessment.
4. Sistem menyimpan data penilaian secara lokal menggunakan browser localStorage (tanpa backend server).
5. Sistem menghasilkan laporan penilaian dalam format dokumen PDF.

### 1.5 Manfaat Perancangan

Manfaat yang diharapkan dari perancangan sistem ini adalah sebagai berikut:

1. Mempercepat proses evaluasi kualitas perangkat lunak dengan pendekatan yang sistematis.
2. Memberikan hasil penilaian yang konsisten dan objektif berdasarkan standar internasional.
3. Memudahkan dokumentasi hasil penilaian untuk keperluan audit dan pelaporan.
4. Menyediakan tools yang dapat digunakan secara luas karena berbasis web dan tidak memerlukan instalasi khusus.

---

## BAB II

## TINJAUAN PUSTAKA

### 2.1 Kualitas Perangkat Lunak

Kualitas perangkat lunak dapat diartikan sebagai tingkat kesesuaian perangkat lunak terhadap kebutuhan pengguna dan spesifikasi yang telah ditetapkan. Kualitas perangkat lunak mencakup berbagai aspek, mulai dari fungsionalitas, keandalan, kemudahan penggunaan, efisiensi, keterawatan, hingga portabilitas. Penjaminan kualitas perangkat lunak (Software Quality Assurance) merupakan proses sistematis yang bertujuan untuk memastikan bahwa perangkat lunak yang dikembangkan memenuhi standar dan kebutuhan yang telah ditetapkan.

Menurut IEEE (Institute of Electrical and Electronics Engineers), kualitas perangkat lunak didefinisikan sebagai tingkat dimana suatu sistem, komponen, atau proses memenuhi kebutuhan yang ditetapkan dan memenuhi ekspektasi pengguna. Definisi ini menekankan bahwa kualitas bukan hanya tentang memenuhi spesifikasi teknis, tetapi juga tentang memenuhi kebutuhan dan ekspektasi pengguna akhir.

### 2.2 Standar ISO/IEC 9126

ISO/IEC 9126 adalah standar internasional yang mendefinisikan model kualitas perangkat lunak. Standar ini pertama kali dipublikasikan pada tahun 2001 dan telah menjadi rujukan utama dalam evaluasi kualitas perangkat lunak di berbagai belahan dunia. Standar ini menyediakan kerangka kerja komprehensif yang memungkinkan evaluator untuk menilai kualitas perangkat lunak secara sistematis dan terukur.

Standar ISO/IEC 9126 terdiri dari enam karakteristik utama yang masing-masing memiliki sub-karakteristik spesifik. Keenam karakteristik utama tersebut adalah Functionality (Fungsionalitas), Reliability (Keandalan), Usability (Kebergunaan), Efficiency (Efisiensi), Maintainability (Keterawatan), dan Portability (Portabilitas). Setiap karakteristik dan sub-karakteristik memiliki definisi dan metrik penilaian yang telah ditetapkan secara spesifik.

### 2.3 Enam Karakteristik ISO/IEC 9126

#### 2.3.1 Functionality (Fungsionalitas)

Karakteristik Functionality atau Fungsionalitas berkaitan dengan kemampuan perangkat lunak dalam menyediakan fungsi-fungsi yang memenuhi kebutuhan pengguna. Karakteristik ini mencakup aspek suitability (kesesuaian), accuracy (ketepatan), interoperability (interoperabilitas), security (keamanan), dan compliance (kepatuhan terhadap standar).

- **Suitability** merupakan kemampuan perangkat lunak dalam menyediakan fungsi yang sesuai dengan kebutuhan pengguna.
- **Accuracy** berkaitan dengan ketepatan hasil yang dihasilkan oleh perangkat lunak.
- **Interoperability** menunjukkan kemampuan perangkat lunak dalam berinteraksi dengan sistem lain.
- **Security** mencakup aspek perlindungan terhadap akses tidak sah dan perlindungan data.
- **Compliance** berkaitan dengan kepatuhan perangkat lunak terhadap standar dan regulasi yang berlaku.

#### 2.3.2 Reliability (Keandalan)

Karakteristik Reliability atau Keandalan berkaitan dengan kemampuan perangkat lunak dalam mempertahankan tingkat kinerja tertentu dalam kondisi yang ditetapkan. Karakteristik ini mencakup aspek maturity (kematangan), fault tolerance (toleransi kesalahan), dan recoverability (keterbaikan kembali).

- **Maturity** menunjukkan frekuensi kegagalan perangkat lunak akibat cacat yang terkandung di dalamnya.
- **Fault Tolerance** merupakan kemampuan perangkat lunak dalam tetap beroperasi dengan baik meskipun terjadi kesalahan.
- **Recoverability** berkaitan dengan kemampuan perangkat lunak dalam memulihkan data dan kinerja setelah terjadi kegagalan.

#### 2.3.3 Usability (Kebergunaan)

Karakteristik Usability atau Kebergunaan berkaitan dengan kemudahan perangkat lunak dalam dipahami, dipelajari, dioperasikan, dan menarik bagi pengguna. Karakteristik ini mencakup aspek understandability (mudah dipahami), learnability (mudah dipelajari), operability (mudah dioperasikan), dan attractiveness (daya tarik).

- **Understandability** menunjukkan kemudahan pengguna dalam memahami konsep dan alur kerja perangkat lunak.
- **Learnability** berkaitan dengan kemudahan pengguna baru dalam mempelajari penggunaan perangkat lunak.
- **Operability** mencakup kemudahan pengguna dalam mengoperasikan dan mengendalikan perangkat lunak.
- **Attractiveness** menunjukkan daya tarik antarmuka perangkat lunak bagi pengguna.

#### 2.3.4 Efficiency (Efisiensi)

Karakteristik Efficiency atau Efisiensi berkaitan dengan hubungan antara tingkat kinerja yang disediakan dan jumlah sumber daya yang digunakan. Karakteristik ini mencakup aspek time behavior (perilaku waktu) dan resource utilization (pemanfaatan sumber daya).

- **Time behavior** menunjukkan kesesuaian waktu respons dan throughput perangkat lunak dengan kebutuhan.
- **Resource utilization** berkaitan dengan efisiensi penggunaan CPU, memori, dan bandwidth oleh perangkat lunak.

#### 2.3.5 Maintainability (Keterawatan)

Karakteristik Maintainability atau Keterawatan berkaitan dengan kemudahan perangkat lunak dalam dianalisis, diubah, dan diuji. Karakteristik ini mencakup aspek analyzability (kemampuan analisis), changeability (kemampuan perubahan), stability (kestabilan), dan testability (kemampuan pengujian).

- **Analyzability** menunjukkan kemudahan dalam menganalisis perangkat lunak untuk keperluan diagnosis kesalahan.
- **Changeability** berkaitan dengan kemudahan dalam memodifikasi dan mengadaptasi perangkat lunak.
- **Stability** mencakup risiko efek samping yang mungkin terjadi akibat perubahan.
- **Testability** menunjukkan kemudahan dalam memverifikasi perangkat lunak setelah dilakukan perubahan.

#### 2.3.6 Portability (Portabilitas)

Karakteristik Portability atau Portabilitas berkaitan dengan kemampuan perangkat lunak dalam ditransfer dari satu lingkungan ke lingkungan lain. Karakteristik ini mencakup aspek adaptability (kemampuan adaptasi), installability (kemampuan instalasi), co-existence (koeksistensi), dan replaceability (kemampuan penggantian).

- **Adaptability** menunjukkan kemudahan dalam mengadaptasi perangkat lunak ke lingkungan yang berbeda.
- **Installability** berkaitan dengan kemudahan instalasi perangkat lunak di lingkungan target.
- **Co-existence** mencakup kemampuan perangkat lunak dalam berdampingan dengan perangkat lunak lain.
- **Replaceability** menunjukkan kemudahan dalam menggantikan perangkat lunak yang sejenis.

### 2.4 Skala Penilaian ISO/IEC 9126

Penilaian setiap karakteristik dan sub-karakteristik dalam ISO/IEC 9126 menggunakan skala 1 sampai 5 dengan interpretasi sebagai berikut:

| Skor | Label | Deskripsi |
|------|-------|----------|
| 5 | Sangat Baik | Perangkat lunak memenuhi atau melampaui ekspektasi kualitas; praktik terbaik sudah terlihat jelas |
| 4 | Baik | Perangkat lunak baik secara keseluruhan; terdapat ruang perbaikan minor yang tidak mengganggu penggunaan |
| 3 | Cukup | Perangkat lunak cukup dapat diterima; terdapat celah yang perlu ditindaklanjuti |
| 2 | Kurang | Perangkat lunak berada di bawah standar; terdapat risiko kualitas nyata |
| 1 | Kritis | Perangkat lunak membutuhkan perhatian segera sebelum dapat dirilis atau digunakan secara luas |

### 2.5 Kecerdasan Buatan dalam Quality Assurance

Penerapan kecerdasan buatan dalam bidang quality assurance perangkat lunak telah menunjukkan peningkatan signifikan dalam efisiensi dan efektivitas proses evaluasi. AI dapat membantu dalam menganalisis kode sumber, mengidentifikasi pola bug, memprediksi area yang rentan terhadap kesalahan, dan memberikan rekomendasi perbaikan.

Dalam konteks Squaly, teknologi kecerdasan buatan diintegrasikan untuk membantu evaluator dalam memberikan penilaian awal yang komprehensif. AI menganalisis informasi yang diberikan pengguna (seperti nama produk, URL, dan deskripsi) kemudian memberikan penilaian untuk setiap karakteristik dan sub-karakteristik ISO/IEC 9126 berdasarkan pola dan praktik terbaik yang diketahui.

### 2.6 Teknologi Web Modern

Perkembangan teknologi web modern telah memungkinkan terciptanya aplikasi web yang powerful dan responsif. Framework Next.js yang digunakan dalam pengembangan Squaly menyediakan berbagai fitur canggih seperti server-side rendering, static site generation, dan automatic code splitting yang dapat meningkatkan performa aplikasi secara signifikan.

TypeScript sebagai superset dari JavaScript memberikan keuntungan dalam hal type safety dan better developer experience. Dengan TypeScript, potensi kesalahan dapat dideteksi lebih awal pada fase pengembangan, sehingga menghasilkan kode yang lebih robust dan mudah dipelihara.

---

## BAB III

## ANALISIS KEBUTUHAN SISTEM

### 3.1 Deskripsi Sistem

Squaly adalah aplikasi web berbasisISO/IEC 9126 yang dirancang untuk membantu evaluator dalam menilai kualitas perangkat lunak. Aplikasi ini menyediakan dua mode penilaian, yaitu mode kecerdasan buatan (AI-Powered) untuk evaluasi otomatis dan mode manual untuk evaluasi langsung oleh ahli. Hasil penilaian dapat dilihat secara visual dalam bentuk grafik radar dan progress bar, serta dapat diekspor dalam format dokumen PDF yang profesional.

Sistem ini menggunakan pendekatan client-side development, dimana seluruh data disimpan secara lokal menggunakan browser localStorage. Hal ini menghilangkan kebutuhan akan backend server dan memungkinkan pengguna untuk langsung menggunakan aplikasi tanpa proses registrasi atau login yang kompleks.

### 3.2 Kebutuhan Fungsional

Kebutuhan fungsional sistem Squaly adalah sebagai berikut:

**Kebutuhan Fungsional Utama:**

1. **FR-001: Fitur Pembuatan Review Baru**
   Pengguna dapat membuat review baru dengan mengisi informasi target yang akan dinilai, meliputi nama produk, URL (opsional), tipe target (website atau aplikasi), dan deskripsi konteks (opsional).

2. **FR-002: Fitur AI-Powered Assessment**
   Pengguna dapat memilih mode AI-Powered untuk mendapatkan evaluasi otomatis. Sistem akan menghubungi API kecerdasan buatan, memproses hasil, dan menampilkan penilaian komprehensif termasuk skor karakteristik, sub-karakteristik, ringkasan, kekuatan, kelemahan, dan rekomendasi.

3. **FR-003: Fitur Manual Assessment**
   Pengguna dapat memilih mode manual untuk memberikan penilaian langsung. Pengguna dapat mengisi skor untuk setiap sub-karakteristik, dan sistem akan menghitung skor karakteristik utama secara otomatis berdasarkan rata-rata sub-karakteristik.

4. **FR-004: Fitur Visualisasi Hasil**
   Sistem menampilkan hasil penilaian dalam bentuk visual yang informatif, meliputi grafik radar untuk keenam karakteristik utama, progress bar untuk setiap karakteristik, ring skor keseluruhan, dan kartu insight untuk kekuatan, kelemahan, dan rekomendasi.

5. **FR-005: Fitur Export PDF**
   Pengguna dapat mengekspor hasil penilaian dalam format dokumen PDF yang profesional. Dokumen PDF mencakup seluruh informasi penilaian termasuk skor, penjelasan detail, dan rekomendasi.

6. **FR-006: Fitur Dashboard**
   Pengguna dapat melihat daftar seluruh review yang telah dibuat, termasuk informasi judul, tanggal pembuatan, dan skor keseluruhan. Pengguna dapat mengakses detail review atau menghapus review yang tidak diperlukan.

**Kebutuhan Fungsional Pendukung:**

7. **FR-007: Navigasi antar Halaman**
   Sistem menyediakan navigasi yang jelas antar halaman, termasuk landing page, halaman dashboard, halaman pembuatan review baru, dan halaman detail review.

8. **FR-008: Notifikasi Feedback**
   Sistem memberikan notifikasi toast untuk setiap aksi pengguna, seperti sukses menyimpan review, gagal mengekspor PDF, atau informasi loading saat proses AI berlangsung.

### 3.3 Kebutuhan Non-Fungsional

**Kebutuhan Non-Fungsional Utama:**

1. **NFR-001: Responsivitas Antarmuka**
   Sistem harus dapat diakses dan digunakan dengan baik pada berbagai ukuran layar, mulai dari desktop hingga perangkat mobile. Layout harus menyesuaikan secara otomatis dengan ukuran layar perangkat.

2. **NFR-002: Performa AI Assessment**
   Waktu respons untuk proses AI assessment tidak boleh melebihi 60 detik dalam kondisi jaringan normal. Sistem harus menampilkan indikator loading yang jelas selama proses berlangsung.

3. **NFR-003: Kualitas Output PDF**
   Dokumen PDF yang dihasilkan harus memiliki kualitas profesional dengan layout yang rapi, formatting yang konsisten, dan informasi yang lengkap serta mudah dibaca.

4. **NFR-004: Keamanan Data**
   Seluruh data pengguna disimpan secara lokal di browser dan tidak dikirimkan ke server manapun (selain data yang diperlukan untuk AI assessment). Pengguna memiliki kontrol penuh terhadap data mereka.

5. **NFR-005: Kemudahan Penggunaan**
   Antarmuka pengguna harus intuitif dan mudah dipahami oleh pengguna dengan berbagai tingkat kemampuan teknologi. Tidak diperlukan pelatihan khusus untuk menggunakan sistem.

### 3.4 User Stories

Berikut adalah user stories yang mendeskripsikan kebutuhan pengguna sistem:

| ID | Sebagai | Saya ingin | Agar |
|----|---------|-----------|------|
| US-001 | Pengguna baru | Dapat melihat informasi tentang Squaly dan cara kerjanya | Saya dapat memutuskan apakah tools ini sesuai dengan kebutuhan saya |
| US-002 | Developer | Dapat membuat penilaian cepat untuk project saya | Saya dapat mengetahui kualitas project sebelum dirilis |
| US-003 | QA Engineer | Dapat membuat laporan dokumentasi penilaian | Saya dapat menyertakan laporan dalam deliverable proyek |
| US-004 | Project Manager | Dapat melihat ringkasan kualitas software secara visual | Saya dapat membuat keputusan berdasarkan data yang jelas |
| US-005 | Pengguna | Dapat menyimpan dan mengakses review sebelumnya | Saya dapat membandingkan kualitas dari waktu ke waktu |
| US-006 | Konsultan IT | Dapat menghasilkan laporan profesional untuk klien | Saya dapat memberikan nilai tambah dalam jasa konsultasi |

### 3.5 Analisis Actor

Sistem Squaly memiliki satu actor utama, yaitu pengguna (user), yang dapat dikategorikan lebih lanjut sebagai berikut:

1. **User Umum**: Pengguna yang baru pertama kali mengakses aplikasi dan ingin membuat penilaian pertama mereka.
2. **Developer**: Pengguna yang menggunakan aplikasi untuk menilai project development mereka sendiri.
3. **QA Engineer**: Pengguna profesional yang menggunakan aplikasi untuk keperluan dokumentasi quality assurance.
4. **Stakeholder**: Pengguna yang tertarik melihat hasil penilaian tanpa necessarily membuat penilaian sendiri.

---

## BAB IV

## DESAIN SISTEM

### 4.1 Arsitektur Sistem

Sistem Squaly dibangun menggunakan arsitektur client-side dengan pendekatan Single Page Application (SPA). Arsitektur ini dipilih karena mempertimbangkan kebutuhan akan kesederhanaan deployment, performa yang tinggi, dan tidak diperlukannya backend server untuk penyimpanan data utama.

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT BROWSER                        │
│  ┌───────────────────────────────────────────────────┐  │
│  │              FRONTEND (Next.js App)                │  │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────────────┐  │  │
│  │  │ Landing │  │Dashboard│  │ Review Detail   │  │  │
│  │  │  Page   │  │  Page   │  │     Page        │  │  │
│  │  └─────────┘  └─────────┘  └─────────────────┘  │  │
│  │                                                    │  │
│  │  ┌─────────────────────────────────────────────┐  │  │
│  │  │           UI Components Library             │  │  │
│  │  │  (Buttons, Cards, Forms, Charts, etc.)      │  │  │
│  │  └─────────────────────────────────────────────┘  │  │
│  │                                                    │  │
│  │  ┌─────────────────────────────────────────────┐  │  │
│  │  │           Business Logic Layer              │  │  │
│  │  │  (ISO 9126, Insights, Score Calculation)     │  │  │
│  │  └─────────────────────────────────────────────┘  │  │
│  │                                                    │  │
│  │  ┌─────────────────────────────────────────────┐  │  │
│  │  │           Data Layer (localStorage)         │  │  │
│  │  │  (Reviews, Settings, Preferences)          │  │  │
│  │  └─────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────┘  │
│                          │                               │
└──────────────────────────┼───────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                    EXTERNAL APIs                        │
│  ┌─────────────────────────────────────────────────┐   │
│  │              DeepSeek AI API                     │   │
│  │  (AI-Powered Assessment Processing)            │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### 4.2 Arsitektur Teknolog

Berikut adalah teknologi yang digunakan dalam pengembangan sistem Squaly:

| Layer | Teknologi | Justifikasi |
|-------|------------|-------------|
| Framework | Next.js 16+ | React framework modern dengan App Router |
| Bahasa | TypeScript | Type safety dan peningkatan produktivitas developer |
| Styling | Tailwind CSS | Utility-first approach untuk responsivitas |
| Komponen UI | shadcn/ui | Komponen yang accessible dan customizable |
| Visualisasi Data | Recharts | Library charting yang native React |
| PDF Generation | jsPDF + jspdf-autotable | Generasi PDF di sisi client |
| Date Handling | date-fns | Library date yang ringan |
| AI Integration | OpenAI SDK | Kompatibel dengan DeepSeek API |
| State Management | React Hooks + localStorage | Sederhana tanpa dependensi eksternal |
| Notifications | Sonner | Library toast yang ringan dan modern |

### 4.3 Struktur Direktori Proyek

```
src/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   └── reviews/
│   │       └── ai/
│   │           └── route.ts      # Endpoint AI Assessment
│   ├── dashboard/
│   │   └── page.tsx             # Halaman Dashboard
│   ├── reviews/
│   │   ├── [id]/
│   │   │   └── page.tsx         # Halaman Detail Review
│   │   └── new/
│   │       └── page.tsx         # Halaman Review Baru
│   ├── layout.tsx               # Root Layout
│   └── page.tsx                 # Landing Page
├── components/                  # Komponen React
│   ├── dashboard/               # Komponen Dashboard
│   ├── landing/                 # Komponen Landing Page
│   ├── layout/                  # Komponen Layout
│   ├── reviews/                 # Komponen Review
│   └── ui/                      # Komponen UI Dasar
└── lib/                          # Library dan Utilities
    ├── deepseek.ts              # Integrasi AI
    ├── export-pdf.ts            # Generator PDF
    ├── iso9126.ts               # Definisi ISO 9126
    ├── local-store.ts           # Helper localStorage
    ├── review-insights.ts       # Generator Insight
    ├── reviews.ts               # CRUD Review
    ├── types.ts                 # TypeScript Types
    └── utils.ts                 # Utility Functions
```

### 4.4 Desain Database (localStorage)

Sistem menggunakan localStorage browser sebagai media penyimpanan data. Struktur data disimpan dengan format JSON sebagai berikut:

**Key: squaly_reviews**

```json
[
  {
    "id": "uuid-v4-string",
    "title": "Nama Produk yang Dinilai",
    "target_url": "https://example.com",
    "target_type": "website",
    "description": "Deskripsi konteks produk",
    "mode": "ai",
    "scores": {
      "functionality": {
        "score": 4,
        "notes": "Alasan penilaian...",
        "evidence": "Bukti observasi...",
        "impact": "Dampak terhadap pengguna...",
        "subScores": {
          "suitability": 4,
          "accuracy": 4,
          "interoperability": 3,
          "security": 4,
          "compliance": 4
        },
        "subNotes": {
          "suitability": "Catatan sub...",
          "accuracy": "Catatan sub...",
          ...
        }
      },
      ...
    },
    "overall_score": 78,
    "summary": "Ringkasan penilaian...",
    "strengths": ["Kekuatan 1", "Kekuatan 2"],
    "weaknesses": ["Kelemahan 1", "Kelemahan 2"],
    "recommendations": ["Rekomendasi 1", "Rekomendasi 2"],
    "created_at": "2026-07-17T10:30:00Z",
    "updated_at": "2026-07-17T10:30:00Z"
  }
]
```

### 4.5 Desain Antarmuka

#### 4.5.1 Prinsip Desain

Antarmuka Squaly dirancang berdasarkan prinsip-prinsip berikut:

1. **Konsistensi**: Seluruh halaman dan komponen menggunakan desain yang konsisten dalam hal warna, tipografi, dan spacing.

2. **Kesederhanaan**: Antarmuka dibuat seminimal mungkin tanpa mengorbankan fungsionalitas untuk memastikan kemudahan penggunaan.

3. **Feedback**: Setiap aksi pengguna mendapatkan respons visual yang jelas, baik dalam bentuk perubahan UI maupun notifikasi.

4. **Keterbacaan**: Informasi ditampilkan dengan hierarki visual yang jelas sehingga pengguna dapat dengan mudah memindai dan memahami konten.

5. **Aksesibilitas**: Antarmuka mendukung navigasi keyboard dan memiliki kontras warna yang memadai untuk pengguna dengan gangguan penglihatan.

#### 4.5.2 Wireframe Halaman Utama

**Landing Page**

- Hero Section: Judul aplikasi, tagline, tombol CTA "Mulai Assessment"
- Feature Highlights: Penjelasan singkat 3 fitur utama
- How It Works: Alur penggunaan aplikasi (3 langkah)
- FAQ Section: Pertanyaan yang sering diajukan
- Footer: Link navigasi, copyright

**Dashboard**

- Header: Logo, navigasi
- Statistik Ringkas: Total review, rata-rata skor
- Daftar Review: Kartu review dengan judul, tanggal, skor
- Empty State: Pesan jika belum ada review

**Halaman Review Baru**

- Form Target: Input nama, URL, tipe, deskripsi
- Tab Mode: Pilihan AI-Powered atau Manual
- Form Penilaian: Dinamis berdasarkan mode yang dipilih
- Tombol Submit: Aksi utama

**Halaman Detail Review**

- Header: Judul, badge info, skor keseluruhan
- Ringkasan Eksekutif: Deskripsi singkat hasil penilaian
- Profil Kualitas: Grafik radar 6 karakteristik
- Breakdown Skor: Detail per karakteristik
- Insight Cards: Kekuatan, kelemahan, rekomendasi
- Analisis Detail: Penjelasan per karakteristik
- CTA Export: Tombol download PDF

#### 4.5.3 Spesifikasi Warna

| Nama | Hex Code | Penggunaan |
|------|----------|-----------|
| Brand Rose | #DC5078 | Aksi utama, aksen, header |
| Brand Pink | #E8A0B8 | Highlight, border accent |
| Brand Dark | #5A283C | Heading text, emphasis |
| Emerald | #10B981 | Indikator positif, sukses |
| Sky Blue | #0EA5E9 | Link, info |
| Amber | #F59E0B | Warning, prioritas sedang |
| Orange | #F97316 | Alert, skor rendah |
| Red | #EF4444 | Error, skor kritis |
| Slate 900 | #0F172A | Text utama |
| Slate 500 | #64748B | Text sekunder |
| Rose 50 | #FFF1F3 | Background aksen |

#### 4.5.4 Tipografi

| Elemen | Ukuran | Berat | Penggunaan |
|--------|--------|-------|-----------|
| H1 | 40px (2.5rem) | 800 (Extrabold) | Judul halaman |
| H2 | 30px (1.875rem) | 800 (Extrabold) | Judul bagian |
| H3 | 20px (1.25rem) | 700 (Bold) | Judul kartu |
| Body | 16px (1rem) | 400 (Normal) | Teks umum |
| Small | 14px (0.875rem) | 400 (Normal) | Deskripsi |
| XSmall | 12px (0.75rem) | 500 (Medium) | Label, badge |

### 4.6 Desain API

#### Endpoint: POST /api/reviews/ai

Endpoint ini digunakan untuk memproses AI-powered assessment.

**Request Body:**

```json
{
  "title": "Nama Produk",
  "target_url": "https://example.com",
  "target_type": "website",
  "description": "Deskripsi produk yang dinilai"
}
```

**Response Success (200):**

```json
{
  "result": {
    "scores": { ... },
    "summary": "Ringkasan hasil penilaian...",
    "strengths": ["Kekuatan 1", "Kekuatan 2"],
    "weaknesses": ["Kelemahan 1", "Kelemahan 2"],
    "recommendations": ["Rekomendasi 1", "Rekomendasi 2"]
  }
}
```

**Response Error (400/500):**

```json
{
  "error": "Pesan error"
}
```

### 4.7 Desain PDF Report

Dokumen PDF yang dihasilkan memiliki struktur sebagai berikut:

**Halaman 1 - Cover & Summary:**

- Header dengan branding Squaly dan skor keseluruhan
- Judul review dan informasi meta
- Kartu ringkasan skor (overall score, average characteristic)
- Visualisasi quality meter untuk keenam karakteristik
- Ringkasan eksekutif
- Daftar kekuatan, kelemahan, dan rekomendasi

**Halaman 2+ - Detail Analysis:**

- Penjelasan detail per karakteristik
- Kartu karakteristik dengan skor dan visualisasi
- Tabel sub-karakteristik dengan skor dan evaluasi
- Footer dengan informasi halaman dan timestamp

---

## BAB V

## IMPLEMENTASI

### 5.1 Lingkungan Pengembangan

**Spesifikasi Lingkungan:**

- Node.js versi 18 atau lebih tinggi
- npm atau yarn sebagai package manager
- Browser modern (Chrome, Firefox, Safari, Edge)
- Editor kode (VS Code direkomendasikan)
- API key DeepSeek (untuk fitur AI)

### 5.2 Proses Instalasi

1. Clone repository atau extract source code
2. Jalankan perintah `npm install` untuk install dependencies
3. Buat file `.env.local` dengan konfigurasi berikut:
   ```
   DEEPSEEK_API_KEY=your-api-key-here
   ```
4. Jalankan perintah `npm run dev` untuk development mode
5. Buka browser dan akses `http://localhost:3000`

### 5.3 Fitur-fitur Utama

#### 5.3.1 Landing Page

Landing page berfungsi sebagai gerbang utama aplikasi yang memberikan informasi tentang Squaly dan memungkinkan pengguna untuk langsung memulai penilaian. Halaman ini terdiri dari:

- Hero section dengan judul, tagline, dan tombol CTA
- Section fitur utama yang menjelaskan kemampuan aplikasi
- Alur penggunaan (workflow) dalam 3 langkah sederhana
- FAQ accordion untuk menjawab pertanyaan umum
- Footer dengan informasi tambahan

#### 5.3.2 AI-Powered Assessment

Fitur AI-Powered Assessment memungkinkan pengguna untuk mendapatkan evaluasi otomatis. Prosesnya adalah sebagai follows:

1. Pengguna mengisi form dengan informasi produk (nama, URL, tipe, deskripsi)
2. Pengguna memilih mode "AI-Powered"
3. Sistem mengirim request ke API DeepSeek dengan prompt yang sudah diformulasi
4. AI memproses informasi dan mengembalikan penilaian untuk seluruh karakteristik ISO 9126
5. Sistem menyimpan hasil dan menampilkan halaman detail review

#### 5.3.3 Manual Assessment

Mode manual memberikan kontrol penuh kepada pengguna dalam memberikan penilaian:

1. Pengguna mengisi form informasi produk
2. Pengguna memilih mode "Manual"
3. Pengguna memberikan skor untuk setiap sub-karakteristik (1-5)
4. Sistem menghitung rata-rata dan menentukan skor karakteristik utama
5. Pengguna dapat menambahkan catatan untuk setiap karakteristik
6. Sistem menyimpan dan menampilkan hasil

#### 5.3.4 Visualisasi Hasil

Hasil penilaian divisualisasikan dalam beberapa format:

- **Grafik Radar**: Menampilkan keenam karakteristik dalam bentuk polygon
- **Progress Bar**: Menampilkan skor per karakteristik secara individual
- **Score Ring**: Menampilkan skor keseluruhan dalam bentuk lingkaran progress
- **Insight Cards**: Menampilkan kekuatan, kelemahan, dan rekomendasi dalam kartu terpisah

#### 5.3.5 Export PDF

Fitur export PDF memungkinkan pengguna untuk mengunduh hasil penilaian dalam format dokumen:

- Header profesional dengan branding Squaly
- Ringkasan skor dengan visualisasi
- Detail analisis per karakteristik
- Tabel sub-karakteristik
- Footer dengan informasi halaman

---

## BAB VI

## KESIMPULAN DAN SARAN

### 6.1 Kesimpulan

Berdasarkan perancangan dan pengembangan sistem yang telah dilakukan, dapat ditarik beberapa kesimpulan sebagai berikut:

1. Sistem Squaly berhasil dirancang dan diimplementasikan sebagai tools penilaian kualitas perangkat lunak berbasis standar ISO/IEC 9126 yang komprehensif.

2. Dengan adanya dua mode penilaian (AI-Powered dan Manual), sistem memberikan fleksibilitas bagi pengguna untuk memilih metode evaluasi yang paling sesuai dengan kebutuhan mereka.

3. Integrasi kecerdasan buatan dalam proses evaluasi memungkinkan pengguna untuk mendapatkan hasil penilaian yang komprehensif dalam waktu yang relatif singkat (30-60 detik).

4. Fitur export PDF yang profesional memungkinkan pengguna untuk mendokumentasikan hasil penilaian dengan mudah untuk keperluan audit, pelaporan, atau komunikasi dengan stakeholder.

5. Perancangan sistem yang menggunakan arsitektur client-side dan penyimpanan lokal (localStorage) membuat aplikasi mudah di-deploy dan tidak memerlukan infrastruktur server yang kompleks.

### 6.2 Saran

Berdasarkan pengalaman dalam perancangan dan pengembangan sistem, berikut adalah saran untuk pengembangan lebih lanjut:

1. **Penambahan Fitur Cloud Storage**: Implementasi penyimpanan data berbasis cloud akan memungkinkan pengguna untuk mengakses review mereka dari berbagai perangkat.

2. **Penambahan Fitur Perbandingan**: Kemampuan untuk membandingkan beberapa review secara side-by-side akan memberikan insight yang lebih mendalam mengenai perubahan kualitas dari waktu ke waktu.

3. **Integrasi dengan CI/CD Pipeline**: Plugin atau integrasi dengan tools CI/CD seperti GitHub Actions atau Jenkins akan memungkinkan automated quality assessment sebagai bagian dari proses development.

4. **Peningkatan AI Model**: Evaluasi dan penggantian model AI yang digunakan dengan model yang lebih akurat dapat meningkatkan kualitas hasil penilaian.

5. **Penambahan Multi-Bahasa**: Dukungan untuk bahasa Indonesia dan Inggris secara bersamaan akan memperluas jangkauan pengguna aplikasi.

---

## DAFTAR PUSTAKA

1. ISO. (2001). ISO/IEC 9126-1:2001 - Software Engineering - Product Quality - Part 1: Quality Model. International Organization for Standardization.

2. ISO. (2003). ISO/IEC 9126-2:2003 - Software Engineering - Product Quality - Part 2: External Metrics. International Organization for Standardization.

3. ISO. (2003). ISO/IEC 9126-3:2003 - Software Engineering - Product Quality - Part 3: Internal Metrics. International Organization for Standardization.

4. Pressman, R. S., & Maxim, B. R. (2020). Software Engineering: A Practitioner's Approach (9th ed.). McGraw-Hill Education.

5. Sommerville, I. (2016). Software Engineering (10th ed.). Pearson Education Limited.

6. Next.js Documentation. (2026). Diakses dari https://nextjs.org/docs

7. React Documentation. (2026). Diakses dari https://react.dev

8. Tailwind CSS Documentation. (2026). Diakses dari https://tailwindcss.com/docs

9. DeepSeek API Documentation. (2026). Diakses dari https://platform.deepseek.com

---

## LAMPIRAN

### Lampiran A: Tabel Sub-Karakteristik ISO/IEC 9126

| No | Karakteristik | Sub-Karakteristik | Kode |
|----|---------------|-------------------|------|
| 1 | Functionality | Suitability | F1 |
| 2 | Functionality | Accuracy | F2 |
| 3 | Functionality | Interoperability | F3 |
| 4 | Functionality | Security | F4 |
| 5 | Functionality | Compliance | F5 |
| 6 | Reliability | Maturity | R1 |
| 7 | Reliability | Fault Tolerance | R2 |
| 8 | Reliability | Recoverability | R3 |
| 9 | Usability | Understandability | U1 |
| 10 | Usability | Learnability | U2 |
| 11 | Usability | Operability | U3 |
| 12 | Usability | Attractiveness | U4 |
| 13 | Efficiency | Time Behavior | E1 |
| 14 | Efficiency | Resource Utilization | E2 |
| 15 | Maintainability | Analyzability | M1 |
| 16 | Maintainability | Changeability | M2 |
| 17 | Maintainability | Stability | M3 |
| 18 | Maintainability | Testability | M4 |
| 19 | Portability | Adaptability | P1 |
| 20 | Portability | Installability | P2 |
| 21 | Portability | Co-existence | P3 |
| 22 | Portability | Replaceability | P4 |

### Lampiran B: Use Case Diagram

(Use case diagram dapat disisipkan di bagian ini)

### Lampiran C: Entity Relationship Diagram

(Entity Relationship Diagram dapat disisipkan di bagian ini)

### Lampiran D: Screenshot Tampilan Aplikasi

(Screenshot dapat disisipkan di bagian ini)

---

**Dokumen ini disusun untuk keperluan akademis dan merupakan bagian dari tugas akhir mata kuliah Analisis dan Perancangan Sistem.**
