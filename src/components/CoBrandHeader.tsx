import { Link } from 'react-router-dom';

export const CoBrandHeader = () => (
  <header className="border-b border-border bg-card">
    <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-4">
      <Link
        to="/"
        className="inline-flex rounded-sm text-lg font-semibold text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        Protecht | Zia Rezvi
      </Link>
    </div>
  </header>
);
