import {ArrowUp, Github, Mail} from 'lucide-react';
import {NAV_LINKS, PORTFOLIO_PROFILE} from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="no-print border-t border-white/10 bg-[#050507] py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-white">
              {PORTFOLIO_PROFILE.brandLogo}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              {PORTFOLIO_PROFILE.degree} · {PORTFOLIO_PROFILE.department} ·{' '}
              {PORTFOLIO_PROFILE.college}
            </p>
          </div>

          <nav
            aria-label="Footer Quick Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-zinc-400"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="transition-colors hover:text-white whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="transition-colors hover:text-white whitespace-nowrap"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              aria-label="Email Nikhil Joshva T"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors hover:border-violet-400/50 hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors hover:border-sky-400/50 hover:text-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 text-xs font-medium text-zinc-300 transition-colors hover:border-violet-400/50 hover:text-white whitespace-nowrap shrink-0"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-white/[0.07] pt-6 text-xs text-zinc-500">
          <p>&copy; 2026 {PORTFOLIO_PROFILE.fullName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
