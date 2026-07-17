# LAMPIRAN DOKUMEN PERANCANGAN SISTEM

## SQUALY: TOOL PENILAIAN KUALITAS PERANGKAT LUNAK BERBASIS ISO/IEC 9126

---

## LAMPIRAN A: USE CASE DIAGRAM

### A.1 Use Case Diagram Utama

```
+------------------------------------------------------------------+
|                         SISTEM SQUALY                             |
|  +------------------------+                                        |
|  | UC-001: Melihat        |                                        |
|  |       Landing Page     |                                        |
|  +------------------------+                                        |
|                    +-----------------+                            |
|                    |   +---------+   |   +---------+              |
|                    |   | UC-002  |   |   | UC-003  |              |
|                    |   | Membuat  |   |   | Melihat |              |
|                    |   | Review  |   |   |Dashboard|              |
|                    |   | Baru    |   |   |         |              |
|                    |   +----+----+   |   +----+----+              |
+--------------------+--------+---------+--------+-------------------+
         |                      |                |
    +----+----+                 |                             +----+----+
    |  USER   |                 |                             |  USER   |
    +---------+                 |                             +---------+
                                 |
              +------------------+------------------+
              |                                     |
        +-----+-----+                         +-------+-----+
        | UC-002A   |                         |   UC-002B    |
        | Mode AI   |                         |    Mode      |
        +-----+-----+                         |   Manual     |
              |                                   +-------+-----+
        +-----+-----+                         +-------+-----+
        | UC-002A.1 |                         | UC-002B.1    |
        | Menginput  |                         | Menginput     |
        |   Data     |                         |    Skor      |
        +-----+-----+                         +-------+-----+
              |                                   +-------+-----+
        +-----+-----+                         | UC-002B.2    |
        | UC-002A.2 |                         |  Kalkulasi   |
        |  Proses   |                         |    Skor      |
        |    AI     |                         +-------+-----+
        +-----+-----+                                   |
              |                                   +-------+-----+
        +-----+-----+                         | UC-002B.3    |
        | UC-002A.3 |                         |   Simpan     |
        |  Simpan   |                         |   Result     |
        |  Result   |                         +---------------+
        +-----------+
```

### A.2 Daftar Use Case

| ID Use Case | Nama Use Case | Aktor | Deskripsi |
|-------------|---------------|-------|-----------|
| UC-001 | Melihat Landing Page | User | User melihat halaman utama aplikasi |
| UC-002 | Membuat Review Baru | User | User membuat review penilaian baru |
| UC-002A | AI-Powered Assessment | User, AI | User menggunakan fitur AI untuk assessment |
| UC-002A.1 | Menginput Data Target | User | User mengisi informasi produk yang dinilai |
| UC-002A.2 | Memproses AI | AI Engine | AI memproses dan memberikan hasil penilaian |
| UC-002A.3 | Menyimpan Hasil | System | Sistem menyimpan hasil assessment |
| UC-002B | Manual Assessment | User | User memberikan penilaian secara manual |
| UC-002B.1 | Menginput Skor | User | User memberikan skor per sub-karakteristik |
| UC-002B.2 | Kalkulasi Skor | System | Sistem menghitung skor karakteristik |
| UC-002B.3 | Menyimpan Hasil | System | Sistem menyimpan hasil manual |
| UC-003 | Melihat Dashboard | User | User melihat daftar review yang telah dibuat |
| UC-004 | Melihat Detail Review | User | User melihat detail hasil review |
| UC-005 | Export PDF | User | User mengekspor hasil review ke PDF |
| UC-006 | Hapus Review | User | User menghapus review yang tidak diperlukan |
| UC-007 | Navigasi | User | User berpindah antar halaman |

### A.3 Skenario Use Case

#### UC-002A: AI-Powered Assessment

**Primary Actor:** User

**Pre-condition:** User berada di halaman Landing Page

