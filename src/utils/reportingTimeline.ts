const months = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december',
];

const monthEnd = (year: number, month: number): Date =>
  new Date(Date.UTC(year, month, 0));

export const getReportingTimeline = (financialYearEnd?: string, today = new Date()) => {
  const month = months.indexOf(financialYearEnd?.trim().toLowerCase() ?? '') + 1;
  if (month === 0) return undefined;

  const firstYear = month === 12 ? 2026 : 2027;
  const firstDeclaration = monthEnd(firstYear, month);
  const firstYearStart = new Date(Date.UTC(2026, month === 12 ? 0 : month, 1));
  const currentDay = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  let currentYear = Math.max(firstYear, currentDay.getUTCFullYear());
  if (monthEnd(currentYear, month).getTime() < currentDay.getTime()) currentYear += 1;

  return {
    firstYearStart,
    firstDeclaration,
    currentDeclaration: monthEnd(currentYear, month),
    firstDeclarationPassed: firstDeclaration.getTime() < currentDay.getTime(),
  };
};

export const formatDeclarationDate = (date: Date): string =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });