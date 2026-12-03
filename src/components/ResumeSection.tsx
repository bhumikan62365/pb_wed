import { useState } from 'react';
import { motion } from 'motion/react';
import { Download, ExternalLink, FileText } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION_TIMELINE,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function ResumeSection() {
  const [previewMode, setPreviewMode] = useState<'pdf' | 'structured'>('pdf');

  return (
    <section id="resume" className="border-b border-white/[0.07] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div className="max-w-2xl">
            <SectionHeading
              index="07. Resume"
              title="Curriculum Vitae"
              subtitle="Preview my academic and technical profile directly below, open the full PDF in a new tab, or download a copy."
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={PROFILE.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-[#12151E] px-5 py-2.5 text-sm font-medium text-zinc-100 hover:border-indigo-400/50 hover:bg-[#171B26] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <ExternalLink className="h-4 w-4 shrink-0 text-indigo-300" />
              <span>View Resume</span>
            </a>

            <a
              href={PROFILE.resumePdfPath}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D0F14]"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-3.5 bg-[#11131A]">
            <div className="flex items-center gap-2.5 text-sm font-medium text-zinc-200">
              <FileText className="h-4 w-4 text-indigo-400 shrink-0" />
              <span className="font-mono text-xs text-zinc-300">
                public/resume.pdf
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Resume preview mode"
              className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0A0C10] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={previewMode === 'pdf'}
                onClick={() => setPreviewMode('pdf')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  previewMode === 'pdf'
                    ? 'bg-indigo-600 text-white'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                PDF Preview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={previewMode === 'structured'}
                onClick={() => setPreviewMode('structured')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  previewMode === 'structured'
                    ? 'bg-indigo-600 text-white'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                Structured View
              </button>
            </div>
          </div>

          {previewMode === 'pdf' ? (
            <div className="bg-[#0A0B0F] p-4 sm:p-6">
              <object
                data={`${PROFILE.resumePdfPath}#view=FitH`}
                type="application/pdf"
                aria-label="Bhumika Resume PDF Preview"
                className="h-[560px] w-full rounded-xl border border-white/[0.08] bg-zinc-900"
              >
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <FileText className="h-10 w-10 text-indigo-400" />
                  <p className="mt-4 text-base font-medium text-zinc-100">
                    Inline PDF preview is unavailable in this browser.
                  </p>
                  <p className="mt-1.5 max-w-md text-sm text-zinc-400">
                    Use View Resume to open the PDF in a dedicated tab, Download Resume to save it, or switch to Structured View above.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <a
                      href={PROFILE.resumePdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-500"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open PDF</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setPreviewMode('structured')}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] px-4 py-2 text-xs font-medium text-zinc-200 hover:bg-white/[0.05]"
                    >
                      <span>Show Structured View</span>
                    </button>
                  </div>
                </div>
              </object>
            </div>
          ) : (
            <div className="p-6 sm:p-10">
              <div className="mx-auto max-w-3xl space-y-6 text-sm text-zinc-300">
                <div className="border-b border-white/[0.08] pb-5">
                  <h3 className="text-2xl font-bold text-zinc-50">{PROFILE.name}</h3>
                  <p className="mt-1 text-indigo-300 font-medium">{PROFILE.title}</p>
                  <p className="mt-2 font-mono text-xs text-zinc-400">
                    {PROFILE.location} · {PROFILE.email} · {PROFILE.phone} · github.com/bhumikan62365
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    Education
                  </h4>
                  <div className="space-y-2">
                    {EDUCATION_TIMELINE.map((edu) => (
                      <div
                        key={edu.id}
                        className="flex flex-wrap items-baseline justify-between gap-2"
                      >
                        <p className="text-zinc-100 font-medium">
                          {edu.degree}
                          {edu.field ? ` — ${edu.field}` : ''} ({edu.institution})
                        </p>
                        <p className="font-mono text-xs text-indigo-300 tabular-nums">
                          {edu.periodOrBoard} · {edu.statusOrScore}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/[0.07] pt-5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    Technical Skills
                  </h4>
                  <div className="space-y-1.5">
                    {SKILL_CATEGORIES.map((cat) => (
                      <p key={cat.id}>
                        <span className="font-medium text-zinc-100">{cat.title}:</span>{' '}
                        <span className="text-zinc-300">{cat.skills.join(', ')}</span>
                      </p>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/[0.07] pt-5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    Projects
                  </h4>
                  <div className="space-y-3">
                    {PROJECTS.map((proj) => (
                      <div key={proj.id}>
                        <p className="font-medium text-zinc-100">{proj.title}</p>
                        <p className="text-xs font-mono text-indigo-300 mt-0.5">
                          {proj.technologies.join(' · ')}
                        </p>
                        <p className="mt-1 text-zinc-400">{proj.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/[0.07] pt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
                      Certifications
                    </h4>
                    <ul className="space-y-1 text-zinc-300">
                      {CERTIFICATIONS.map((c) => (
                        <li key={c.id}>
                          {c.organization} — {c.categoryTitle}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
                      Achievements & NCC
                    </h4>
                    <ul className="space-y-1 text-zinc-300">
                      {ACHIEVEMENTS.map((a) => (
                        <li key={a.id}>{a.title}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
