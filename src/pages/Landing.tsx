import { useState } from 'react';
import * as AlertDialog from '@radix-ui/react-alert-dialog';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CalendarCheck,
  ExternalLink,
  FileSearch,
  Layers,
  Route,
  Shield,
  Timer,
  UserCheck,
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAssessment } from '@/context/AssessmentContext';
import { getResumeDestination } from '@/utils/leadSubmission';

const differences = [
  {
    icon: Timer,
    tile: 'bg-pastel-teal',
    heading: 'Scored in about 10 minutes',
    body: '25 questions across five domains give you an overall readiness level and a score for each domain, straight away.',
  },
  {
    icon: CalendarCheck,
    tile: 'bg-pastel-peach',
    heading: 'Up to date to December 2026',
    body: "Built on the 2024 Code, the FRC's 2026 Mythbusters, its November 2026 Annual Review and its December 2026 guidance.",
  },
  {
    icon: Layers,
    tile: 'bg-pastel-indigo',
    heading: 'All three parts of the declaration',
    body: 'Tests how the board monitors and reviews the framework, how it concludes on material controls, and how it would report any that are not effective.',
  },
  {
    icon: FileSearch,
    tile: 'bg-pastel-teal',
    heading: 'Evidence, not league tables',
    body: 'No unverifiable peer rankings. Every figure we quote is sourced and dated.',
  },
  {
    icon: Route,
    tile: 'bg-pastel-peach',
    heading: 'From gap to next step',
    body: 'Each priority area explains why it matters for Provision 29, what to do next and how Protecht can support.',
  },
  {
    icon: UserCheck,
    tile: 'bg-pastel-indigo',
    heading: 'Designed by a practitioner',
    body: 'Built by Zia Rezvi ACMA CGMA, who delivered a 16-month FTSE 100 material controls programme.',
  },
];

const domains = [
  {
    name: 'Risk Governance Framework',
    description: 'Framework ownership, principal risks including cyber, and risk appetite',
  },
  {
    name: 'Material Controls Identification',
    description: 'How material controls are defined, scoped, linked to principal risks and approved',
  },
  {
    name: 'Monitoring & Testing',
    description: 'Year-round testing, evidence and the handling of ineffective controls',
  },
  {
    name: 'Board Oversight',
    description: 'How the board reaches, documents and explains its conclusion',
  },
  {
    name: 'Audit Committee Engagement',
    description: 'Committee remit, deficiencies and remediation, and readiness for the declaration',
  },
];

const evidence = [
  {
    figure: '92 of 100',
    text: 'companies reviewed by the FRC reported some form of Provision 29 preparation',
    source: 'FRC, Annual Review of Corporate Governance Reporting, November 2026, pp. 3 and 37',
  },
  {
    figure: '33%',
    text: 'of FTSE 350 annual reports reviewed gave or confirmed a material controls definition',
    source: 'EY, Provision 29: The final stretch, June 2026, p.11. Review of 100+ FTSE 350 reports; counts disclosed criteria too.',
  },
];

