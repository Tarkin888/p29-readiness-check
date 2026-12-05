import { useState } from 'react';
import * as AlertDialog from '@radix-ui/react-alert-dialog';
import { Button } from '@/components/ui/button';
import { Shield, BarChart3, Calendar, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAssessment } from '@/context/AssessmentContext';
import { getResumeDestination } from '@/utils/leadSubmission';

const Landing = () => {
  const navigate = useNavigate();
  const { state, getCompletionPercentage, clearAssessment } = useAssessment();
  const [showClearDialog, setShowClearDialog] = useState(false);
  const hasExistingData = state.companyProfile !== null || Object.keys(state.answers).length > 0;
  const completionPercentage = getCompletionPercentage();

  const handleConfirmStartNew = () => {
    clearAssessment();
    setShowClearDialog(false);
    navigate('/assessment/profile');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="gradient-hero py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/15 text-primary rounded-full text-sm font-semibold mb-6">
              Provision 29 now in force - first declarations in 2027
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-balance">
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
                    onClick={() => navigate(getResumeDestination(state))}
                    className="w-full sm:w-auto h-auto text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 bg-accent hover:bg-accent/90 shadow-lg hover:shadow-xl transition-all"
                  >
                    <span>Resume Assessment ({completionPercentage}% Complete)</span>
                    <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    onClick={() => setShowClearDialog(true)}
                    className="w-full sm:w-auto h-auto text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 border-2"
                  >
                    Start New Assessment
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Starting a new assessment will clear your current progress
                </p>
                <AlertDialog.Root open={showClearDialog} onOpenChange={setShowClearDialog}>
                  <AlertDialog.Portal>
                    <AlertDialog.Overlay className="fixed inset-0 z-50 bg-foreground/50" />
                    <AlertDialog.Content
                      aria-describedby="start-new-assessment-description"
                      className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-card p-6 shadow-xl focus:outline-none"
                    >
                      <AlertDialog.Title className="text-xl font-bold text-foreground">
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
              <Button 
                size="lg" 
                onClick={() => navigate('/assessment/profile')}
                className="w-full sm:w-auto h-auto text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 bg-accent hover:bg-accent/90 shadow-lg hover:shadow-xl transition-all"
              >
                <span>Start Free Assessment</span>
                <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">What You Will Discover</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-xl p-6 hover:border-accent hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Material Controls Gap Analysis</h3>
              <p className="text-muted-foreground">
                See how well your material controls are defined, linked to your principal risks and evidenced. Protecht's Provision 29 control library and risk-control mapping can help you document the controls your board decides are material.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 hover:border-accent hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Board Readiness Score</h3>
              <p className="text-muted-foreground">
                Test whether your board can explain how it reached its conclusion on material controls. Protecht's board reporting can bring together the evidence and assurance behind the declaration.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 hover:border-accent hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Declaration Cycle Roadmap</h3>
              <p className="text-muted-foreground">
                Prepare for this year's declaration and the next. Protecht's testing workflows across the three lines can capture the year-round monitoring evidence that supports the board's conclusion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 px-6 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap justify-center items-stretch gap-4 lg:gap-6 text-center">
            <div className="px-5 py-3 bg-card rounded-lg border border-border flex items-center justify-center">
              <span className="text-sm font-semibold">About 10 minutes</span>
            </div>
            <div className="px-5 py-3 bg-card rounded-lg border border-border flex items-center justify-center">
              <span className="text-sm font-semibold">Aligned to the 2024 Code and FRC guidance (November 2026)</span>
            </div>
            <div className="px-5 py-3 bg-card rounded-lg border border-border flex items-center justify-center">
              <span className="text-sm font-semibold">Developed by Zia Rezvi ACMA CGMA</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-lg font-semibold text-foreground mb-4">
              Protecht + Zia Rezvi: Achieving Confidence for Your Provision 29 Declaration
            </p>
            <p className="text-muted-foreground mb-4 flex flex-col xl:flex-row items-center justify-center gap-x-2 gap-y-1">
              <span>Assessment developed by Zia Rezvi ACMA CGMA, Accelerated Growth Consulting Ltd</span>
              <span className="hidden xl:inline" aria-hidden="true">|</span>
              <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                <a href="mailto:zrezvi@gmail.com" className="hover:text-primary transition-colors">zrezvi@gmail.com</a>
                <span aria-hidden="true">|</span>
                <a href="https://www.linkedin.com/in/ziarezv/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">LinkedIn</a>
              </span>
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              This is a self-assessment for guidance only. It is not legal advice and does not confirm compliance with the UK Corporate Governance Code. Protecht ERM is a product of Protecht Group.
            </p>
            <p className="text-sm text-muted-foreground mb-4">© 2026 Accelerated Growth Consulting Ltd</p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3 sm:gap-6 text-sm text-muted-foreground">
              <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <span className="hidden sm:inline" aria-hidden="true">|</span>
              <Link to="/about-assessment" className="hover:text-primary transition-colors">About This Assessment</Link>
              <span className="hidden sm:inline" aria-hidden="true">|</span>
              <Link to="/demo-results" className="hover:text-primary transition-colors">View Demo Results</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
