import { Button } from '@/components/ui/button';
import { ArrowLeft, Shield, BarChart3, CheckCircle, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AboutAssessment = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    const historyIndex = window.history.state?.idx;
    if (typeof historyIndex === 'number' && historyIndex > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-4xl py-12 px-4 sm:px-6">
        <Button 
          variant="ghost" 
          onClick={handleBack}
          className="mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <h1 className="text-4xl font-medium mb-4">About This Assessment</h1>
        <p className="text-xl text-muted-foreground mb-12">
          Understanding your Provision 29 readiness in about 10 minutes
        </p>

        <div className="space-y-12">
          {/* What is Provision 29 */}
          <section className="space-y-4">
            <h2 className="text-4xl font-medium flex items-center gap-3">
              <Shield className="w-6 h-6 text-accent" />
              What is Provision 29?
            </h2>
            <p className="text-muted-foreground">
              Provision 29 of the UK Corporate Governance Code 2024 asks the board to monitor the company's risk management and internal control framework and, at least annually, to review its effectiveness. For financial years beginning on or after 1 January 2026, the annual report should include:
            </p>
            <ol className="list-decimal list-outside pl-6 text-muted-foreground space-y-2">
              <li>a description of how the board has monitored and reviewed the effectiveness of the framework;</li>
              <li>a declaration of whether the company's material controls were effective as at the balance sheet date; and</li>
              <li>a description of any material controls that were not effective at that date, the action taken or proposed to improve them, and progress on any issues previously reported.</li>
            </ol>
            <p className="text-muted-foreground">
              The Code applies on a 'comply or explain' basis to companies in the commercial companies category (and the closed-ended investment funds category) of the UK Listing Rules. The first declarations appear in annual reports published from early 2027, and the cycle then repeats every year.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-4xl font-medium">What the FRC has said</h2>
            <ul className="list-disc list-outside pl-6 text-muted-foreground space-y-2">
              <li>The board decides which controls are material. The FRC does not prescribe a definition or a number, although it reports that most companies it has engaged with identify between 30 and 50.</li>
              <li>The FRC will not provide wording for the declaration, and expects reporting to be concise - around two pages.</li>
              <li>External assurance over material controls is a decision for the board, not a Code requirement.</li>
              <li>The external auditor does not give an opinion on the Provision 29 statement.</li>
              <li>The FRC expects material cyber controls to be considered within Provision 29 reporting.</li>
              <li>Reporting should be company-specific and explain how the assessment was done, what assurance the board obtained, where challenge was applied and how the conclusion was reached.</li>
            </ul>
            <p className="text-[15px] text-muted-foreground">
              Sources: FRC Provision 29 Mythbusters (January, June and September 2026); FRC Annual Review of Corporate Governance Reporting (November 2026); FRC, Beyond the declaration (2 December 2026). Content last reviewed: 6 December 2026.
            </p>
          </section>

          {/* Assessment Methodology */}
          <section className="space-y-4">
            <h2 className="text-4xl font-medium flex items-center gap-3">
              <BarChart3 className="w-6 h-6 text-accent" />
              Assessment Methodology
            </h2>
            <p className="text-muted-foreground">
              This assessment was developed by Zia Rezvi ACMA CGMA of Accelerated Growth Consulting Ltd, drawing on more than 35 years in audit, risk, controls and governance, including delivering a 16-month FTSE 100 material controls programme. It is aligned to the UK Corporate Governance Code 2024 and FRC guidance published up to December 2026. It evaluates your organisation across five governance domains:
            </p>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div className="card-surface">
                <h3 className="text-[26px] font-medium mb-2">1. Risk Governance Framework</h3>
                <p className="text-[15px] text-muted-foreground">Framework ownership, principal risks (including cyber), risk appetite and alignment to recognised standards</p>
              </div>
              <div className="card-surface">
                <h3 className="text-[26px] font-medium mb-2">2. Material Controls Identification</h3>
                <p className="text-[15px] text-muted-foreground">Definition, selection, scope (including fraud, third-party and non-financial reporting) and approval of material controls, and their link to principal risks</p>
              </div>
              <div className="card-surface">
                <h3 className="text-[26px] font-medium mb-2">3. Monitoring & Testing</h3>
                <p className="text-[15px] text-muted-foreground">Year-round assessment of material controls, evidence and handling of ineffective controls</p>
              </div>
              <div className="card-surface">
                <h3 className="text-[26px] font-medium mb-2">4. Board Oversight</h3>
                <p className="text-[15px] text-muted-foreground">Board reporting, understanding of the declaration, how the board reaches its conclusion and how it will explain that conclusion in the annual report</p>
              </div>
              <div className="card-surface md:col-span-2">
                <h3 className="text-[26px] font-medium mb-2">5. Audit Committee Engagement</h3>
                <p className="text-[15px] text-muted-foreground">Committee remit, review cycle, deficiencies and remediation, and preparation for the declaration</p>
              </div>
            </div>
          </section>

          {/* Maturity Levels */}
          <section className="space-y-4">
            <h2 className="text-4xl font-medium flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-accent" />
              Maturity Levels
            </h2>
            <p className="text-muted-foreground">
              Your responses are scored and mapped to one of five maturity levels:
            </p>
            <div className="space-y-3 mt-4">
              <div className="card-surface flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-[hsl(var(--maturity-initial))]"></div>
                <div>
                  <span className="font-semibold">Initial (0-20%)</span>{' '}
                  <span className="text-muted-foreground">- Foundations not yet in place</span>
                </div>
              </div>
              <div className="card-surface flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-[hsl(var(--maturity-developing))]"></div>
                <div>
                  <span className="font-semibold">Developing (21-40%)</span>{' '}
                  <span className="text-muted-foreground">- Basic processes in place, significant gaps remain</span>
                </div>
              </div>
              <div className="card-surface flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-[hsl(var(--maturity-defined))]"></div>
                <div>
                  <span className="font-semibold">Defined (41-60%)</span>{' '}
                  <span className="text-muted-foreground">- Documented processes, gaps in evidence or board reporting</span>
                </div>
              </div>
              <div className="card-surface flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-[hsl(var(--maturity-managed))]"></div>
                <div>
                  <span className="font-semibold">Managed (61-80%)</span>{' '}
                  <span className="text-muted-foreground">- Well-evidenced processes, declaration process being tested</span>
                </div>
              </div>
              <div className="card-surface flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-[hsl(var(--maturity-optimised))]"></div>
                <div>
                  <span className="font-semibold">Optimised (81-100%)</span>{' '}
                  <span className="text-muted-foreground">- Embedded, evidenced and sustained across declaration cycles</span>
                </div>
              </div>
            </div>
          </section>

          {/* Who Should Take This */}
          <section className="space-y-4">
            <h2 className="text-4xl font-medium flex items-center gap-3">
              <Users className="w-6 h-6 text-accent" />
              Who Should Take This Assessment?
            </h2>
            <p className="text-muted-foreground">
              This assessment is designed for senior leaders responsible for governance and compliance:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-4">
              <li>Chief Financial Officers (CFOs)</li>
              <li>Chief Risk Officers (CROs)</li>
              <li>Heads of Internal Audit</li>
              <li>Audit Committee Members</li>
              <li>Company Secretaries</li>
              <li>Governance, Risk & Compliance (GRC) Leaders</li>
            </ul>
          </section>

          {/* CTA */}
          <div className="bg-secondary rounded-[10px] p-8 text-center">
            <h3 className="text-[26px] font-medium mb-4">Ready to assess your Provision 29 readiness?</h3>
            <Button 
              size="lg"
              onClick={() => navigate('/assessment/section/1')}
              className="w-full sm:w-auto"
            >
              Start Assessment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutAssessment;