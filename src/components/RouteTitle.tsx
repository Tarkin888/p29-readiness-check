import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { sections } from '@/data/questions';
import { useAssessment } from '@/context/AssessmentContext';
import { LEAD_SUBMISSION_KEY } from '@/utils/leadSubmission';

const TITLE_SUFFIX = ' | Provision 29 Readiness Assessment';

export const getRouteTitle = (pathname: string, isEditing = false): string => {
  if (pathname === '/') return `Home${TITLE_SUFFIX}`;
  if (pathname === '/assessment/profile') return `${isEditing ? 'Update your details' : 'Your Score'}${TITLE_SUFFIX}`;
  if (pathname === '/results') return `Results${TITLE_SUFFIX}`;
  if (pathname === '/demo-results') return `Demo Results${TITLE_SUFFIX}`;
  if (pathname === '/privacy-policy') return `Privacy Policy${TITLE_SUFFIX}`;
  if (pathname === '/about-assessment') return `About This Assessment${TITLE_SUFFIX}`;

  const sectionMatch = pathname.match(/^\/assessment\/section\/(\d+)$/);
  if (sectionMatch) {
    const section = sections.find(item => item.id === Number(sectionMatch[1]));
    if (section) return `Section ${section.id}: ${section.name}${TITLE_SUFFIX}`;
  }

  return `Page Not Found${TITLE_SUFFIX}`;
};

export const RouteTitle = () => {
  const { pathname } = useLocation();
  const { state } = useAssessment();
  const isEditing = localStorage.getItem(LEAD_SUBMISSION_KEY) === state.assessmentId;

  useEffect(() => {
    document.title = getRouteTitle(pathname, isEditing);
  }, [pathname, isEditing]);

  return null;
};