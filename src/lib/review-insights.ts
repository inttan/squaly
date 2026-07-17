import {
  ISO_9126,
  scoreLabelId,
  scoreMeaning,
  type CharacteristicScores,
  type ScoreValue,
} from "./iso9126";
import type { Review } from "./types";

export interface CharacteristicInsight {
  id: string;
  name: string;
  nameId: string;
  description: string;
  score: ScoreValue | 0;
  label: string;
  meaning: string;
  notes: string;
  evidence: string;
  impact: string;
  subRows: {
    id: string;
    name: string;
    description: string;
    score: ScoreValue | 0;
    note: string;
  }[];
}

/**
 * Bangun penjelasan per karakteristik untuk UI & PDF.
 * Mengisi fallback jika AI/manual tidak menulis notes.
 */
export function buildCharacteristicInsights(
  scores: CharacteristicScores
): CharacteristicInsight[] {
  return ISO_9126.map((c) => {
    const entry = scores[c.id];
    const score = (entry?.score ?? 0) as ScoreValue | 0;
    const notes =
      entry?.notes?.trim() ||
      (score
        ? `Skor ${score}/5 (${scoreLabelId(score)}): ${scoreMeaning(score)} Fokus area: ${c.nameId.toLowerCase()} — ${c.description}`
        : "Belum ada penilaian.");

    const evidence =
      entry?.evidence?.trim() ||
      (score >= 4
        ? `Indikasi positif pada aspek ${c.nameId.toLowerCase()} relatif terhadap ekspektasi umum.`
        : score <= 2
          ? `Indikasi kelemahan pada ${c.nameId.toLowerCase()} yang berpotensi memengaruhi pengalaman atau risiko kualitas.`
          : `Bukti terbatas; penilaian bersifat moderat pada ${c.nameId.toLowerCase()}.`);

    const impact =
      entry?.impact?.trim() ||
      (score >= 4
        ? "Dampak: mendukung kepercayaan pengguna dan mengurangi biaya perbaikan di area ini."
        : score <= 2
          ? "Dampak: berisiko menurunkan kepuasan, meningkatkan bug, atau menambah biaya maintenance."
          : "Dampak: masih acceptable, tetapi perbaikan akan menaikkan daya saing kualitas.");

    const subRows = c.subCharacteristics.map((sub) => {
      const subScore = (entry?.subScores?.[sub.id] ?? 0) as ScoreValue | 0;
      const note =
        entry?.subNotes?.[sub.id]?.trim() ||
        (subScore
          ? `${sub.name}: ${scoreLabelId(subScore)} — ${sub.description}`
          : sub.description);
      return {
        id: sub.id,
        name: sub.name,
        description: sub.description,
        score: subScore,
        note,
      };
    });

    return {
      id: c.id,
      name: c.name,
      nameId: c.nameId,
      description: c.description,
      score,
      label: score ? scoreLabelId(score) : "—",
      meaning: score ? scoreMeaning(score) : "Belum dinilai.",
      notes,
      evidence,
      impact,
      subRows,
    };
  });
}

/** Saran default bila array kosong (mis. review manual). */
export function fallbackRecommendations(review: Review): string[] {
  if (review.recommendations.length > 0) return review.recommendations;

  const insights = buildCharacteristicInsights(review.scores);
  const weak = insights
    .filter((i) => i.score > 0 && i.score <= 3)
    .sort((a, b) => a.score - b.score)
    .slice(0, 4);

  if (weak.length === 0) {
    return [
      "Pertahankan praktik kualitas yang sudah baik dan dokumentasikan keputusan desain.",
      "Lakukan regresi singkat setiap rilis agar skor ISO 9126 tidak turun diam-diam.",
      "Kumpulkan umpan balik pengguna nyata untuk memvalidasi skor Usability.",
    ];
  }

  return weak.map(
    (w) =>
      `Prioritaskan perbaikan ${w.nameId} (skor ${w.score}/5): tinjau sub-aspek terendah dan tetapkan target minimal 4/5 pada rilis berikutnya.`
  );
}

export function fallbackStrengths(review: Review): string[] {
  if (review.strengths.length > 0) return review.strengths;
  const strong = buildCharacteristicInsights(review.scores)
    .filter((i) => i.score >= 4)
    .slice(0, 4);
  if (strong.length === 0) {
    return ["Belum ada karakteristik dengan skor ≥ 4. Fokus dulu pada fondasi kualitas."];
  }
  return strong.map(
    (s) =>
      `${s.nameId} dinilai ${s.label} (${s.score}/5) — pertahankan praktik yang sudah berjalan di area ini.`
  );
}

export function fallbackWeaknesses(review: Review): string[] {
  if (review.weaknesses.length > 0) return review.weaknesses;
  const weak = buildCharacteristicInsights(review.scores)
    .filter((i) => i.score > 0 && i.score <= 3)
    .sort((a, b) => a.score - b.score)
    .slice(0, 4);
  if (weak.length === 0) {
    return ["Tidak ada kelemahan dominan pada skor saat ini."];
  }
  return weak.map(
    (w) =>
      `${w.nameId} masih ${w.label.toLowerCase()} (${w.score}/5): ${w.meaning}`
  );
}
