import { motion } from 'motion/react';
import { HERO_STATS, PROFILE } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section id="about" className="border-b border-white/[0.07] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01. About"
          title="Engineering Mindset & Technical Focus"
          subtitle="Building a rigorous computer science foundation while applying AI and computer vision to practical problems."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 text-base text-zinc-300 leading-relaxed lg:col-span-7"
          >
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="pt-4 border-t border-white/[0.07] grid grid-cols-1 gap-4 sm:grid-cols-3 text-sm">
              <div>
                <p className="text-xs text-zinc-400">University</p>
                <p className="mt-1 font-medium text-zinc-100">REVA University</p>
              </div>
              <div>
                <p className="text-xs text-zinc-400">Degree Track</p>
                <p className="mt-1 font-medium text-zinc-100">B.Tech CSE (2026–2029)</p>
              </div>
              <div>
                <p className="text-xs text-zinc-400">Core Interests</p>
                <p className="mt-1 font-medium text-zinc-100">Software · AI · Vision</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5"
          >
            {HERO_STATS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-white/[0.08] bg-[#0D0F14] p-5 hover:border-indigo-500/35 transition-colors duration-150"
              >
                <p className="font-mono text-2xl font-semibold text-indigo-300 tabular-nums">
                  {item.value}
                </p>
                <p className="mt-2 text-sm font-medium text-zinc-100">{item.label}</p>
                <p className="mt-1 text-xs text-zinc-400">{item.detail}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
