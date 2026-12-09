import { Link } from 'react-router-dom';

export const SiteFooter = () => (
  <footer className="border-t border-border px-4 sm:px-6 py-12">
    <div className="container max-sm:px-0 mx-auto max-w-6xl">
      <div className="text-center">
        <p className="mb-4 text-lg font-semibold text-foreground">
          Provision 29 Readiness Assessment by Zia Rezvi, with Protecht platform insights
        </p>
        <p className="mb-4 flex flex-col items-center justify-center gap-x-2 gap-y-1 text-muted-foreground xl:flex-row">
          <span>Assessment developed by Zia Rezvi ACMA CGMA, Accelerated Growth Consulting Ltd</span>
          <span className="hidden xl:inline" aria-hidden="true">|</span>
          <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <a href="mailto:zrezvi@gmail.com" className="text-link">zrezvi@gmail.com</a>
            <span aria-hidden="true">|</span>
            <a href="https://www.linkedin.com/in/ziarezv/" target="_blank" rel="noopener noreferrer" className="text-link">LinkedIn</a>
          </span>
        </p>
        <p className="mx-auto mb-4 max-w-5xl text-[15px] text-muted-foreground">
          This is a self-assessment for guidance only. It is not legal advice and does not confirm compliance with the UK Corporate Governance Code. This assessment was developed independently by Accelerated Growth Consulting Ltd and has not been reviewed or endorsed by Protecht Group. Protecht and Protecht ERM are trade marks of Protecht Group.
        </p>
        <p className="mb-4 text-[15px] text-muted-foreground">© 2026 Accelerated Growth Consulting Ltd</p>
        <div className="flex flex-col items-center justify-center gap-3 text-[15px] text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-6">
          <Link to="/privacy-policy" className="text-link">Privacy Policy</Link>
          <span className="hidden sm:inline" aria-hidden="true">|</span>
          <Link to="/about-assessment" className="text-link">About This Assessment</Link>
          <span className="hidden sm:inline" aria-hidden="true">|</span>
          <Link to="/demo-results" className="text-link">View Demo Results</Link>
        </div>
      </div>
    </div>
  </footer>
);
