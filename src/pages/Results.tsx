import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAssessment } from '@/context/AssessmentContext';
import { sections } from '@/data/questions';
import { Button } from '@/components/ui/button';
import { ResultsDashboard } from '@/components/ResultsDashboard';
import { getMaturityLevel, getPriorityGaps } from '@/utils/scoring';
import { getReportingTimeline } from '@/utils/reportingTimeline';
import {
  getFirstIncompleteSection,
  hasValidProfile,
} from '@/utils/leadSubmission';
import { Download, Calendar, ExternalLink, Mail } from 'lucide-react';

const Results = () => {
  const { state, getTotalScore, getSectionScore } = useAssessment();
  const location = useLocation();
  const submissionFailed = location.state?.submissionFailed === true;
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
  const firstIncompleteSection = getFirstIncompleteSection(state.answers);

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

  if (firstIncompleteSection !== null) {
    return <Navigate to={`/assessment/section/${firstIncompleteSection}`} replace />;
  }
  if (!hasValidProfile(state.companyProfile)) return <Navigate to="/assessment/profile" replace />;

  return (
    <div className="min-h-screen bg-background">
      <ResultsDashboard
        percentage={percentage}
        maturity={maturity}
        sectionScores={sectionScores}
        priorityGaps={priorityGaps}
        timeline={timeline}
        timelineDetailsLink={<Link to="/assessment/profile" className="text-link text-base">Edit your details</Link>}
        alertBanner={
          submissionFailed ? (
            <p role="alert" className="mb-10 rounded-[10px] border border-maturity-developing bg-maturity-developing-tint p-4 text-base text-foreground">
              Your results are available below, but we could not complete the automatic submission to the assessment team. You can still download your PDF.
            </p>
          ) : null
        }
        actions={
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                size="lg"
                onClick={handleDownloadPdf}
                disabled={isPreparingPdf}
                className="w-full text-base"
              >
                <Download className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{isPreparingPdf ? 'Preparing your PDF...' : 'Download your results (PDF)'}</span>
              </Button>
              <Button size="lg" asChild className="w-full text-base">
                <a href="https://www.protechtgroup.com/en-gb/" target="_blank" rel="noopener noreferrer">
                  <Calendar className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Book a Protecht demo</span>
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="w-full text-base">
                <a href="https://www.protechtgroup.com/en-gb/uk-corporate-governance-code" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Explore Protecht's UK Corporate Governance Code resources</span>
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="w-full text-base">
                <a href="mailto:zrezvi@gmail.com?subject=Provision%2029%20readiness%20results">
                  <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Talk to Zia Rezvi about your results</span>
                </a>
              </Button>
            </div>
            {pdfFailed && (
              <p role="alert" className="mt-4 text-base text-error">We could not create your PDF. Please try again.</p>
            )}
          </>
        }
      />
    </div>
  );
};

export default Results;