**Main Flow:**
1. User mengklik tombol "Mulai Assessment"
2. Sistem menampilkan halaman pembuatan review baru
3. User mengisi form informasi target (nama, URL, tipe, deskripsi)
4. User memilih tab "AI-Powered"
5. User mengklik tombol "Jalankan AI"
6. Sistem menampilkan loading state
7. Sistem mengirim request ke API AI
8. AI memproses dan mengembalikan hasil
9. Sistem menyimpan hasil ke localStorage
10. Sistem mengarahkan User ke halaman detail review
11. Use case berakhir

**Post-condition:** Review baru tersimpan dan User melihat detail hasil

**Alternative Flow:**
- Jika koneksi gagal: Sistem menampilkan pesan error dan retry button
- Jika AI timeout: Sistem menampilkan pesan error dan option untuk retry

---

## LAMPIRAN B: ACTIVITY DIAGRAM

### B.1 Activity Diagram: Membuat Review Baru

```
+------------------+
|    Mulai         |
+--------+---------+
         |
         v
+------------------+
| Isi Form Target  |
| (Nama, URL,      |
|  Tipe, Deskripsi)|
+--------+---------+
         |
         v
+------------------+
| Pilih Mode?      |
+--------+---------+
    +----+----+
    |         |
    v         v
+-------+ +--------+
|  AI   | | Manual |
+-------+ +--------+
    |         |
    v         v
+--------+ +-------------------+
| Proses| | Input Skor per     |
|   AI  | | Sub-Karakteristik  |
+--------+ +-------------------+
    |         |
    v         v
+--------+ +-------------------+
|Simpan | |Sistem Kalkulasi   |
|Hasil  | |Skor Karakteristik |
+--------+ +-------------------+
    |         |
    +----+----+
         |
         v
+------------------+
| Redirect ke      |
| Halaman Detail   |
+--------+---------+
         |
         v
+------------------+
| Tampilkan Hasil  |
| Review           |
+--------+---------+
         |
         v
+------------------+
|    Selesai       |
+------------------+
```

### B.2 Activity Diagram: Export PDF

```
+------------------+
|    Mulai         |
+--------+---------+
         |
         v
+------------------+
| User di halaman  |
| Detail Review    |
+--------+---------+
         |
         v
+------------------+
| Klik tombol      |
| "Export PDF"     |
+--------+---------+
         |
         v
+------------------+
| Generate PDF     |
| dengan data      |
| review           |
+--------+---------+
         |
         v
+------------------+
| Download PDF     |
| ke browser      |
+--------+---------+
         |
         v
+------------------+
| Tampilkan        |
| notifikasi sukses |
+--------+---------+
         |
         v
+------------------+
|    Selesai       |
+------------------+
```

---

## LAMPIRAN C: SEQUENCE DIAGRAM

### C.1 Sequence Diagram: AI-Powered Assessment

```
+--------+    +------------+    +--------+    +--------+    +---------+
|  User  |    |   System   |    | Frontend|   |   API   |   | DeepSeek|
|        |    |            |    |         |    |  Route  |   |   AI   |
+--------+    +------------+    +---------+    +--------+    +---------+
    |              |                |             |              |
    |-- Submit --->|                |             |              |
    |   Form      |                |             |              |
    |              |-- POST ----->|             |              |
    |              |  /api/ai     |             |              |
    |              |               |---- Request --->|          |
    |              |               |    (JSON)    |              |
    |              |               |             |--- Request -->|
    |              |               |               |    (JSON)    |
    |              |               |               |              |
    |              |               |<--- Response --|              |
    |              |               |    (JSON)    |              |
    |              |<-- Result ----|             |              |
    |              |               |              |              |
    |              |-- Redirect --->| to detail     |              |
    |<-- Halaman --|              |              |              |
    |  Detail      |               |              |              |
```

### C.2 Sequence Diagram: Local Storage Operations

```
+--------+    +------------+    +---------------+
|  User  |    |   React    |    | localStorage  |
|        |    |  Component |    |   Browser    |
+--------+    +------------+    +---------------+
    |              |                |
    |-- Action --->|                |
    |              |-- save ------> |
    |              |  review data   |
    |              |<-- Success -- |
    |              |                |
    |<-- Update -- |                |
    |  UI          |                |
    |              |-- View ---->|                |
    |  Dashboard   |                |
    |              |-- read ------> |
    |              |  squaly_reviews|
    |              |<-- Array ---- |
    |              |  of reviews   |
    |<-- List -----|                |
    |  Reviews     |                |
    |-- Delete --->|                |
    |  Review ID   |                |
    |              |-- delete ----> |
    |              |  by ID        |
    |<-- Success --|                |
```

