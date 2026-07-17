import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import type { Review } from "./types";
import {
  buildCharacteristicInsights,
  fallbackRecommendations,
  fallbackStrengths,
  fallbackWeaknesses,
} from "./review-insights";
import { characteristicAverage, scoreLabelId, scoreToPercent, ISO_9126 } from "./iso9126";

type DocWithAutoTable = jsPDF & {
  lastAutoTable?: { finalY: number };
};

/** Clean text for PDF */
function pdfText(input: string): string {
  return input
    .replace(/[·•]/g, "•")
    .replace(/[—–]/g, "-")
    .replace(/[""]/g, '"')
    .replace(/['']/g, "'")
    .replace(/…/g, "...")
    .replace(/→/g, "->")
    .replace(/≥/g, ">=")
    .replace(/≤/g, "<=")
    .replace(/×/g, "x")
    .replace(/ /g, " ")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "");
}

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
}

function ensureSpace(doc: jsPDF, y: number, need: number): number {
  const pageH = doc.internal.pageSize.getHeight();
  if (y + need > pageH - 20) {
    doc.addPage();
    return 22;
  }
  return y;
}

// Helper to set fill color from RGB values
function setFill(doc: jsPDF, r: number, g: number, b: number) {
  doc.setFillColor(r, g, b);
}

function setText(doc: jsPDF, r: number, g: number, b: number) {
  doc.setTextColor(r, g, b);
}

function setDraw(doc: jsPDF, r: number, g: number, b: number) {
  doc.setDrawColor(r, g, b);
}

// Brand colors
const C = {
  primary: { r: 220, g: 80, b: 120 },
  secondary: { r: 232, g: 160, b: 184 },
  accent: { r: 180, g: 100, b: 130 },
  dark: { r: 90, g: 40, b: 60 },
  light: { r: 255, g: 245, b: 248 },
  text: { r: 50, g: 45, b: 55 },
  muted: { r: 120, g: 110, b: 120 },
  white: { r: 255, g: 255, b: 255 },
  bgLight: { r: 245, g: 240, b: 243 },
  chartColors: [
    { r: 220, g: 80, b: 120 },
    { r: 255, g: 160, b: 80 },
    { r: 80, g: 180, b: 140 },
    { r: 80, g: 140, b: 200 },
    { r: 180, g: 100, b: 200 },
    { r: 220, g: 180, b: 60 },
  ],
};

/** Score bar visual (mini progress bar) */
function drawScoreBar(doc: jsPDF, x: number, y: number, width: number, height: number, score: number, maxScore: number = 5) {
  const pct = Math.min(1, Math.max(0, score / maxScore));

  // Background bar
  setFill(doc, 240, 235, 238);
  doc.roundedRect(x, y, width, height, 1, 1, "F");

  // Filled portion
  let fillColor: { r: number; g: number; b: number };
  if (pct >= 0.8) {
    fillColor = { r: 100, g: 200, b: 140 };
  } else if (pct >= 0.6) {
    fillColor = { r: 255, g: 180, b: 80 };
  } else if (pct >= 0.4) {
    fillColor = { r: 255, g: 140, b: 80 };
  } else {
    fillColor = { r: 220, g: 80, b: 100 };
  }
  setFill(doc, fillColor.r, fillColor.g, fillColor.b);
  doc.roundedRect(x, y, width * pct, height, 1, 1, "F");
}

