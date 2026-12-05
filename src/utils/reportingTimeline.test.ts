/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getReportingTimeline } from './reportingTimeline';

const today = new Date('2026-12-05T12:00:00Z');
const iso = (date?: Date) => date?.toISOString().slice(0, 10);

test('December year-end begins 1 January 2026 and declares as at 31 December 2026', () => {
  const timeline = getReportingTimeline('December', today);
  assert.equal(iso(timeline?.firstYearStart), '2026-01-01');
  assert.equal(iso(timeline?.firstDeclaration), '2026-12-31');
});

test('March year-end begins 1 April 2026 and declares as at 31 March 2027', () => {
  const timeline = getReportingTimeline('March', today);
  assert.equal(iso(timeline?.firstYearStart), '2026-04-01');
  assert.equal(iso(timeline?.firstDeclaration), '2027-03-31');
});

test('every non-December year-end starts after that month in 2026 and ends in 2027', () => {
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November'];
  for (const [index, month] of months.entries()) {
    const timeline = getReportingTimeline(month, today);
    assert.equal(timeline?.firstYearStart.getUTCFullYear(), 2026);
    assert.equal(timeline?.firstYearStart.getUTCMonth(), index + 1);
    assert.equal(timeline?.firstYearStart.getUTCDate(), 1);
    assert.equal(timeline?.firstDeclaration.getUTCFullYear(), 2027);
    assert.equal(timeline?.firstDeclaration.getUTCMonth(), index);
    assert.equal(timeline?.firstDeclaration.getUTCDate(), new Date(Date.UTC(2027, index + 1, 0)).getUTCDate());
  }
});

test('the current declaration is on or after today, including the balance sheet date itself', () => {
  assert.equal(iso(getReportingTimeline('March', new Date('2027-03-31T23:59:00Z'))?.currentDeclaration), '2027-03-31');
  const later = getReportingTimeline('March', new Date('2027-04-01T00:00:00Z'));
  assert.equal(iso(later?.currentDeclaration), '2028-03-31');
  assert.equal(later?.firstDeclarationPassed, true);
});

test('February reporting follows the month end in leap years', () => {
  assert.equal(iso(getReportingTimeline('February', new Date('2027-03-01T00:00:00Z'))?.currentDeclaration), '2028-02-29');
});

test('missing or Not sure year-end produces the generic timeline', () => {
  assert.equal(getReportingTimeline(undefined, today), undefined);
  assert.equal(getReportingTimeline('Not sure', today), undefined);
});