---

## LAMPIRAN D: ENTITY RELATIONSHIP DIAGRAM (ERD)

### D.1 ERD Sistem Squaly

```
+---------------------------+        +---------------------------+
|         REVIEW            |        |   CHARACTERISTIC_SCORE    |
+---------------------------+        +---------------------------+
| PK | id (UUID)            |----+  | PK | id                   |
|    | title (VARCHAR)      |    |  | FK | review_id (UUID)     |
|    | target_url (VARCHAR)|    |  | FK | characteristic_id     |
|    | target_type (ENUM)  |    |  |    | score (INT 1-5)       |
|    | description (TEXT)  |    |  |    | notes (TEXT)          |
|    | mode (ENUM)         |    |  |    | evidence (TEXT)       |
|    | overall_score (INT) |    |  |    | impact (TEXT)         |
|    | summary (TEXT)      |    |  +---------------------------+
|    | created_at (TIMESTAMP)|   |              |
|    | updated_at (TIMESTAMP)|   |              |
+---------------------------+    |              |
          |                      |              |
          |  1                 N +              |
          |                                    |
          v                                    v
+---------------------------+        +---------------------------+
|      STRENGTH             |        |  SUB_CHARACTERISTIC_SCORE |
+---------------------------+        +---------------------------+
| PK | id                   |        | PK | id                   |
| FK | review_id (UUID)     |--------| FK | characteristic_score_id
|    | content (TEXT)       |        | FK | sub_id                |
|    | order (INT)          |        |    | score (INT 1-5)       |
+---------------------------+        |    | note (TEXT)           |
          |                          +---------------------------+
          |
          |
+---------------------------+        +---------------------------+
|      WEAKNESS             |        |     ISO_9126_MODEL        |
+---------------------------+        +---------------------------+
| PK | id                   |        | PK | id                   |
| FK | review_id (UUID)     |--------|    | name (VARCHAR)       |
|    | content (TEXT)       |        |    | name_id (VARCHAR)    |
|    | order (INT)          |        |    | description (TEXT)   |
+---------------------------+        +---------------------------+
          |                                    |
          |                                    |
          |                                    |
+---------------------------+                  |
|      RECOMMENDATION        |                  |
+---------------------------+                  |
| PK | id                   |                  |
| FK | review_id (UUID)     |------------------+
|    | content (TEXT)       |
|    | priority (INT)       |
|    | order (INT)          |
+---------------------------+
```

### D.2 Relasi antar Entitas

| Entitas 1 | Relasi | Entitas 2 | Tipe Relasi |
|-----------|--------|-----------|-------------|
| Review | 1:N | CharacteristicScore | One Review has many CharacteristicScores |
| CharacteristicScore | 1:N | SubCharacteristicScore | One CharScore has many SubCharScores |
| Review | 1:N | Strength | One Review has many Strengths |
| Review | 1:N | Weakness | One Review has many Weaknesses |
| Review | 1:N | Recommendation | One Review has many Recommendations |

### D.3 Struktur Data localStorage

Data disimpan dalam format JSON dengan key "squaly_reviews".

---

## LAMPIRAN E: CLASS DIAGRAM

### E.1 Class Diagram Utama

