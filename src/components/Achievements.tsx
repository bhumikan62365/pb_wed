import { motion } from 'motion/react';
import { ShieldCheck, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Achievements() {
  return (
    <section id="achievements" className="border-b border-white/[0.07] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06. Achievements"
          title="Academic Milestones & Extracurriculars"
          subtitle="Consistent academic distinction paired with discipline and leadership through the National Cadet Corps."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => {
            const isExtra = item.category === 'Extracurricular';
            const Icon = isExtra ? ShieldCheck : Trophy;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-start gap-4 rounded-xl border border-white/[0.08] bg-[#0D0F14] p-6 hover:border-white/[0.16] transition-colors duration-150"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-indigo-500/20 bg-indigo-500/10 text-indigo-300">
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-zinc-400">
                      {item.category}
                    </span>
                    <span className="font-mono text-sm font-semibold text-indigo-300 tabular-nums">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
