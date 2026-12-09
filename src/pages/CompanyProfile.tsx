import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAssessment } from '@/context/AssessmentContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowRight } from 'lucide-react';
import { CircularProgress } from '@/components/CircularProgress';
import { sections } from '@/data/questions';
import { getMaturityLevel } from '@/utils/scoring';
import { buildLeadPayload, getFirstIncompleteSection, getProfileValidationErrors, LEAD_SUBMISSION_KEY, shouldSubmitLead } from '@/utils/leadSubmission';
import { supabase } from '@/integrations/supabase/client';

const financialYearEndMonths = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December', 'Not sure',
];

const CompanyProfile = () => {
  const navigate = useNavigate();
  const { state, setCompanyProfile, getTotalScore, getSectionScore } = useAssessment();
  const percentage = getTotalScore();
  const maturity = getMaturityLevel(percentage);
  const firstIncompleteSection = getFirstIncompleteSection(state.answers);
  const isEditing = localStorage.getItem(LEAD_SUBMISSION_KEY) === state.assessmentId;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    companyName: state.companyProfile?.companyName || '',
    industry: state.companyProfile?.industry || '',
    companySize: state.companyProfile?.companySize || '',
    financialYearEnd: state.companyProfile?.financialYearEnd || '',
    currentMaturity: state.companyProfile?.currentMaturity || '',
    jobTitle: state.companyProfile?.jobTitle || '',
    email: state.companyProfile?.email || '',
    phone: state.companyProfile?.phone || '',
    contactConsent: state.companyProfile?.contactConsent ?? false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const clearFieldError = (field: string) => {
    setErrors(prev => (prev[field] ? { ...prev, [field]: '' } : prev));
  };

  const validate = () => {
    const newErrors = getProfileValidationErrors(formData);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || firstIncompleteSection !== null || !validate()) return;
    setIsSubmitting(true);
    const profile = {
        ...formData,
        companyName: formData.companyName.trim(),
        jobTitle: formData.jobTitle.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
    };
    setCompanyProfile(profile);
    let submissionFailed = false;
    const submittedAssessmentId = localStorage.getItem(LEAD_SUBMISSION_KEY);
    if (isEditing || shouldSubmitLead(state.answers, state.assessmentId, submittedAssessmentId)) {
      if (!isEditing) {
        // Claim this assessment before sending, including when delivery fails.
        localStorage.setItem(LEAD_SUBMISSION_KEY, state.assessmentId);
      }
      try {
        const sectionScores = sections.map(section => ({
          name: section.name,
          score: getSectionScore(section.id),
          percentage: Math.round((getSectionScore(section.id) / 20) * 100),
        }));
        const payload = buildLeadPayload(
          { ...state, companyProfile: profile },
          percentage,
          maturity.name,
          sectionScores,
          undefined,
          isEditing,
        );
        const { error } = await supabase.functions.invoke('submit-lead', { body: payload });
        submissionFailed = Boolean(error);
      } catch {
        submissionFailed = true;
      }
    }
    navigate('/results', { state: { submissionFailed } });
  };

  if (firstIncompleteSection !== null) {
    return <Navigate to={`/assessment/section/${firstIncompleteSection}`} replace />;
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6">
      <div className="container max-sm:px-0 mx-auto max-w-3xl">
        {isEditing ? (
          <Link to="/results" className="text-link text-base inline-block mb-8">Back to results</Link>
        ) : (
          <section className="mb-12" aria-labelledby="score-preview-heading">
            <h1 id="score-preview-heading" className="text-4xl font-medium mb-8 text-center">Your Provision 29 readiness score</h1>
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
            <p className="text-base mb-4">Enter your details below to unlock your full results:</p>
            <ul className="list-disc pl-6 space-y-2 text-base text-muted-foreground">
              <li>Your score for each of the five domains</li>
              <li>Your priority areas, with why each matters and the recommended next step</li>
              <li>Your Provision 29 reporting timeline, based on your year-end</li>
              <li>A downloadable PDF of your results</li>
            </ul>
          </section>
        )}
        <div className="card-surface">
          {isEditing ? (
            <>
              <h1 className="text-4xl font-medium mb-2">Update your details</h1>
              <p className="text-muted-foreground mb-8">Changes will update your results and the reporting timeline.</p>
            </>
          ) : (
            <>
              <h2 className="text-4xl font-medium mb-2">Unlock your full results</h2>
              <p className="text-muted-foreground mb-8">
                Tell us about your organisation so we can tailor your results.
              </p>
            </>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name *</Label>
                <Input
                  id="companyName"
                  placeholder="Your Organisation"
                  maxLength={200}
                  value={formData.companyName}
                  onChange={(e) => {
                    setFormData({ ...formData, companyName: e.target.value });
                    clearFieldError('companyName');
                  }}
                  className={errors.companyName ? 'border-error' : ''}
                />
                {errors.companyName && (
                  <p className="text-[15px] text-error">{errors.companyName}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="industry">Industry Sector *</Label>
                <Select
                  value={formData.industry}
                  onValueChange={(value) => {
                    setFormData({ ...formData, industry: value });
                    clearFieldError('industry');
                  }}
                >
                  <SelectTrigger id="industry" className={errors.industry ? 'border-error' : ''}>
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="financial-services">Financial Services</SelectItem>
                    <SelectItem value="insurance">Insurance</SelectItem>
                    <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    <SelectItem value="retail">Retail</SelectItem>
                    <SelectItem value="energy">Energy & Utilities</SelectItem>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                {errors.industry && (
                  <p className="text-[15px] text-error">{errors.industry}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="companySize">Company Size *</Label>
                <Select
                  value={formData.companySize}
                  onValueChange={(value) => {
                    setFormData({ ...formData, companySize: value });
                    clearFieldError('companySize');
                  }}
                >
                  <SelectTrigger id="companySize" className={errors.companySize ? 'border-error' : ''}>
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-49">1-49 employees</SelectItem>
                    <SelectItem value="50-249">50-249 employees</SelectItem>
                    <SelectItem value="250-999">250-999 employees</SelectItem>
                    <SelectItem value="1000-4999">1,000-4,999 employees</SelectItem>
                    <SelectItem value="5000-9999">5,000-9,999 employees</SelectItem>
                    <SelectItem value="10000+">10,000+ employees</SelectItem>
                  </SelectContent>
                </Select>
                {errors.companySize && (
                  <p className="text-[15px] text-error">{errors.companySize}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="financialYearEnd">Financial Year-End *</Label>
                <Select
                  value={formData.financialYearEnd}
                  onValueChange={(value) => {
                    setFormData({ ...formData, financialYearEnd: value });
                    clearFieldError('financialYearEnd');
                  }}
                >
                  <SelectTrigger
                    id="financialYearEnd"
                    aria-invalid={Boolean(errors.financialYearEnd)}
                    aria-describedby={errors.financialYearEnd ? 'financialYearEnd-error' : undefined}
                    className={errors.financialYearEnd ? 'border-error' : ''}
                  >
                    <SelectValue placeholder="Select month" />
                  </SelectTrigger>
                  <SelectContent>
                    {financialYearEndMonths.map(month => (
                      <SelectItem key={month} value={month}>{month}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.financialYearEnd && (
                  <p id="financialYearEnd-error" role="alert" className="text-[15px] text-error">{errors.financialYearEnd}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="currentMaturity">Current GRC Maturity *</Label>
                <Select
                  value={formData.currentMaturity}
                  onValueChange={(value) => {
                    setFormData({ ...formData, currentMaturity: value });
                    clearFieldError('currentMaturity');
                  }}
                >
                  <SelectTrigger id="currentMaturity" className={errors.currentMaturity ? 'border-error' : ''}>
                    <SelectValue placeholder="Select maturity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="just-starting">Just starting</SelectItem>
                    <SelectItem value="basic-controls">Basic controls in place</SelectItem>
                    <SelectItem value="structured-framework">Structured framework</SelectItem>
                    <SelectItem value="mature-optimised">Mature & optimised</SelectItem>
                  </SelectContent>
                </Select>
                {errors.currentMaturity && (
                  <p className="text-[15px] text-error">{errors.currentMaturity}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="jobTitle">Job Title (Optional)</Label>
                <Input
                  id="jobTitle"
                  placeholder="e.g. Head of Risk"
                  maxLength={150}
                  value={formData.jobTitle}
                  onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@company.com"
                  maxLength={254}
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    clearFieldError('email');
                  }}
                  className={errors.email ? 'border-error' : ''}
                />
                {errors.email && (
                  <p className="text-[15px] text-error">{errors.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number (Optional)</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+44 20 1234 5678"
                  maxLength={50}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <p className="text-base text-muted-foreground">
              We use these details to show your results and to send them to the assessment team. See our{' '}
              <Link to="/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-link">Privacy Policy</Link>.
            </p>

            <div className="flex items-start gap-3">
              <Checkbox
                id="contactConsent"
                checked={formData.contactConsent}
                onCheckedChange={(checked) => setFormData({ ...formData, contactConsent: checked === true })}
                className="mt-1"
              />
              <Label htmlFor="contactConsent" className="text-base font-normal leading-relaxed cursor-pointer">
                I am happy for Zia Rezvi (Accelerated Growth Consulting) and Protecht Group to contact me about my results.
              </Label>
            </div>

            <div className="flex justify-end pt-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                size="lg"
                className="w-full sm:w-auto"
              >
                <span>{isEditing ? 'Save changes' : 'See my full results'}</span>
                <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CompanyProfile;
