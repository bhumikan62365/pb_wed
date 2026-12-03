import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Download, Github, Linkedin, User } from 'lucide-react';
import { HERO_STATS, PROFILE } from '../data/portfolio';

interface HeroProps {
  onLinkedInPlaceholderClick: () => void;
}

export function Hero({ onLinkedInPlaceholderClick }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const hasLinkedIn = Boolean(PROFILE.linkedinUrl && PROFILE.linkedinUrl.trim().length > 0);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.07] bg-portfolio-ambient"
    >
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 lg:px-8 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left column: typographic hierarchy & actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-sm font-medium text-indigo-300 tracking-wide">
                {PROFILE.title}
              </p>

              <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] text-balance">
                {PROFILE.headline}
              </h1>

              <p className="mt-6 max-w-2xl text-base text-zinc-300 leading-relaxed sm:text-lg">
                {PROFILE.introduction}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-zinc-400">
                <span>{PROFILE.fullName}</span>
                <span aria-hidden="true">·</span>
                <span>REVA University</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.resumePdfPath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>Download Resume</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-[#111319] px-5 py-2.5 text-sm font-medium text-zinc-100 hover:border-indigo-400/50 hover:bg-[#161922] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="h-4 w-4 shrink-0 text-indigo-400" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-300 hover:border-white/25 hover:text-zinc-50 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <Github className="h-4 w-4 shrink-0" />
                <span>GitHub</span>
              </a>

              {hasLinkedIn ? (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-300 hover:border-white/25 hover:text-zinc-50 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <Linkedin className="h-4 w-4 shrink-0" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onLinkedInPlaceholderClick}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-300 hover:border-indigo-400/40 hover:text-zinc-50 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <Linkedin className="h-4 w-4 shrink-0" />
                  <span>LinkedIn</span>
                </button>
              )}
            </div>
          </motion.div>

          {/* Right column: Profile image container matching height */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0F1117] aspect-square lg:aspect-auto lg:min-h-[400px]">
              {!imgFailed ? (
                <img
                  src={PROFILE.profileImageUrl}
                  alt={PROFILE.profileImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#12151E] via-[#0C0E14] to-[#151829] p-8 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/[0.1] bg-white/[0.04] text-indigo-300">
                    <User className="h-9 w-9" />
                  </div>
                  <p className="mt-4 font-display text-lg font-semibold text-zinc-100">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    B.Tech CSE · REVA University
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07080B]/85 via-[#07080B]/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-base font-semibold text-zinc-50">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs text-zinc-300">
                    B.Tech CSE · Second Year · REVA University
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column academic & project metrics row below hero split */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.id}
              className="rounded-xl border border-white/[0.08] bg-[#0D0F14] px-5 py-4 hover:border-white/[0.16] transition-colors duration-150"
            >
              <p className="font-mono text-2xl font-semibold tracking-tight text-zinc-50 tabular-nums sm:text-[1.75rem]">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-200">{stat.label}</p>
              <p className="mt-0.5 text-xs text-zinc-400">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
