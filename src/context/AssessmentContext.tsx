import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { sections, restoreVersionedAnswers, QUESTION_SET_VERSION } from '@/data/questions';

export interface CompanyProfile {
  companyName: string;
  industry: string;
  companySize: string;
  currentMaturity: string;
  email: string;
  phone?: string;
  financialYearEnd?: string;
  jobTitle?: string;
  contactConsent?: boolean;
}

export interface AssessmentAnswers {
  [key: string]: number;
}

export interface AssessmentState {
  assessmentId: string;
  companyProfile: CompanyProfile | null;
  answers: AssessmentAnswers;
  currentSection: number;
  completedSections: number[];
}

interface AssessmentContextType {
  state: AssessmentState;
  setCompanyProfile: (profile: CompanyProfile) => void;
  setAnswer: (questionId: string, value: number) => void;
  setCurrentSection: (section: number) => void;
  markSectionComplete: (section: number) => void;
  isSectionComplete: (section: number) => boolean;
  getTotalScore: () => number;
  getSectionScore: (section: number) => number;
  clearAssessment: () => void;
  getCompletionPercentage: () => number;
}

const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined);

const STORAGE_KEY = 'p29_assessment_state';
const PROFILE_KEY = 'p29_company_profile';
const LEAD_SUBMISSION_KEY = 'p29_lead_submitted_assessment_id';

const createInitialState = (): AssessmentState => ({
  assessmentId: crypto.randomUUID(),
  companyProfile: null,
  answers: {},
  currentSection: 1,
  completedSections: [],
});

export const AssessmentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AssessmentState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return createInitialState();
        const answers = restoreVersionedAnswers(parsed.answers, parsed.questionSetVersion);
        const completedSections = sections
          .filter(section => Array.isArray(parsed.completedSections)
            && parsed.completedSections.includes(section.id)
            && section.questions.every(question => answers[question.id] !== undefined))
          .map(section => section.id);
        return {
          assessmentId: typeof parsed.assessmentId === 'string' && parsed.assessmentId.length > 0
            ? parsed.assessmentId
            : crypto.randomUUID(),
          companyProfile: parsed.companyProfile ?? null,
          answers,
          currentSection: sections.some(section => section.id === parsed.currentSection)
            ? parsed.currentSection : 1,
          completedSections,
        };
      } catch {
        return createInitialState();
      }
    }
    return createInitialState();
  });

  useEffect(() => {
    if (state.companyProfile !== null || Object.keys(state.answers).length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, questionSetVersion: QUESTION_SET_VERSION }));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [state]);

  const setCompanyProfile = (profile: CompanyProfile) => {
    setState(prev => ({ ...prev, companyProfile: profile }));
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  };

  const setAnswer = (questionId: string, value: number) => {
    const question = sections.flatMap(section => section.questions).find(question => question.id === questionId);
    if (!question?.options.some(option => option.value === value)) return;
    setState(prev => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: value }
    }));
  };

  const setCurrentSection = (section: number) => {
    setState(prev => ({ ...prev, currentSection: section }));
  };

  const markSectionComplete = (section: number) => {
    setState(prev => ({
      ...prev,
      completedSections: prev.completedSections.includes(section)
        ? prev.completedSections
        : [...prev.completedSections, section]
    }));
  };

  const isSectionComplete = (section: number): boolean => {
    const startQ = (section - 1) * 5 + 1;
    const endQ = section * 5;

    for (let i = startQ; i <= endQ; i++) {
      if (state.answers[`q${i}`] === undefined) {
        return false;
      }
    }
    return true;
  };

  const getSectionScore = (section: number): number => {
    const startQ = (section - 1) * 5 + 1;
    const endQ = section * 5;
    let score = 0;

    for (let i = startQ; i <= endQ; i++) {
      score += state.answers[`q${i}`] || 0;
    }
    return score;
  };

  const getTotalScore = (): number => {
    let total = 0;
    for (let i = 1; i <= 5; i++) {
      total += getSectionScore(i);
    }
    return total;
  };

  const getCompletionPercentage = (): number => {
    const answeredCount = Object.keys(state.answers).length;
    return Math.round((answeredCount / 25) * 100);
  };

  const clearAssessment = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem(LEAD_SUBMISSION_KEY);
    localStorage.removeItem('p29_lead_captured');
    setState(createInitialState());
  };

  return (
    <AssessmentContext.Provider
      value={{
        state,
        setCompanyProfile,
        setAnswer,
        setCurrentSection,
        markSectionComplete,
        isSectionComplete,
        getTotalScore,
        getSectionScore,
        clearAssessment,
        getCompletionPercentage,
      }}
    >
      {children}
    </AssessmentContext.Provider>
  );
};

export const useAssessment = () => {
  const context = useContext(AssessmentContext);
  if (!context) {
    throw new Error('useAssessment must be used within AssessmentProvider');
  }
  return context;
};
