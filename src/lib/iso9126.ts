/**
 * ISO/IEC 9126 Software Quality Model
 * Six quality characteristics with sub-characteristics.
 * Scoring: 1 (poor) – 5 (excellent)
 */

export type ScoreValue = 1 | 2 | 3 | 4 | 5;

export interface SubCharacteristic {
  id: string;
  name: string;
  description: string;
}

export interface Characteristic {
  id: string;
  name: string;
  nameId: string;
  description: string;
  color: string;
  subCharacteristics: SubCharacteristic[];
}

export const ISO_9126: Characteristic[] = [
  {
    id: "functionality",
    name: "Functionality",
    nameId: "Fungsionalitas",
    description:
      "Kemampuan perangkat lunak menyediakan fungsi yang memenuhi kebutuhan yang dinyatakan dan tersirat.",
    color: "var(--chart-functionality)",
    subCharacteristics: [
      {
        id: "suitability",
        name: "Suitability",
        description: "Kesesuaian fungsi dengan kebutuhan pengguna.",
      },
      {
        id: "accuracy",
        name: "Accuracy",
        description: "Ketepatan hasil dan efek yang dihasilkan.",
      },
      {
        id: "interoperability",
        name: "Interoperability",
        description: "Kemampuan berinteraksi dengan sistem lain.",
      },
      {
        id: "security",
        name: "Security",
        description: "Perlindungan data dan akses yang tidak sah.",
      },
      {
        id: "compliance",
        name: "Compliance",
        description: "Kepatuhan terhadap standar dan regulasi.",
      },
    ],
  },
  {
    id: "reliability",
    name: "Reliability",
    nameId: "Keandalan",
    description:
      "Kemampuan perangkat lunak mempertahankan tingkat kinerja tertentu dalam kondisi yang ditetapkan.",
    color: "var(--chart-reliability)",
    subCharacteristics: [
      {
        id: "maturity",
        name: "Maturity",
        description: "Frekuensi kegagalan akibat cacat perangkat lunak.",
      },
      {
        id: "fault_tolerance",
        name: "Fault Tolerance",
        description: "Kemampuan bertahan saat kesalahan terjadi.",
      },
      {
        id: "recoverability",
        name: "Recoverability",
        description: "Kemampuan memulihkan data dan kinerja setelah kegagalan.",
      },
    ],
  },
  {
    id: "usability",
    name: "Usability",
    nameId: "Kebergunaan",
    description:
      "Kemudahan dipahami, dipelajari, digunakan, dan menarik bagi pengguna.",
    color: "var(--chart-usability)",
    subCharacteristics: [
      {
        id: "understandability",
        name: "Understandability",
        description: "Mudah dipahami konsep dan alurnya.",
      },
      {
        id: "learnability",
        name: "Learnability",
        description: "Mudah dipelajari oleh pengguna baru.",
      },
      {
        id: "operability",
        name: "Operability",
        description: "Mudah dioperasikan dan dikendalikan.",
      },
      {
        id: "attractiveness",
        name: "Attractiveness",
        description: "Daya tarik antarmuka bagi pengguna.",
      },
    ],
  },
  {
    id: "efficiency",
    name: "Efficiency",
    nameId: "Efisiensi",
    description:
      "Hubungan antara tingkat kinerja dan jumlah sumber daya yang digunakan.",
    color: "var(--chart-efficiency)",
    subCharacteristics: [
      {
        id: "time_behavior",
        name: "Time Behavior",
        description: "Waktu respons dan throughput yang sesuai.",
      },
      {
        id: "resource_utilization",
        name: "Resource Utilization",
        description: "Penggunaan CPU, memori, dan bandwidth yang efisien.",
      },
    ],
  },
  {
    id: "maintainability",
    name: "Maintainability",
    nameId: "Keterawatan",
    description:
      "Kemudahan perangkat lunak dianalisis, diubah, dan diuji.",
    color: "var(--chart-maintainability)",
    subCharacteristics: [
      {
        id: "analyzability",
        name: "Analyzability",
        description: "Mudah dianalisis untuk diagnosis cacat.",
      },
      {
        id: "changeability",
        name: "Changeability",
        description: "Mudah dimodifikasi dan diadaptasi.",
      },
      {
        id: "stability",
        name: "Stability",
        description: "Risiko efek samping dari perubahan.",
      },
      {
        id: "testability",
        name: "Testability",
        description: "Mudah diverifikasi setelah perubahan.",
      },
    ],
  },
  {
    id: "portability",
    name: "Portability",
    nameId: "Portabilitas",
    description:
      "Kemampuan perangkat lunak ditransfer dari satu lingkungan ke lingkungan lain.",
    color: "var(--chart-portability)",
    subCharacteristics: [
      {
        id: "adaptability",
        name: "Adaptability",
        description: "Mudah diadaptasi ke lingkungan berbeda.",
      },
      {
        id: "installability",
        name: "Installability",
        description: "Mudah diinstal di lingkungan target.",
      },
      {
        id: "coexistence",
        name: "Co-existence",
        description: "Dapat berdampingan dengan perangkat lunak lain.",
      },
      {
        id: "replaceability",
        name: "Replaceability",
        description: "Mudah menggantikan perangkat lunak sejenis.",
      },
    ],
  },
];

