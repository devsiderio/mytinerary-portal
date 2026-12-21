import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="page-container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-sm">
          <Link
            to="/"
            className="font-display text-2xl font-semibold text-ink hover:text-accent"
          >
            MyTinerary
          </Link>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Travel guides and itineraries shared by people who know and love
            their cities.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-ink hover:text-accent"
          >
            Home
          </Link>
          <Link
            to="/cities"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-ink hover:text-accent"
          >
            Cities
          </Link>
          <a
            href="https://github.com/devsiderio/mytinerary-portal"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-ink hover:text-accent"
          >
            Source on GitHub
          </a>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="page-container py-4 text-xs text-ink-muted">
          Built by Mariano J. Portal · MIT License
        </div>
      </div>
    </footer>
  );
}
