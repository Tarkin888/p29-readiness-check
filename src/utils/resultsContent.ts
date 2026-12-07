import { formatDeclarationDate } from '@/utils/reportingTimeline';
import type { getReportingTimeline } from '@/utils/reportingTimeline';

export const NO_PRIORITY_GAPS_MESSAGE = 'No priority gaps identified. Focus on keeping your evidence current and sustaining the framework through each declaration cycle.';

export const RESULTS_DISCLAIMER_AND_SOURCES = 'This self-assessment is for guidance only. It is not legal advice and does not confirm compliance with the UK Corporate Governance Code. Sources: UK Corporate Governance Code 2024; FRC Provision 29 Mythbusters (January, June and September 2026); FRC Annual Review of Corporate Governance Reporting (November 2026); FRC, Beyond the declaration (December 2026). This assessment was developed independently by Accelerated Growth Consulting Ltd and has not been reviewed or endorsed by Protecht Group.';

export const getReportingTimelineMessages = (
  timeline: ReturnType<typeof getReportingTimeline>,
): string[] => {
  if (!timeline) {
    return ['Provision 29 applies to financial years beginning on or after 1 January 2026. Companies with a 31 December year-end make their first declaration as at 31 December 2026, in annual reports published from early 2027. Other year-ends follow during 2027.'];
  }

  return [
    'Provision 29 applies to financial years beginning on or after 1 January 2026.',
    `Your first declaration: as at ${formatDeclarationDate(timeline.firstDeclaration)}, reported in the annual report for that year.`,
    ...(timeline.firstDeclarationPassed
      ? [`Your first declaration date has passed. Your next declaration will be as at ${formatDeclarationDate(timeline.currentDeclaration)}.`]
      : []),
    'Based on a year-end at the end of the selected month. Companies with 52- or 53-week years should check their own financial calendar.',
  ];
};
