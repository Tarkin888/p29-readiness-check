import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAssessment } from '@/context/AssessmentContext';
import { sections } from '@/data/questions';
import { Button } from '@/components/ui/button';
import { CircularProgress } from '@/components/CircularProgress';
import { getMaturityLevel, getPriorityGaps, getGapRecommendation } from '@/utils/scoring';
import { getReportingTimeline } from '@/utils/reportingTimeline';
import { buildLeadPayload, LEAD_SUBMISSION_KEY, shouldSubmitLead } from '@/utils/leadSubmission';
import { getReportingTimelineMessages, NO_PRIORITY_GAPS_MESSAGE, RESULTS_DISCLAIMER_AND_SOURCES } from '@/utils/resultsContent';
import { supabase } from '@/integrations/supabase/client';
import { Download, Calendar, ExternalLink, Mail } from 'lucide-react';

const Results = () => {
  const { state, getTotalScore, getSectionScore } = useAssessment();
  const [submissionFailed, setSubmissionFailed] = useState(false);
  const [isPreparingPdf, setIsPreparingPdf] = useState(false);
  const [pdfFailed, setPdfFailed] = useState(false);

  const percentage = getTotalScore();
  const maturity = getMaturityLevel(percentage);
  const sectionScores = sections.map(section => ({
    name: section.name,
    score: getSectionScore(section.id),
    percentage: Math.round((getSectionScore(section.id) / 20) * 100),
  }));
  const priorityGaps = getPriorityGaps(sectionScores);
  const timeline = getReportingTimeline(state.companyProfile?.financialYearEnd);
  const timelineMessages = getReportingTimelineMessages(timeline);

  useEffect(() => {
    if (!state.companyProfile || !shouldSubmitLead(
      state.answers,
      state.assessmentId,
      localStorage.getItem(LEAD_SUBMISSION_KEY),
    )) return;

    localStorage.setItem(LEAD_SUBMISSION_KEY, state.assessmentId);

    const submitLead = async () => {
      try {
        const payload = buildLeadPayload(state, percentage, maturity.name, sectionScores);
        const { error } = await supabase.functions.invoke('submit-lead', { body: payload });
        if (error) throw error;
      } catch (error) {
        console.error('Automatic lead submission failed:', error instanceof Error ? error.message : 'Unknown error');
        setSubmissionFailed(true);
      }
    };

    void submitLead();
  }, [state, percentage, maturity.name, sectionScores]);

  const handleDownloadPdf = async () => {
    if (!state.companyProfile) return;
    setPdfFailed(false);
    setIsPreparingPdf(true);
    try {
      const { downloadResultsPdf } = await import('@/utils/resultsPdf');
      downloadResultsPdf({
        companyName: state.companyProfile.companyName,
        percentage,
        maturity,
        sectionScores,
        priorityGaps,
        timeline,
      });
    } catch (error) {
      console.error('PDF generation failed:', error instanceof Error ? error.message : 'Unknown error');
      setPdfFailed(true);
    } finally {
      setIsPreparingPdf(false);
    }
  };

  if (!state.companyProfile) return <Navigate to="/assessment/profile" replace />;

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

        {submissionFailed && (
          <p role="alert" className="mb-10 rounded-lg border border-maturity-developing bg-maturity-developing-tint p-4 text-base text-foreground">
            Your results are available below, but we could not complete the automatic submission to the assessment team. You can still download your PDF.
          </p>
        )}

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
            <p className="text-base text-muted-foreground">{NO_PRIORITY_GAPS_MESSAGE}</p>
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
              {timelineMessages.map((message, index) => (
                <p key={message} className={index === timelineMessages.length - 1 && timeline ? 'text-base text-muted-foreground' : ''}>{message}</p>
              ))}
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            size="lg"
            onClick={handleDownloadPdf}
            disabled={isPreparingPdf}
            className="w-full h-auto min-h-12 py-4 whitespace-normal text-base"
          >
            <Download className="mr-2 w-5 h-5 flex-shrink-0" />
            {isPreparingPdf ? 'Preparing your PDF...' : 'Download your results (PDF)'}
          </Button>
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
        {pdfFailed && (
          <p role="alert" className="mt-4 text-base text-error">We could not create your PDF. Please try again.</p>
        )}
        <p className="mt-10 text-base text-muted-foreground">{RESULTS_DISCLAIMER_AND_SOURCES}</p>
      </div>
    </div>
  );
};

export default Results;