export type CharacteristicScores = Record<
  string,
  {
    score: ScoreValue;
    /** Penjelasan penilaian (mengapa skor seperti ini) */
    notes?: string;
    /** Ringkas: apa yang diamati / bukti */
    evidence?: string;
    /** Dampak bila skor rendah / nilai bila tinggi */
    impact?: string;
    subScores?: Record<string, ScoreValue>;
    /** Catatan singkat per sub-karakteristik */
    subNotes?: Record<string, string>;
  }
>;

export function emptyScores(): CharacteristicScores {
  const scores: CharacteristicScores = {};
  for (const c of ISO_9126) {
    scores[c.id] = {
      score: 3,
      notes: "",
      subScores: Object.fromEntries(
        c.subCharacteristics.map((s) => [s.id, 3 as ScoreValue])
      ),
    };
  }
  return scores;
}

export function overallScore(scores: CharacteristicScores): number {
  const values = ISO_9126.map((c) => scores[c.id]?.score ?? 0);
  if (values.length === 0) return 0;
  const avg = values.reduce((a, b) => a + b, 0) / values.length;
  return Math.round(avg * 20); // 0–100 scale
}

export function characteristicAverage(scores: CharacteristicScores): number {
  const values = ISO_9126.map((c) => scores[c.id]?.score ?? 0);
  if (values.length === 0) return 0;
  return Math.round((values.reduce((a, b) => a + b, 0) / values.length) * 10) / 10;
}

export function scoreLabel(score: number): string {
  if (score >= 4.5) return "Excellent";
  if (score >= 3.5) return "Good";
  if (score >= 2.5) return "Fair";
  if (score >= 1.5) return "Poor";
  return "Critical";
}

export function scoreLabelId(score: number): string {
  if (score >= 4.5) return "Sangat baik";
  if (score >= 3.5) return "Baik";
  if (score >= 2.5) return "Cukup";
  if (score >= 1.5) return "Kurang";
  return "Kritis";
}

export function scoreToPercent(score: number): number {
  return Math.round((score / 5) * 100);
}

/** Penjelasan generik skala skor (untuk UI & fallback manual). */
export function scoreMeaning(score: number): string {
  const s = Math.round(score);
  switch (s) {
    case 5:
      return "Memenuhi atau melampaui ekspektasi kualitas; praktik terbaik terlihat jelas.";
    case 4:
      return "Baik secara keseluruhan; ada ruang perbaikan kecil yang tidak mengganggu.";
    case 3:
      return "Cukup / dapat diterima, tetapi ada celah yang perlu ditindaklanjuti.";
    case 2:
      return "Di bawah standar; risiko kualitas nyata bagi pengguna atau tim.";
    case 1:
      return "Kritis; butuh perhatian segera sebelum rilis atau skala lebih luas.";
    default:
      return "Skor belum dinilai.";
  }
}

export function scoreTone(
  score: number
): "excellent" | "good" | "fair" | "poor" | "critical" {
  if (score >= 4.5) return "excellent";
  if (score >= 3.5) return "good";
  if (score >= 2.5) return "fair";
  if (score >= 1.5) return "poor";
  return "critical";
}
