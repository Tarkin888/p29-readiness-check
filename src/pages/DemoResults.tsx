import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ResultsDashboard } from '@/components/ResultsDashboard';
import { useAssessment } from '@/context/AssessmentContext';
import { getDemoReturnDestination } from '@/utils/leadSubmission';
import { getMaturityLevel, getPriorityGaps } from '@/utils/scoring';
import type { DomainScore } from '@/utils/scoring';
import { getReportingTimeline } from '@/utils/reportingTimeline';
import { AlertTriangle, ArrowLeft, ArrowRight } from 'lucide-react';

const demoSectionScores: DomainScore[] = [
  { name: 'Risk Governance Framework', score: 12, percentage: 60 },
  { name: 'Material Controls Identification', score: 14, percentage: 70 },
  { name: 'Monitoring & Testing', score: 11, percentage: 55 },
  { name: 'Board Oversight', score: 15, percentage: 75 },
  { name: 'Audit Committee Engagement', score: 13, percentage: 65 },
];

const demoPercentage = 65;

const DemoResults = () => {
  const { state } = useAssessment();
  const maturity = getMaturityLevel(demoPercentage);
  const priorityGaps = getPriorityGaps(demoSectionScores);
  const timeline = getReportingTimeline('Not sure');
  const returnDestination = getDemoReturnDestination(state);

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-demo-banner text-demo-banner-foreground py-3 px-6 text-center font-semibold">
        <AlertTriangle className="inline-block w-5 h-5 mr-2 -mt-1" aria-hidden="true" />
        Demo Results - Sample Data for Illustration Purposes Only
      </div>

      <ResultsDashboard
        percentage={demoPercentage}
        maturity={maturity}
        sectionScores={demoSectionScores}
        priorityGaps={priorityGaps}
        timeline={timeline}
        actions={
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              asChild
              className="w-full sm:w-auto h-auto min-h-12 py-4 px-6 sm:px-8 text-base bg-accent hover:bg-accent/90"
            >
              <Link to="/">
                <span>Start your own assessment</span>
                <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="w-full sm:w-auto h-auto min-h-12 py-4 px-6 sm:px-8 text-base"
            >
              <Link to={returnDestination}>
                <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Return to Assessment</span>
              </Link>
            </Button>
          </div>
        }
      />
    </div>
  );
};

export default DemoResults;
