/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildResultsPdf } from './resultsPdf';
import { getMaturityLevel, getPriorityGaps } from './scoring';
import { getReportingTimeline } from './reportingTimeline';

test('PDF repeats the title and company name at the top of every page after the first', () => {
  const sectionScores = [
    { name: 'Risk Governance Framework', score: 10, percentage: 50 },
    { name: 'Material Controls Identification', score: 8, percentage: 40 },
    { name: 'Monitoring & Testing', score: 10, percentage: 50 },
    { name: 'Board Oversight', score: 12, percentage: 60 },
    { name: 'Audit Committee Engagement', score: 10, percentage: 50 },
  ];
  const companyName = 'Example Holdings plc';
  const doc = buildResultsPdf({
    companyName,
    percentage: 50,
    maturity: getMaturityLevel(50),
    sectionScores,
    priorityGaps: getPriorityGaps(sectionScores),
    timeline: getReportingTimeline('December', new Date(Date.UTC(2026, 11, 5))),
    assessmentDate: new Date(Date.UTC(2026, 11, 5)),
  });

  const pageCount = doc.getNumberOfPages();
  assert.ok(pageCount >= 2, `Expected at least 2 pages, got ${pageCount}`);

  const pages = (doc.internal as unknown as { pages: string[][] }).pages;
  for (let page = 2; page <= pageCount; page += 1) {
    const pageStream = (pages[page] ?? []).join('\n');
    assert.ok(
      pageStream.includes('(Provision 29 Readiness Results)'),
      `Expected page ${page} to include the repeated title`,
    );
    assert.ok(
      pageStream.includes(`(${companyName})`),
      `Expected page ${page} to include the company name`,
    );
  }
});