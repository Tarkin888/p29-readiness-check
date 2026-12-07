/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sections } from '../data/questions';
import {
  buildLeadPayload,
  getDemoReturnDestination,
  getFirstIncompleteSection,
  getResumeDestination,
  hasCompletedAssessment,
  hasValidProfile,
  getProfileValidationErrors,
  shouldSubmitLead,
} from './leadSubmission';
import type { AssessmentState } from '../context/AssessmentContext';

const allAnswers = Object.fromEntries(
  sections.flatMap(section => section.questions.map(question => [question.id, 3])),
);

const state: AssessmentState = {
  assessmentId: '0f7b328c-b849-4724-a83f-42dd16d1d84f',
  companyProfile: {
    companyName: 'Example Organisation',
    industry: 'technology',
    companySize: '250-999',
    financialYearEnd: 'March',
    currentMaturity: 'structured-framework',
    jobTitle: 'Head of Risk',
    email: 'risk@example.com',
    phone: '+44 20 1234 5678',
    contactConsent: true,
  },
  answers: allAnswers,
  currentSection: 5,
  completedSections: [1, 2, 3, 4, 5],
};

const sectionScores = sections.map(section => ({ name: section.name, score: 15, percentage: 75 }));

test('a lead is submitted only when all 25 questions are answered', () => {
  assert.equal(hasCompletedAssessment(allAnswers), true);
  assert.equal(hasCompletedAssessment({ ...allAnswers, q25: undefined }), false);
});

test('first incomplete section identifies the earliest section with a missing answer', () => {
  assert.equal(getFirstIncompleteSection({}), 1);
  const missingQ7 = { ...allAnswers };
  delete missingQ7.q7;
  assert.equal(getFirstIncompleteSection(missingQ7), 2);
  const missingQ25 = { ...allAnswers };
  delete missingQ25.q25;
  assert.equal(getFirstIncompleteSection(missingQ25), 5);
  assert.equal(getFirstIncompleteSection(allAnswers), null);
});

test('resume goes to the earliest unanswered section, then details or full results', () => {
  assert.equal(getResumeDestination(state), '/results');
  assert.equal(getResumeDestination({ ...state, companyProfile: null }), '/assessment/profile');
  const incompleteAnswers = { ...allAnswers };
  delete incompleteAnswers.q25;
  assert.equal(
    getResumeDestination({ ...state, answers: incompleteAnswers, currentSection: 3 }),
    '/assessment/section/5',
  );
  assert.equal(getResumeDestination({ ...state, companyProfile: null, answers: { q1: 3 }, currentSection: 5 }), '/assessment/section/1');
  assert.equal(getResumeDestination({ ...state, answers: {}, currentSection: 5 }), '/assessment/section/1');
  assert.equal(getResumeDestination({ ...state, companyProfile: { ...state.companyProfile, email: 'invalid' } as NonNullable<AssessmentState['companyProfile']> }), '/assessment/profile');
});

test('demo return destination goes to results when complete, first incomplete section in progress, and home with no progress', () => {
  assert.equal(getDemoReturnDestination(state), '/results');
  assert.equal(getDemoReturnDestination({ ...state, companyProfile: null }), '/assessment/profile');
  assert.equal(
    getDemoReturnDestination({ ...state, companyProfile: null, answers: {}, currentSection: 1, completedSections: [] }),
    '/',
  );
  const missingQ7 = { ...allAnswers };
  delete missingQ7.q7;
  assert.equal(
    getDemoReturnDestination({ ...state, answers: missingQ7, currentSection: 5 }),
    '/assessment/section/2',
  );
  assert.equal(
    getDemoReturnDestination({ ...state, answers: {}, currentSection: 1, completedSections: [] }),
    '/assessment/section/1',
  );
});

test('full results require all existing required profile fields, including year-end and a valid email', () => {
  const profile = state.companyProfile;
  assert.ok(profile);
  assert.equal(hasValidProfile(null), false);
  assert.equal(hasValidProfile(profile), true);
  for (const field of ['companyName', 'industry', 'companySize', 'financialYearEnd', 'currentMaturity', 'email']) {
    assert.equal(hasValidProfile({ ...profile, [field]: '' }), false, field);
  }
  assert.equal(hasValidProfile({ ...profile, companyName: 'AB' }), false);
  assert.equal(hasValidProfile({ ...profile, email: 'name@domain' }), false);
  assert.deepEqual(Object.keys(getProfileValidationErrors({ ...profile, financialYearEnd: '' })), ['financialYearEnd']);
});

test('optional fields and unticked contact consent do not prevent unlocking results', () => {
  const profile = state.companyProfile;
  assert.ok(profile);
  assert.equal(hasValidProfile({ ...profile, jobTitle: '', phone: '', contactConsent: false }), true);
});

test('saving edited details reuses the assessment id and marks the submission as an update', () => {
  assert.equal(shouldSubmitLead(allAnswers, state.assessmentId, state.assessmentId), false);
  const edited = { ...state, companyProfile: { ...state.companyProfile, financialYearEnd: 'December' } as NonNullable<AssessmentState['companyProfile']> };
  const payload = buildLeadPayload(edited, 75, 'Managed', sectionScores, undefined, true);
  assert.equal(payload.assessment_id, state.assessmentId);
  assert.equal(payload.is_update, true);
  assert.equal(payload.financial_year_end, 'December');
});

test('refreshing results does not resubmit the same assessment', () => {
  assert.equal(shouldSubmitLead(allAnswers, state.assessmentId, state.assessmentId), false);
});

test('a new assessment can be submitted after an earlier assessment', () => {
  assert.equal(shouldSubmitLead(allAnswers, state.assessmentId, 'another-assessment-id'), true);
});

test('the lead payload preserves the profile, consent and 75% score', () => {
  const payload = buildLeadPayload(state, 75, 'Managed', sectionScores, '2026-12-05T12:00:00.000Z');
  assert.equal(payload.financial_year_end, 'March');
  assert.equal(payload.job_title, 'Head of Risk');
  assert.equal(payload.contact_consent, true);
  assert.equal(payload.percentage, 75);
  assert.equal(payload.is_update, false);
  assert.deepEqual([
    payload.risk_governance_score,
    payload.material_controls_score,
    payload.monitoring_testing_score,
    payload.board_oversight_score,
    payload.audit_committee_score,
  ], [15, 15, 15, 15, 15]);
});

test('an older saved profile without new fields defaults to Not sure and no contact consent', () => {
  const olderState: AssessmentState = {
    ...state,
    companyProfile: {
      companyName: 'Example Organisation',
      industry: 'technology',
      companySize: '250-999',
      currentMaturity: 'structured-framework',
      email: 'risk@example.com',
    },
  };
  const payload = buildLeadPayload(olderState, 75, 'Managed', sectionScores);
  assert.equal(payload.financial_year_end, 'Not sure');
  assert.equal(payload.contact_consent, false);
});
