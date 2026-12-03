import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface FooterProps {
  onLinkedInPlaceholderClick: () => void;
}

export function Footer({ onLinkedInPlaceholderClick }: FooterProps) {
  const hasLinkedIn = Boolean(PROFILE.linkedinUrl && PROFILE.linkedinUrl.trim().length > 0);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#050608] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-zinc-50">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-sm text-zinc-400">
              Computer Science Engineering Student
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#0E1016] px-3.5 py-2 text-xs font-medium text-zinc-300 hover:border-white/25 hover:text-white transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <Github className="h-4 w-4 shrink-0" />
              <span>GitHub</span>
            </a>

            {hasLinkedIn ? (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#0E1016] px-3.5 py-2 text-xs font-medium text-zinc-300 hover:border-white/25 hover:text-white transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <Linkedin className="h-4 w-4 shrink-0" />
                <span>LinkedIn</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onLinkedInPlaceholderClick}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#0E1016] px-3.5 py-2 text-xs font-medium text-zinc-300 hover:border-indigo-400/50 hover:text-white transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <Linkedin className="h-4 w-4 shrink-0" />
                <span>LinkedIn</span>
              </button>
            )}

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#0E1016] px-3.5 py-2 text-xs font-medium text-zinc-300 hover:border-white/25 hover:text-white transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span>{PROFILE.email}</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-indigo-500 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <ArrowUp className="h-4 w-4 shrink-0" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-white/[0.07] pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Bhumika. All rights reserved.</p>
          <p>{PROFILE.location} · REVA University</p>
        </div>
      </div>
    </footer>
  );
}