```
+----------------------------------------------------------+
|                      REVIEW                                |
+----------------------------------------------------------+
| - id: string                                              |
| - title: string                                           |
| - target_url: string                                      |
| - target_type: TargetType                                 |
| - description: string                                     |
| - mode: ReviewMode                                        |
| - scores: CharacteristicScores                            |
| - overall_score: number                                   |
| - summary: string                                         |
| - strengths: string[]                                     |
| - weaknesses: string[]                                    |
| - recommendations: string[]                               |
| - created_at: Date                                       |
| - updated_at: Date                                       |
+----------------------------------------------------------+
| + createReview(): Promise<Review>                         |
| + getAllReviews(): Review[]                              |
| + getReviewById(): Review | null                          |
| + deleteReview(): boolean                                 |
+----------------------------------------------------------+

+----------------------------------------------------------+
|                 CHARACTERISTIC_SCORE                       |
+----------------------------------------------------------+
| - id: string                                              |
| - score: ScoreValue                                       |
| - notes: string                                           |
| - evidence: string                                        |
| - impact: string                                          |
| - subScores: Record<string, ScoreValue>                   |
| - subNotes: Record<string, string>                        |
+----------------------------------------------------------+

+----------------------------------------------------------+
|                   ISO_9126_MODEL                          |
+----------------------------------------------------------+
| + ISO_9126: Characteristic[]                              |
| + emptyScores(): CharacteristicScores                     |
| + overallScore(): number                                  |
| + characteristicAverage(): number                          |
| + scoreLabel(): string                                    |
+----------------------------------------------------------+

+----------------------------------------------------------+
|                   REVIEW_INSIGHTS                          |
+----------------------------------------------------------+
| + buildCharacteristicInsights(): CharacteristicInsight[]   |
| + fallbackStrengths(): string[]                            |
| + fallbackWeaknesses(): string[]                           |
| + fallbackRecommendations(): string[]                      |
+----------------------------------------------------------+
```

---

## LAMPIRAN F: KOMPONEN DIAGRAM

### F.1 Komponen Diagram Sistem

```
+------------------------------------------------------------------+
|                         FRONTEND LAYER                            |
|  +------------------------------------------------------------+  |
|  |                    PAGES (Next.js App Router)               |  |
|  |  +------------+ +-------------+ +---------------+          |  |
|  |  | Landing    | | Dashboard   | | Review Detail |          |  |
|  |  | Page       | | Page        | | Page          |          |  |
|  |  +------------+ +-------------+ +---------------+          |  |
|  |                        |                                  |  |
|  |  +---------------------+--------------------------------+  |  |
|  |  |           SHARED COMPONENTS                          |  |  |
|  |  |  +----------+ +-----------+ +--------+ +--------+   |  |  |
|  |  |  | Reviews  | | UI Kit    | | Layout | | Charts |   |  |  |
|  |  |  | Comps    | | Comps     | | Comps  | | Comps  |   |  |  |
|  |  |  +----------+ +-----------+ +--------+ +--------+   |  |  |
|  |  +------------------------------------------------------+  |  |
|  +------------------------------------------------------------+  |
+------------------------------------------------------------------+
                                 |
                                 v
+------------------------------------------------------------------+
|                       BUSINESS LOGIC LAYER                        |
|  +------------------------------------------------------------+  |
|  |                      LIBRARY MODULES                        |  |
|  |  +----------+ +-----------+ +--------------+ +----------+  |  |
|  |  | ISO 9126 | | Insights  | | DeepSeek AI  | | Reviews |  |  |
|  |  | Module   | | Generator | | Integration  | | Manager |  |  |
|  |  +----------+ +-----------+ +--------------+ +----------+  |  |
|  |  +----------+ +-----------+ +--------------+              |  |
|  |  | Export   | | Local     | | Types &      |              |  |
|  |  | PDF      | | Storage   | | Validation   |              |  |
|  |  +----------+ +-----------+ +--------------+              |  |
|  +------------------------------------------------------------+  |
+------------------------------------------------------------------+
                    |                           |
                    v                           v
+------------------------+      +--------------------------------+
|    DATA LAYER           |      |      EXTERNAL SERVICES        |
|  +------------------+  |      |  +---------------------------+ |
|  | localStorage     |  |      |  | DeepSeek API             | |
|  | Browser          |  |      |  | (AI Service)             | |
|  +------------------+  |      |  +---------------------------+ |
+------------------------+      +--------------------------------+
```

---

## LAMPIRAN G: DEPLOYMENT DIAGRAM

### G.1 Deployment Diagram