/** Header with gradient effect */
function drawHeader(doc: jsPDF, pageW: number, overallScore: number, _avgScore: number) {
  // Header background - gradient simulation with two rectangles
  setFill(doc, C.primary.r, C.primary.g, C.primary.b);
  doc.rect(0, 0, pageW, 32, "F");

  setFill(doc, C.secondary.r, C.secondary.g, C.secondary.b);
  doc.rect(0, 24, pageW, 8, "F");

  // Brand mark
  setText(doc, C.white.r, C.white.g, C.white.b);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("Squaly", 18, 14);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("ISO/IEC 9126 Quality Assessment Report", 18, 22);

  // Score badge on right
  setFill(doc, 255, 255, 255);
  doc.setGState(doc.GState({ opacity: 0.15 }));
  doc.roundedRect(pageW - 58, 6, 44, 20, 2, 2, "F");
  doc.setGState(doc.GState({ opacity: 1 }));

  setText(doc, C.white.r, C.white.g, C.white.b);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text(`${overallScore}`, pageW - 36, 15, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.text("OVERALL", pageW - 36, 21, { align: "center" });
}

/** Section header with accent line */
function sectionHeader(doc: jsPDF, title: string, y: number): number {
  y = ensureSpace(doc, y, 18);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  setText(doc, C.dark.r, C.dark.g, C.dark.b);
  doc.text(pdfText(title), 18, y);

  // Accent line
  const textW = doc.getTextWidth(title);
  setDraw(doc, C.secondary.r, C.secondary.g, C.secondary.b);
  doc.setLineWidth(0.8);
  doc.line(18, y + 2, 18 + textW, y + 2);

  return y + 10;
}

/** Body paragraph */
function bodyText(doc: jsPDF, text: string, y: number, maxW = 174): number {
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  setText(doc, C.text.r, C.text.g, C.text.b);
  const lines = doc.splitTextToSize(pdfText(text), maxW) as string[];
  for (const line of lines) {
    y = ensureSpace(doc, y, 6);
    doc.text(line, 18, y);
    y += 5;
  }
  return y + 2;
}

/** Bullet list */
function bulletList(doc: jsPDF, items: string[], y: number): number {
  for (const item of items) {
    const lines = doc.splitTextToSize(pdfText(`  •  ${item}`), 174) as string[];
    for (let i = 0; i < lines.length; i++) {
      y = ensureSpace(doc, y, 6);
      doc.text(lines[i], 18, y);
      y += 5;
    }
    y += 1;
  }
  return y + 2;
}

/** Quality meter visualization */
function drawQualityMeter(doc: jsPDF, x: number, y: number, width: number, score: number, label: string) {
  // Label
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  setText(doc, C.muted.r, C.muted.g, C.muted.b);
  doc.text(label.toUpperCase(), x, y + 3);

  // Bar
  const barY = y + 6;
  const barH = 6;

  drawScoreBar(doc, x, barY, width, barH, score, 5);

  // Score text
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  setText(doc, C.dark.r, C.dark.g, C.dark.b);
  doc.text(`${score}/5`, x + width + 4, barY + 4.5);
}

/** Characteristic score card */
function drawCharacteristicCard(doc: jsPDF, insight: any, index: number, y: number): number {
  y = ensureSpace(doc, y, 42);

  const colorIndex = index % C.chartColors.length;
  const color = C.chartColors[colorIndex];

  // Card background
  setFill(doc, C.light.r, C.light.g, C.light.b);
  doc.roundedRect(18, y, 174, 36, 2, 2, "F");

  // Left accent bar
  setFill(doc, color.r, color.g, color.b);
  doc.rect(18, y, 3, 36, "F");

  // Number badge
  setFill(doc, color.r, color.g, color.b);
  doc.circle(28, y + 10, 5, "F");
  setText(doc, C.white.r, C.white.g, C.white.b);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text(String(index + 1), 28, y + 11.5, { align: "center" });

  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  setText(doc, C.dark.r, C.dark.g, C.dark.b);
  doc.text(pdfText(`${insight.name} - ${insight.nameId}`), 38, y + 8);

  // Score badge
  setFill(doc, color.r, color.g, color.b);
  doc.roundedRect(175, y + 3, 14, 10, 1, 1, "F");
  setText(doc, C.white.r, C.white.g, C.white.b);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text(`${insight.score}/5`, 182, y + 9.5, { align: "center" });

  // Description
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  setText(doc, C.muted.r, C.muted.g, C.muted.b);
  const descLines = doc.splitTextToSize(pdfText(insight.description), 130) as string[];
  doc.text(descLines[0], 38, y + 15);

  // Progress bar
  const barY = y + 22;
  const pct = insight.score / 5;
  setFill(doc, C.bgLight.r, C.bgLight.g, C.bgLight.b);
  doc.roundedRect(38, barY, 130, 4, 1, 1, "F");

  setFill(doc, color.r, color.g, color.b);
  doc.roundedRect(38, barY, 130 * pct, 4, 1, 1, "F");

  // Stats
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  setText(doc, C.muted.r, C.muted.g, C.muted.b);
  const evidenceText = insight.evidence.length > 60 ? insight.evidence.substring(0, 60) + "..." : insight.evidence;
  doc.text(pdfText(evidenceText), 38, y + 32);

  return y + 40;
}

/** Generate & download professional Squaly review PDF */
export function exportReviewPdf(review: Review) {
  const doc = new jsPDF({ unit: "mm", format: "a4" }) as DocWithAutoTable;
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const avg = characteristicAverage(review.scores);
  const insights = buildCharacteristicInsights(review.scores);
  const strengths = fallbackStrengths(review);
  const weaknesses = fallbackWeaknesses(review);
  const recommendations = fallbackRecommendations(review);

  let y = 38;

  // === HEADER ===
  drawHeader(doc, pageW, review.overall_score, avg);
  y = 42;

  // === COVER SECTION ===
  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  setText(doc, C.dark.r, C.dark.g, C.dark.b);
  const titleLines = doc.splitTextToSize(pdfText(review.title), 174) as string[];
  doc.text(titleLines, 18, y);
  y += titleLines.length * 8 + 4;

  // Meta info row
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  setText(doc, C.muted.r, C.muted.g, C.muted.b);
  const metaItems = [
    `Mode: ${review.mode === "ai" ? "AI-Powered" : "Manual"}`,
    `Tipe: ${review.target_type === "website" ? "Website" : "Aplikasi"}`,
    `Tanggal: ${format(new Date(review.created_at), "d MMMM yyyy", { locale: localeId })}`,
  ];
  doc.text(metaItems.join("   •   "), 18, y);
  y += 4;

  if (review.target_url) {
    setText(doc, C.accent.r, C.accent.g, C.accent.b);
    doc.setFontSize(8);
    doc.text(pdfText(review.target_url), 18, y);
    y += 6;
  }
  y += 6;

  // === QUALITY SUMMARY CARDS ===
  // Overall score card
  setFill(doc, C.light.r, C.light.g, C.light.b);
  doc.roundedRect(18, y, 84, 28, 3, 3, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(32);
  setText(doc, C.primary.r, C.primary.g, C.primary.b);
  doc.text(`${review.overall_score}`, 60, y + 14, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  setText(doc, C.muted.r, C.muted.g, C.muted.b);
  doc.text("OVERALL SCORE", 60, y + 20, { align: "center" });
  doc.text("(0-100 scale)", 60, y + 24, { align: "center" });

  // Average characteristic score card
  setFill(doc, 255, 248, 245);
  doc.roundedRect(108, y, 84, 28, 3, 3, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  setText(doc, 255, 160, 80);
  doc.text(`${avg}`, 150, y + 14, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  setText(doc, C.muted.r, C.muted.g, C.muted.b);
  doc.text("AVG. CHARACTERISTIC", 150, y + 20, { align: "center" });
  doc.text(`(${scoreLabelId(avg)})`, 150, y + 24, { align: "center" });

  y += 34;

  // === QUALITY METER ===
  y = sectionHeader(doc, "Profil Kualitas ISO 9126", y);

  for (let i = 0; i < insights.length; i++) {
    const insight = insights[i];
    drawQualityMeter(doc, 18, y, 130, insight.score, `${insight.name} (${insight.nameId})`);
    y += 12;
  }
  y += 4;

  // === EXECUTIVE SUMMARY ===
  y = sectionHeader(doc, "Ringkasan Eksekutif", y);
  const totalSubChars = insights.reduce((acc, i) => acc + i.subRows.length, 0);
  const summary = review.summary?.trim() ||
    `Review ${review.title} memperoleh skor keseluruhan ${review.overall_score}/100 dengan rata-rata karakteristik ${avg}/5 (${scoreLabelId(avg)}). ` +
    `Analisis mencakup ${insights.length} karakteristik utama ISO 9126 dan ${totalSubChars} sub-karakteristik.`;
  y = bodyText(doc, summary, y);

  // === STRENGTHS & WEAKNESSES ===
  y = sectionHeader(doc, "Kekuatan", y);
  y = bulletList(doc, strengths.slice(0, 4), y);

  y = sectionHeader(doc, "Celah & Kelemahan", y);
  y = bulletList(doc, weaknesses.slice(0, 4), y);

  y = sectionHeader(doc, "Rekomendasi & Saran Perbaikan", y);
  y = bulletList(doc, recommendations.slice(0, 5), y);

  // === DETAILED ANALYSIS ===
  doc.addPage();
  y = 22;

  y = sectionHeader(doc, "Analisis Detail Per Karakteristik", y);
  y += 4;

  for (let i = 0; i < insights.length; i++) {
    const insight = insights[i];
    y = drawCharacteristicCard(doc, insight, i, y);

    // Sub-characteristics table
    y = ensureSpace(doc, y, 24);

    autoTable(doc, {
      startY: y,
      head: [["Sub-Karakteristik", "Skor", "Evaluasi"]],
      body: insight.subRows.map((s: any) => [
        pdfText(`${s.name}`),
        s.score ? `${s.score}/5` : "-",
        pdfText(s.note.length > 80 ? s.note.substring(0, 80) + "..." : s.note),
      ]),
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: {
        fillColor: [255, 245, 248],
        textColor: [C.dark.r, C.dark.g, C.dark.b],
        fontStyle: "bold",
        fontSize: 8,
      },
      alternateRowStyles: { fillColor: [255, 252, 254] },
      margin: { left: 18, right: 18 },
      columnStyles: {
        0: { cellWidth: 45 },
        1: { cellWidth: 15 },
        2: { cellWidth: 112 },
      },
    });

    y = (doc.lastAutoTable?.finalY ?? y) + 10;
  }

  // === FOOTER ===
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);

    // Footer line
    setDraw(doc, C.secondary.r, C.secondary.g, C.secondary.b);
    doc.setLineWidth(0.3);
    doc.line(18, pageH - 14, pageW - 18, pageH - 14);

    // Footer text
    doc.setFontSize(8);
    setText(doc, C.muted.r, C.muted.g, C.muted.b);
    doc.text(`Squaly - Quality Assessment Tool`, 18, pageH - 9);
    doc.text(`Halaman ${i} dari ${pageCount}`, pageW / 2, pageH - 9, { align: "center" });
    doc.text(`Generated ${format(new Date(), "dd MMM yyyy, HH:mm", { locale: localeId })}`, pageW - 18, pageH - 9, { align: "right" });
  }

  const filename = `squaly-${slugify(review.title) || "review"}-${format(
    new Date(review.created_at),
    "yyyyMMdd"
  )}.pdf`;
  doc.save(filename);
}