const Landing = () => {
  const navigate = useNavigate();
  const { state, getCompletionPercentage, clearAssessment } = useAssessment();
  const [showClearDialog, setShowClearDialog] = useState(false);
  const hasExistingData = state.companyProfile !== null || Object.keys(state.answers).length > 0;
  const completionPercentage = getCompletionPercentage();
  const primaryButtonLabel = hasExistingData
    ? `Resume Assessment (${completionPercentage}% Complete)`
    : 'Start Free Assessment';

  const handleConfirmStartNew = () => {
    clearAssessment();
    setShowClearDialog(false);
    navigate('/assessment/section/1');
  };

  const handleStart = () => {
    navigate(hasExistingData ? getResumeDestination(state) : '/assessment/section/1');
  };

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-background py-20 px-4 sm:px-6">
        <div className="container max-sm:px-0 mx-auto max-w-6xl">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-[50px] bg-pastel-indigo px-4 py-2 text-foreground text-[15px] font-semibold mb-6">
              Provision 29 now in force - first declarations in 2027
            </div>

            <h1 className="text-[36px] md:text-[52px] font-medium mb-6 text-balance">
              Is Your Organisation Ready for Its First Provision 29 Declaration?
            </h1>

            <p className="text-xl text-muted-foreground mb-8 text-balance">
              Assess your material controls framework in about 10 minutes. Get an instant readiness score, gap analysis and next steps for your declaration.
            </p>

            {hasExistingData ? (
              <div className="flex flex-col gap-4 items-center">
                <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
                  <Button
                    size="lg"
                    onClick={handleStart}
                    className="w-full sm:w-auto text-base transition-colors"
                  >
                    <span>{primaryButtonLabel}</span>
                    <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => setShowClearDialog(true)}
                    className="w-full sm:w-auto text-base"
                  >
                    Start New Assessment
                  </Button>
                </div>
                <p className="text-[15px] text-muted-foreground">
                  Starting a new assessment will clear your current progress
                </p>
                <AlertDialog.Root open={showClearDialog} onOpenChange={setShowClearDialog}>
                  <AlertDialog.Portal>
                    <AlertDialog.Overlay className="fixed inset-0 z-50 bg-foreground/50" />
                    <AlertDialog.Content
                      aria-describedby="start-new-assessment-description"
                      className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-[10px] border border-border bg-card p-6 shadow-card focus:outline-none"
                    >
                      <AlertDialog.Title className="text-xl font-medium text-foreground">
                        Start a new assessment?
                      </AlertDialog.Title>
                      <AlertDialog.Description
                        id="start-new-assessment-description"
                        className="mt-3 text-base text-muted-foreground"
                      >
                        This will clear your current answers and results from this device.
                      </AlertDialog.Description>
                      <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                        <AlertDialog.Cancel asChild>
                          <Button type="button" variant="outline" className="w-full sm:w-auto text-base">
                            Cancel
                          </Button>
                        </AlertDialog.Cancel>
                        <AlertDialog.Action asChild>
                          <Button type="button" onClick={handleConfirmStartNew} className="w-full sm:w-auto text-base">
                            Clear and start again
                          </Button>
                        </AlertDialog.Action>
                      </div>
                    </AlertDialog.Content>
                  </AlertDialog.Portal>
                </AlertDialog.Root>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
                <Button
                  size="lg"
                  onClick={handleStart}
                  className="w-full sm:w-auto text-base transition-colors"
                >
                  <span>{primaryButtonLabel}</span>
                  <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </Button>
                <Button size="lg" variant="outline" asChild className="w-full sm:w-auto text-base">
                  <Link to="/demo-results">See a sample report</Link>
                </Button>
              </div>
            )}

            <p className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 text-[15px] text-muted-foreground">
              {!hasExistingData && (
                <>
                  <span>No sign-up needed to start</span>
                  <span className="hidden sm:inline" aria-hidden="true">|</span>
                </>
              )}
              <span>Your answers stay in your browser until you choose to submit</span>
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6" aria-labelledby="difference-heading">
        <div className="container max-sm:px-0 mx-auto max-w-6xl">
          <h2 id="difference-heading" className="text-4xl font-medium text-center mb-12">What makes this assessment different</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {differences.map(({ icon: Icon, tile, heading, body }) => (
              <article key={heading} className="card-surface">
                <div className={`w-12 h-12 rounded-[10px] ${tile} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-foreground" aria-hidden="true" />
                </div>
                <h3 className="text-[26px] font-medium mb-3">{heading}</h3>
                <p className="text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6" aria-labelledby="discover-heading">
        <div className="container max-sm:px-0 mx-auto max-w-6xl">
          <h2 id="discover-heading" className="text-4xl font-medium text-center mb-12">What You Will Discover</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card-surface">
              <div className="w-12 h-12 rounded-[10px] bg-pastel-teal flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-foreground" aria-hidden="true" />
              </div>
              <h3 className="text-[26px] font-medium mb-3">Material Controls Gap Analysis</h3>
              <p className="text-muted-foreground">
                See how well your material controls are defined, linked to your principal risks and evidenced. Protecht's Provision 29 control library and risk-control mapping can help you document the controls your board decides are material.
              </p>
            </div>

            <div className="card-surface">
              <div className="w-12 h-12 rounded-[10px] bg-pastel-peach flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-foreground" aria-hidden="true" />
              </div>
              <h3 className="text-[26px] font-medium mb-3">Board Readiness Score</h3>
              <p className="text-muted-foreground">
                Test whether your board can explain how it reached its conclusion on material controls. Protecht's board reporting can bring together the evidence and assurance behind the declaration.
              </p>
            </div>

            <div className="card-surface">
              <div className="w-12 h-12 rounded-[10px] bg-pastel-indigo flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-foreground" aria-hidden="true" />
              </div>
              <h3 className="text-[26px] font-medium mb-3">Declaration Cycle Roadmap</h3>
              <p className="text-muted-foreground">
                Prepare for this year's declaration and the next. Protecht's testing workflows across the three lines can capture the year-round monitoring evidence that supports the board's conclusion.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6" aria-labelledby="coverage-heading">
        <div className="container max-sm:px-0 mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 id="coverage-heading" className="text-4xl font-medium mb-4">What the assessment covers</h2>
            <p className="text-xl text-muted-foreground">25 questions across five governance domains.</p>
          </div>
          <ol className="grid md:grid-cols-2 gap-4">
            {domains.map((domain, index) => (
              <li key={domain.name} className="card-surface flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pastel-indigo text-base font-semibold text-foreground" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-[20px] font-medium mb-2">{domain.name}</h3>
                  <p className="text-base text-muted-foreground">{domain.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-secondary py-20 px-4 sm:px-6" aria-labelledby="evidence-heading">
        <div className="container max-sm:px-0 mx-auto max-w-6xl">
          <h2 id="evidence-heading" className="sr-only">Provision 29 preparation evidence</h2>
          <div className="grid md:grid-cols-2 gap-10 md:gap-16">
            {evidence.map((item) => (
              <article key={item.figure} className="text-center">
                <p className="text-5xl font-semibold text-foreground mb-4">{item.figure}</p>
                <p className="text-lg text-foreground mb-3">{item.text}</p>
                <p className="text-[15px] text-muted-foreground">{item.source}</p>
              </article>
            ))}
          </div>
          <div className="text-center mt-12">
            <h3 className="text-[26px] font-medium mb-6">Where does your board stand?</h3>
            <Button size="lg" onClick={handleStart} className="w-full sm:w-auto text-base">
              <span>{primaryButtonLabel}</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6" aria-labelledby="checklist-heading">
        <div className="container max-sm:px-0 mx-auto max-w-4xl">
          <div className="card-surface text-center">
            <h2 id="checklist-heading" className="text-4xl font-medium mb-4">Using Protecht's Provision 29 checklist?</h2>
            <p className="text-muted-foreground mb-6">Take this assessment alongside it to get a scored view of where to focus first.</p>
            <a
              href="https://www.protechtgroup.com/en-gb/guides/uk-corporate-governance-code-provision-29-checklist"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link inline-flex items-center gap-2"
            >
              <span>View Protecht's Provision 29 checklist</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 bg-secondary">
        <div className="container max-sm:px-0 mx-auto max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap justify-center items-stretch gap-4 lg:gap-6 text-center">
            <div className="px-5 py-3 bg-card rounded-[10px] border border-border flex items-center justify-center">
              <span className="text-[15px] font-semibold">About 10 minutes</span>
            </div>
            <div className="px-5 py-3 bg-card rounded-[10px] border border-border flex items-center justify-center">
              <span className="text-[15px] font-semibold">Aligned to the 2024 Code and FRC guidance (December 2026)</span>
            </div>
            <div className="px-5 py-3 bg-card rounded-[10px] border border-border flex items-center justify-center">
              <span className="text-[15px] font-semibold">Developed by Zia Rezvi ACMA CGMA</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
