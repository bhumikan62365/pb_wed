import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section id="education" className="border-b border-white/[0.07] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02. Education"
          title="Academic Timeline"
          subtitle="Consistent academic excellence across university engineering studies and pre-university board examinations."
        />

        <div className="relative max-w-4xl">
          {/* Vertical hairline track */}
          <div
            aria-hidden="true"
            className="absolute left-4 top-3 bottom-3 w-px bg-white/[0.1] sm:left-5"
          />

          <div className="space-y-6">
            {EDUCATION_TIMELINE.map((edu, index) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative pl-12 sm:pl-14"
              >
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-5 flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.12] bg-[#101219] text-indigo-300 sm:h-10 sm:w-10"
                >
                  <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#0D0F14] p-6 hover:border-white/[0.16] transition-colors duration-150">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-50 sm:text-xl">
                        {edu.degree}
                      </h3>
                      {edu.field && (
                        <p className="mt-0.5 text-sm font-medium text-indigo-300">
                          {edu.field}
                        </p>
                      )}
                      <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-zinc-300">
                        <span>{edu.institution}</span>
                        <span aria-hidden="true" className="text-zinc-600">
                          ·
                        </span>
                        <span className="text-zinc-400">{edu.periodOrBoard}</span>
                      </div>
                    </div>

                    <div className="shrink-0 sm:text-right">
                      <p className="font-mono text-lg font-semibold text-zinc-50 tabular-nums">
                        {edu.statusOrScore}
                      </p>
                    </div>
                  </div>

                  {edu.highlight && (
                    <p className="mt-4 border-t border-white/[0.07] pt-3.5 text-sm text-zinc-400 leading-relaxed">
                      {edu.highlight}
                    </p>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
