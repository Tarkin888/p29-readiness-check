import { jsPDF } from 'jspdf';
import { getGapRecommendation } from './scoring';
import type { DomainScore, MaturityLevel } from './scoring';
import { formatDeclarationDate, getReportingTimeline } from './reportingTimeline';
import { getReportingTimelineMessages, NO_PRIORITY_GAPS_MESSAGE, RESULTS_DISCLAIMER_AND_SOURCES } from './resultsContent';

interface ResultsPdfData {
  companyName: string;
  percentage: number;
  maturity: MaturityLevel;
  sectionScores: DomainScore[];
  priorityGaps: DomainScore[];
  timeline: ReturnType<typeof getReportingTimeline>;
  assessmentDate?: Date;
}

const safeCompanyName = (companyName: string) =>
  companyName.trim().replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '') || 'organisation';

export const getResultsPdfFilename = (companyName: string, assessmentDate = new Date()): string =>
  `Provision-29-Readiness-Results-${safeCompanyName(companyName)}-${assessmentDate.toISOString().slice(0, 10)}.pdf`;

export const buildResultsPdf = (data: ResultsPdfData): jsPDF => {
  const assessmentDate = data.assessmentDate ?? new Date();
  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
  const margin = 18;
  const pageWidth = 210;
  const contentWidth = pageWidth - margin * 2;
  const contentBottom = 270;
  const darkText: [number, number, number] = [30, 33, 60];
  const headerTitle = 'Provision 29 Readiness Results';
  const companyLabel = data.companyName.trim();
  let y = margin;

  doc.setProperties({ title: headerTitle, author: 'Protecht + Zia Rezvi' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const headerCompanyLines = doc.splitTextToSize(companyLabel, contentWidth) as string[];
  const continuationHeaderRuleY = 14 + 4.8 + headerCompanyLines.length * 4.5 + 1.5;
  const continuationStartY = continuationHeaderRuleY + 7;

  const drawContinuationHeader = () => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...darkText);
    doc.text(headerTitle, margin, 14);
    doc.setFont('helvetica', 'normal');
    headerCompanyLines.forEach((line, index) => {
      doc.text(line, margin, 18.8 + index * 4.5);
    });
    doc.setDrawColor(214, 214, 219);
    doc.line(margin, continuationHeaderRuleY, pageWidth - margin, continuationHeaderRuleY);
  };

  const ensureSpace = (height: number) => {
    if (y + height > contentBottom) {
      doc.addPage();
      drawContinuationHeader();
      y = continuationStartY;
    }
  };

  const writeText = (
    text: string,
    options: { size?: number; style?: 'normal' | 'bold'; after?: number; lineHeight?: number } = {},
  ) => {
    const size = options.size ?? 11;
    const lineHeight = options.lineHeight ?? 5.4;
    doc.setFont('helvetica', options.style ?? 'normal');
    doc.setFontSize(size);
    doc.setTextColor(...darkText);
    const lines = doc.splitTextToSize(text, contentWidth) as string[];
    lines.forEach((line) => {
      ensureSpace(lineHeight);
      doc.setFont('helvetica', options.style ?? 'normal');
      doc.setFontSize(size);
      doc.setTextColor(...darkText);
      doc.text(line, margin, y);
      y += lineHeight;
    });
    y += options.after ?? 3;
  };

  const writeHeading = (text: string) => {
    ensureSpace(18);
    y += 3;
    writeText(text, { size: 14, style: 'bold', after: 3, lineHeight: 6.5 });
  };

  const writeLabelledText = (label: string, text: string) => {
    writeText(label, { style: 'bold', after: 0 });
    writeText(text, { after: 3 });
  };

  writeText(headerTitle, { size: 20, style: 'bold', after: 4, lineHeight: 8 });
  writeText(`Company: ${data.companyName}`, { size: 11, after: 1 });
  writeText(`Date: ${formatDeclarationDate(assessmentDate)}`, { size: 11, after: 6 });

  writeHeading('Overall readiness');
  writeText(`${data.percentage}% - ${data.maturity.name}`, { size: 16, style: 'bold', after: 3, lineHeight: 7 });
  writeText(data.maturity.description, { after: 5 });

  writeHeading('Your next step');
  writeText(data.maturity.nextStep, { after: 5 });

  writeHeading('Domain scores');
  const columns = { domain: margin, score: 126, percentage: 161 };
  const drawTableRow = (domain: string, score: string, percentage: string, bold = false) => {
    ensureSpace(10);
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(10);
    doc.setTextColor(...darkText);
    doc.text(domain, columns.domain, y + 5.5);
    doc.text(score, columns.score, y + 5.5);
    doc.text(percentage, columns.percentage, y + 5.5);
    doc.setDrawColor(214, 214, 219);
    doc.line(margin, y + 8, pageWidth - margin, y + 8);
    y += 10;
  };
  drawTableRow('Domain', 'Score / 20', 'Percentage', true);
  data.sectionScores.forEach((section) => {
    drawTableRow(section.name, String(section.score), `${section.percentage}%`);
  });
  y += 6;

  writeHeading('Your priority areas');
  if (data.priorityGaps.length === 0) {
    writeText(NO_PRIORITY_GAPS_MESSAGE, { after: 5 });
  } else {
    data.priorityGaps.forEach((gap, index) => {
      const recommendation = getGapRecommendation(gap.name, gap.percentage);
      if (!recommendation) return;
      ensureSpace(35);
      writeText(`Priority ${index + 1}: ${gap.name} (${gap.percentage}%)`, { size: 12, style: 'bold', after: 2 });
      writeLabelledText('Why it matters', recommendation.whyItMatters);
      writeLabelledText('Recommended next step', recommendation.nextStep);
      writeLabelledText('How Protecht can support', recommendation.support);
      y += 2;
    });
  }

  writeHeading('Your Provision 29 reporting timeline');
  getReportingTimelineMessages(data.timeline).forEach((message) => writeText(message, { after: 3 }));

  writeHeading('Important information');
  writeText(RESULTS_DISCLAIMER_AND_SOURCES, { size: 10, after: 2, lineHeight: 5 });

  const pageCount = doc.getNumberOfPages();
  for (let page = 1; page <= pageCount; page += 1) {
    doc.setPage(page);
    doc.setDrawColor(214, 214, 219);
    doc.line(margin, 280, pageWidth - margin, 280);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(...darkText);
    doc.text('Protecht + Zia Rezvi | zrezvi@gmail.com', margin, 287);
    doc.text(`Page ${page} of ${pageCount}`, pageWidth - margin, 287, { align: 'right' });
  }

  return doc;
};

export const downloadResultsPdf = (data: ResultsPdfData): void => {
  const assessmentDate = data.assessmentDate ?? new Date();
  const doc = buildResultsPdf(data);
  doc.save(getResultsPdfFilename(data.companyName, assessmentDate));
};