```
+---------------------------------------------------+
|              BROWSER (Client)                      |
|  +---------------------------------------------+  |
|  |              WEB BROWSER                     |  |
|  |  +---------------------------------------+  |  |
|  |  |      NEXT.JS APPLICATION              |  |  |
|  |  |  [Static Files]                       |  |  |
|  |  |    - HTML, CSS, JS bundles            |  |  |
|  |  |    - React Components                  |  |  |
|  |  |                                       |  |  |
|  |  |  [Client-Side Runtime]                |  |  |
|  |  |    - React DOM                         |  |  |
|  |  |    - State Management                  |  |  |
|  |  |                                       |  |  |
|  |  |  [Browser Storage]                    |  |  |
|  |  |    - localStorage                     |  |  |
|  |  +---------------------------------------+  |  |
|  +---------------------------------------------+  |
+----------------------|-------------------------------+
                       | HTTPS
                       v
+---------------------------------------------------+
|              CLOUD SERVICES                         |
|  +------------------------+    +------------------+|
|  | Vercel / Netlify       |    | DeepSeek API     ||
|  | (Hosting Provider)      |    | (AI Service)     ||
|  |                        |    |                  ||
|  | - CDN                  |    | - AI Processing  ||
|  | - Edge Functions       |    | - Model Access   ||
|  | - Static Hosting       |    +------------------|
|  +------------------------+                        |
+---------------------------------------------------+
```

---

## LAMPIRAN H: WIREFRAME UI

### H.1 Wireframe Landing Page

```
+------------------------------------------------------------------+
|  [LOGO: Squaly]                    [Mulai Assessment] [Dashboard] |
+------------------------------------------------------------------+
|                                                                    |
|                    SQUALY                                         |
|         Tool Penilaian Kualitas Perangkat Lunak                    |
|                   Berbasis ISO/IEC 9126                           |
|                                                                    |
|              [Mulai Assessment Sekarang]                            |
|                                                                    |
+------------------------------------------------------------------+
|  +------------------+ +------------------+ +------------------+   |
|  |   [Icon AI]      | | [Icon Chart]    | | [Icon PDF]       |   |
|  |                  | |                  | |                  |   |
|  | AI-Powered       | | Visualisasi      | | Export           |   |
|  | Assessment        | | Kualitas         | | Profesional      |   |
|  +------------------+ +------------------+ +------------------+   |
+------------------------------------------------------------------+
```

### H.2 Wireframe Dashboard

```
+------------------------------------------------------------------+
|  [LOGO: Squaly]                    [+ Review Baru]               |
+------------------------------------------------------------------+
|                                                                    |
|  Dashboard                                                        |
|                                                                    |
|  +-----------------------------+  +-----------------------------+ |
|  | Total Review               |  | Rata-rata Skor             | |
|  | 5                          |  | 72/100                      | |
|  +-----------------------------+  +-----------------------------+ |
|                                                                    |
|  +--------------------------------------------------------------+ |
|  | [Card] Portal Pelanggan                                     | |
|  | Website - AI-Powered                                       | |
|  | Skor: 78/100                                    [17 Jul 26] | |
|  | [Lihat Detail]                                             | |
|  +--------------------------------------------------------------+ |
|                                                                    |
+------------------------------------------------------------------+
```

### H.3 Wireframe Halaman Detail Review

```
+------------------------------------------------------------------+
|  [LOGO: Squaly]                    [Export PDF]                  |
+------------------------------------------------------------------+
|                                                                    |
|  < Panel Skor                                                     |
|                                                                    |
|  [AI-Powered] [Website] [Baik]                                     |
|                                                                    |
|  Portal Pelanggan                                                  |
|  https://example.com                                              |
|                                                                    |
|                              +--------+                           |
|                              |  78    |                           |
|                              | /100   |                           |
|                              +--------+                           |
|                                                                    |
|  +--------------------------------------------------------------+ |
|  | RINGKASAN EKSEKUTIF                                         | |
|  | Review Portal Pelanggan memperoleh skor keseluruhan 78/100. | |
|  +--------------------------------------------------------------+ |
|                                                                    |
|  +----------------------------+  +-----------------------------+ |
|  |      RADAR CHART           |  |   SKOR KARAKTERISTIK        | |
|  |                            |  |                             | |
|  |        [Radar]             |  | Functionality   [======] 4  | |
|  |                            |  | Reliability     [====] 3    | |
|  |                            |  | Usability       [======] 4  | |
|  |                            |  | Efficiency      [====] 3    | |
|  |                            |  | Maintainability [====] 3    | |
|  |                            |  | Portability     [====] 3    | |
|  +----------------------------+  +-----------------------------+ |
|                                                                    |
+------------------------------------------------------------------+
```

