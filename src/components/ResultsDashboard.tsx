import type { ReactNode } from 'react';
import { Calendar } from 'lucide-react';
import { CircularProgress } from '@/components/CircularProgress';
import { getGapRecommendation } from '@/utils/scoring';
import type { DomainScore, MaturityLevel } from '@/utils/scoring';
import type { getReportingTimeline } from '@/utils/reportingTimeline';
import {
  getReportingTimelineMessages,
  NO_PRIORITY_GAPS_MESSAGE,
  RESULTS_DISCLAIMER_AND_SOURCES,
} from '@/utils/resultsContent';

interface ResultsDashboardProps {
  percentage: number;
  maturity: MaturityLevel;
  sectionScores: DomainScore[];
  priorityGaps: DomainScore[];
  timeline: ReturnType<typeof getReportingTimeline>;
  alertBanner?: ReactNode;
  timelineDetailsLink?: ReactNode;
  actions: ReactNode;
}

export const ResultsDashboard = ({
  percentage,
  maturity,
  sectionScores,
  priorityGaps,
  timeline,
  alertBanner,
  timelineDetailsLink,
  actions,
}: ResultsDashboardProps) => {
  const timelineMessages = getReportingTimelineMessages(timeline);

  return (
    <div className="py-12 px-4 sm:px-6">
      <div className="container max-sm:px-0 mx-auto max-w-6xl">
        <section className="text-center mb-16" aria-labelledby="results-heading">
          <h1 id="results-heading" className="text-4xl font-medium mb-8">
            Your Provision 29 Readiness Score
          </h1>
          <div className="flex justify-center mb-8">
            <CircularProgress
              percentage={percentage}
              size={200}
              color={maturity.color}
              maturityLevel={maturity.name}
              description={maturity.badgeDescription}
              textColorClass={maturity.textColor}
              badgeClass={maturity.badgeClass}
            />
          </div>
          <div className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <p>
              Your overall readiness level is{' '}
              <span className={`font-semibold ${maturity.textColor}`}>{maturity.name}</span>.
            </p>
            <p className="mt-2">{maturity.description}</p>
          </div>
          <div className="max-w-3xl mx-auto mt-8">
            <h2 className="text-4xl font-medium mb-3">Your next step</h2>
            <p className="text-base text-foreground leading-relaxed">{maturity.nextStep}</p>
          </div>
        </section>

        {alertBanner}

        <section className="mb-16" aria-labelledby="breakdown-heading">
          <h2 id="breakdown-heading" className="text-4xl font-medium mb-6">Section Breakdown</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sectionScores.map(section => (
              <article key={section.name} className="card-surface">
                <h3 className="font-medium mb-3 text-[26px]">{section.name}</h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold text-foreground">{section.score}</span>
                  <span className="text-muted-foreground">/20</span>
                  <span className="text-base text-muted-foreground ml-auto">{section.percentage}%</span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full ${section.percentage < 50 ? 'bg-maturity-developing' : section.percentage < 70 ? 'bg-maturity-defined' : 'bg-maturity-managed'}`}
                    style={{ width: `${section.percentage}%` }}
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-16" aria-labelledby="priorities-heading">
          <h2 id="priorities-heading" className="text-4xl font-medium mb-4">Your Priority Areas</h2>
          {priorityGaps.length === 0 ? (
            <p className="text-base text-muted-foreground">{NO_PRIORITY_GAPS_MESSAGE}</p>
          ) : (
            <>
              <p className="text-base text-muted-foreground mb-8">
                These areas have the most room for improvement. Each card explains why the area matters for Provision 29 and how Protecht can support it.
              </p>
              <div className="space-y-6">
                {priorityGaps.map((gap, index) => {
                  const recommendation = getGapRecommendation(gap.name, gap.percentage);
                  if (!recommendation) return null;
                  return (
                    <article key={gap.name} className="card-surface border-l-4 border-l-accent">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                        <h3 className="text-[26px] font-medium">Priority {index + 1}: {gap.name}</h3>
                        <span className="bg-pastel-indigo px-3 py-1 text-foreground text-base font-semibold rounded-full">{gap.percentage}%</span>
                      </div>
                      <div className="space-y-4 text-base">
                        <div>
                          <h4 className="text-base font-medium mb-1">Why it matters</h4>
                          <p className="text-muted-foreground">{recommendation.whyItMatters}</p>
                        </div>
                        <div>
                          <h4 className="text-base font-medium mb-1">Recommended next step</h4>
                          <p className="text-muted-foreground">{recommendation.nextStep}</p>
                        </div>
                        <div>
                          <h4 className="text-base font-medium mb-1">How Protecht can support</h4>
                          <p className="text-muted-foreground">{recommendation.support}</p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </section>

        <section className="mb-16 border-y border-border py-8" aria-labelledby="timeline-heading">
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
            <Calendar className="w-10 h-10 text-accent flex-shrink-0" aria-hidden="true" />
            <div className="flex-1 space-y-4">
              <h2 id="timeline-heading" className="text-4xl font-medium">Your Provision 29 reporting timeline</h2>
              {timelineMessages.map((message, index) => (
                <p key={message} className={index === timelineMessages.length - 1 && timeline ? 'text-base text-muted-foreground' : ''}>
                  {message}
                </p>
              ))}
              {timelineDetailsLink}
            </div>
          </div>
        </section>

        {actions}

        <p className="mt-10 text-base text-muted-foreground">{RESULTS_DISCLAIMER_AND_SOURCES}</p>
      </div>
    </div>
  );
};