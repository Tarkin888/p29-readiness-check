import { Navigate } from 'react-router-dom';
import { useAssessment } from '@/context/AssessmentContext';
import { sections } from '@/data/questions';
import { Button } from '@/components/ui/button';
import { CircularProgress } from '@/components/CircularProgress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { getMaturityLevel, getPriorityGaps, getGapRecommendation } from '@/utils/scoring';
import { getReportingTimeline, formatDeclarationDate } from '@/utils/reportingTimeline';
import { Download, Calendar, ExternalLink, Mail } from 'lucide-react';

const Results = () => {
  const { state, getTotalScore, getSectionScore } = useAssessment();

  if (!state.companyProfile) return <Navigate to="/assessment/profile" replace />;

  const percentage = getTotalScore();
  const maturity = getMaturityLevel(percentage);
  const sectionScores = sections.map(section => ({
    name: section.name,
    score: getSectionScore(section.id),
    percentage: Math.round((getSectionScore(section.id) / 20) * 100),
  }));
  const priorityGaps = getPriorityGaps(sectionScores);
  const timeline = getReportingTimeline(state.companyProfile.financialYearEnd);

  return (
    <div className="min-h-screen bg-background py-12 px-6">
      <div className="container mx-auto max-w-6xl">
        <section className="text-center mb-16" aria-labelledby="results-heading">
          <h1 id="results-heading" className="text-4xl font-bold mb-8">Your Provision 29 Readiness Score</h1>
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
            <p>Your overall readiness level is <span className={`font-semibold ${maturity.textColor}`}>{maturity.name}</span>.</p>
            <p className="mt-2">{maturity.description}</p>
          </div>
          <div className="max-w-3xl mx-auto mt-8">
            <h2 className="text-xl font-bold mb-3">Your next step</h2>
            <p className="text-base text-foreground leading-relaxed">{maturity.nextStep}</p>
          </div>
        </section>

        <section className="mb-16" aria-labelledby="breakdown-heading">
          <h2 id="breakdown-heading" className="text-2xl font-bold mb-6">Section Breakdown</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sectionScores.map(section => (
              <article key={section.name} className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold mb-3 text-base">{section.name}</h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-3xl font-bold text-primary">{section.score}</span>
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
          <h2 id="priorities-heading" className="text-2xl font-bold mb-4">Your Priority Areas</h2>
          {priorityGaps.length === 0 ? (
            <p className="text-base text-muted-foreground">No priority gaps identified. Focus on keeping your evidence current and sustaining the framework through each declaration cycle.</p>
          ) : (
            <>
              <p className="text-base text-muted-foreground mb-8">These areas have the most room for improvement. Each card explains why the area matters for Provision 29 and how Protecht can support it.</p>
              <div className="space-y-6">
                {priorityGaps.map((gap, index) => {
                  const recommendation = getGapRecommendation(gap.name, gap.percentage);
                  if (!recommendation) return null;
                  return (
                    <article key={gap.name} className="bg-card border border-border border-l-4 border-l-primary rounded-lg p-6">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                        <h3 className="text-xl font-bold">Priority {index + 1}: {gap.name}</h3>
                        <span className="px-3 py-1 bg-primary/10 text-primary text-base font-semibold rounded-full">{gap.percentage}%</span>
                      </div>
                      <div className="space-y-4 text-base">
                        <div>
                          <h4 className="text-base font-semibold mb-1">Why it matters</h4>
                          <p className="text-muted-foreground">{recommendation.whyItMatters}</p>
                        </div>
                        <div>
                          <h4 className="text-base font-semibold mb-1">Recommended next step</h4>
                          <p className="text-muted-foreground">{recommendation.nextStep}</p>
                        </div>
                        <div>
                          <h4 className="text-base font-semibold mb-1">How Protecht can support</h4>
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
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <Calendar className="w-10 h-10 text-primary flex-shrink-0" aria-hidden="true" />
            <div className="flex-1 space-y-4">
              <h2 id="timeline-heading" className="text-2xl font-bold">Your Provision 29 reporting timeline</h2>
              {timeline ? (
                <>
                  <p>Provision 29 applies to financial years beginning on or after 1 January 2026.</p>
                  <p>Your first declaration: as at {formatDeclarationDate(timeline.firstDeclaration)}, reported in the annual report for that year.</p>
                  {timeline.firstDeclarationPassed && (
                    <p>Your first declaration date has passed. Your next declaration will be as at {formatDeclarationDate(timeline.currentDeclaration)}.</p>
                  )}
                  <p className="text-base text-muted-foreground">Based on a year-end at the end of the selected month. Companies with 52- or 53-week years should check their own financial calendar.</p>
                </>
              ) : (
                <p>Provision 29 applies to financial years beginning on or after 1 January 2026. Companies with a 31 December year-end make their first declaration as at 31 December 2026, in annual reports published from early 2027. Other year-ends follow during 2027.</p>
              )}
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <span tabIndex={0} className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" aria-label="Download your results (PDF). Available shortly">
                  <Button size="lg" disabled className="w-full h-auto min-h-12 py-4 whitespace-normal text-base">
                    <Download className="mr-2 w-5 h-5 flex-shrink-0" />
                    Download your results (PDF)
                  </Button>
                </span>
              </TooltipTrigger>
              <TooltipContent>Available shortly</TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <Button size="lg" asChild className="h-auto min-h-12 py-4 whitespace-normal text-base bg-accent hover:bg-accent/90">
            <a href="https://www.protechtgroup.com/en-gb/" target="_blank" rel="noopener noreferrer">
              <Calendar className="mr-2 w-5 h-5 flex-shrink-0" />Book a Protecht demo
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild className="h-auto min-h-12 py-4 whitespace-normal text-base">
            <a href="https://www.protechtgroup.com/en-gb/uk-corporate-governance-code" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 w-5 h-5 flex-shrink-0" />Explore Protecht's UK Corporate Governance Code resources
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild className="h-auto min-h-12 py-4 whitespace-normal text-base">
            <a href="mailto:zrezvi@gmail.com?subject=Provision%2029%20readiness%20results">
              <Mail className="mr-2 w-5 h-5 flex-shrink-0" />Talk to Zia Rezvi about your results
            </a>
          </Button>
        </div>
        <p className="mt-10 text-base text-muted-foreground">This self-assessment is for guidance only. It is not legal advice and does not confirm compliance with the UK Corporate Governance Code. Sources: UK Corporate Governance Code 2024; FRC Provision 29 Mythbusters (January, June and September 2026); FRC Annual Review of Corporate Governance Reporting (November 2026).</p>
      </div>
    </div>
  );
};

export default Results;
