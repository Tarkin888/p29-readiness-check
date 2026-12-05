import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { sections } from '@/data/questions';

const TITLE_SUFFIX = ' | Provision 29 Readiness Assessment';

export const getRouteTitle = (pathname: string): string => {
  if (pathname === '/') return `Home${TITLE_SUFFIX}`;
  if (pathname === '/assessment/profile') return `Company Profile${TITLE_SUFFIX}`;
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

  useEffect(() => {
    document.title = getRouteTitle(pathname);
  }, [pathname]);

  return null;
};