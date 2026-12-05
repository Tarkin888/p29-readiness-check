import type { AssessmentState } from '../context/AssessmentContext';
import { sections } from '../data/questions';
import type { DomainScore } from './scoring';

export const LEAD_SUBMISSION_KEY = 'p29_lead_submitted_assessment_id';

export const hasCompletedAssessment = (answers: AssessmentState['answers']): boolean =>
  sections.every(section => section.questions.every(question => answers[question.id] !== undefined));

export const getFirstIncompleteSection = (answers: AssessmentState['answers']): number | null => {
  const incomplete = sections.find(section =>
    section.questions.some(question => answers[question.id] === undefined),
  );
  return incomplete ? incomplete.id : null;
};

export const getResumeDestination = (state: AssessmentState): string => {
  if (!state.companyProfile) return '/assessment/profile';
  if (hasCompletedAssessment(state.answers)) return '/results';
  return `/assessment/section/${state.currentSection}`;
};

export const getDemoReturnDestination = (state: AssessmentState): string => {
  const hasSavedProgress = state.companyProfile !== null || Object.keys(state.answers).length > 0;
  if (!hasSavedProgress) return '/';
  if (hasCompletedAssessment(state.answers)) return '/results';
  const firstIncompleteSection = getFirstIncompleteSection(state.answers);
  return firstIncompleteSection !== null ? `/assessment/section/${firstIncompleteSection}` : '/results';
};

export const shouldSubmitLead = (
  answers: AssessmentState['answers'],
  assessmentId: string,
  submittedAssessmentId: string | null,
): boolean => hasCompletedAssessment(answers) && submittedAssessmentId !== assessmentId;

export const buildLeadPayload = (
  state: AssessmentState,
  totalScore: number,
  maturityLevel: string,
  sectionScores: DomainScore[],
  completedAt = new Date().toISOString(),
) => {
  const profile = state.companyProfile;
  if (!profile) throw new Error('A company profile is required');

  return {
    assessment_id: state.assessmentId,
    company_name: profile.companyName.trim(),
    industry: profile.industry,
    company_size: profile.companySize,
    financial_year_end: profile.financialYearEnd || 'Not sure',
    current_grc_maturity: profile.currentMaturity,
    job_title: profile.jobTitle?.trim() || null,
    email: profile.email.trim(),
    phone: profile.phone?.trim() || null,
    contact_consent: profile.contactConsent ?? false,
    total_score: totalScore,
    percentage: totalScore,
    maturity_level: maturityLevel,
    risk_governance_score: sectionScores[0]?.score ?? 0,
    material_controls_score: sectionScores[1]?.score ?? 0,
    monitoring_testing_score: sectionScores[2]?.score ?? 0,
    board_oversight_score: sectionScores[3]?.score ?? 0,
    audit_committee_score: sectionScores[4]?.score ?? 0,
    completed_at: completedAt,
  };
};