---

## LAMPIRAN I: KONTEKS DIAGRAM

### I.1 Context Diagram Level 0

```
                    +-----------------+
                    |   EXTERNAL      |
                    |   ENTITIES      |
                    +-----------------+
                              |
        +---------------------+---------------------+
        |                     |                     |
        v                     v                     v
+----------------+    +----------------+    +----------------+
|                |    |                |    |                |
|     USER       |    |   DEEPSEEK     |    |   BROWSER      |
|                |    |   API          |    |   STORAGE      |
| - Membuat      |    |                |    |                |
|   review       |    | - AI Processing|    | - localStorage |
| - Melihat      |    | - Score Gen   |    | - Session      |
|   hasil        |    |               |    |                |
| - Export PDF   |    |               |    |                |
+--------+-------+    +--------+-------+    +--------+-------+
         |                      |                      |
         |    +-----------------+-----------------+    |
         |    |                                   |    |
         |    v                                   v    |
         |    +-----------------------------------+    |
         |    |                                   |    |
         |    |          SQUALY SYSTEM             |    |
         |    |                                   |    |
         |    +-----------------------------------+    |
         |                                          |
         +------------------------------------------+
```

---

## LAMPIRAN J: DATA FLOW DIAGRAM (DFD)

### J.1 DFD Level 1 - Proses Utama

```
+-----------------+                           +-----------------+
| EXTERNAL USER   |                           |  DEEPSEEK API   |
+-----------------+                           +-----------------+
        |                                              ^
        |                                              |
        v                                              |
+-----------------+       +-----------------+        |
|  1.0 INPUT      |      |                 |        |
|     REVIEW       |      |                 |        |
+-----------------+      |                 |        |
        |                 |  DATA STORE     |<-------+
        v                 |  REVIEWS       |
+-----------------+      |                 |        |
|  2.0 PROCESS    |------|                 |        |
|     ASSESSMENT  |      +-----------------+        |
        |                                           |
        v                                           |
+-----------------+       +-----------------+
| 3.0 GENERATE    |      |                 |
|     PDF REPORT   |------|                 |
+-----------------+      +-----------------+
        |                 |
        v                 v
+-----------------+       +-----------------+
|   USER          |       |   LOCAL         |
|   DOWNLOAD      |       |   STORAGE       |
+-----------------+       +-----------------+
```

---

## LAMPIRAN K: TAMBAHAN

### K.1 Glossary Istilah

| Istilah | Definisi |
|---------|----------|
| ISO/IEC 9126 | Standar internasional untuk model kualitas perangkat lunak |
| Quality Characteristic | Atribut kualitas tingkat tinggi (misalnya Functionality) |
| Sub-Characteristic | Atribut kualitas spesifik di bawah karakteristik utama |
| Assessment | Proses evaluasi kualitas perangkat lunak |
| AI-Powered | Menggunakan kecerdasan buatan untuk analisis otomatis |
| PDF Report | Format dokumen portabel untuk berbagi hasil |
| localStorage | Penyimpanan data di browser web |
| Client-side | Eksekusi kode di sisi klien (browser) |

### K.2 Referensi Tool Desain

Diagram dalam dokumen ini dapat dibuat menggunakan tools berikut:

1. **Draw.io (diagrams.net)** - Gratis, berbasis web
2. **Lucidchart** - Berbasis cloud, fitur lengkap
3. **Microsoft Visio** - Standar industri
4. **StarUML** - Untuk class diagram
5. **Figma** - Untuk wireframe UI
6. **Mermaid** - Diagram as code (bisa di-render di Markdown)

---

**Akhir Dokumen Lampiran**
