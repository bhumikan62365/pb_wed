import { useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Database, Eye, Globe, Layers, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import type { SkillCategory, SkillCategoryId } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  globe: Globe,
  layers: Layers,
  database: Database,
  eye: Eye,
  wrench: Wrench,
};

const FILTER_TABS: { id: SkillCategoryId; label: string }[] = [
  { id: 'all', label: 'All Categories' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web' },
  { id: 'frameworks', label: 'Frameworks' },
  { id: 'databases', label: 'Databases' },
  { id: 'ai-cv', label: 'AI & Vision' },
  { id: 'tools', label: 'Tools' },
];

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="border-b border-white/[0.07] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div className="max-w-2xl">
            <SectionHeading
              index="03. Skills"
              title="Technical Stack & Capabilities"
              subtitle="Languages, frameworks, databases, and computer vision libraries used across academic and applied engineering builds."
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0D0F14] p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] ${
                    active
                      ? 'bg-indigo-600 text-white'
                      : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-xl border border-white/[0.08] bg-[#0D0F14] p-6 hover:border-indigo-500/35 transition-colors duration-150"
              >
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.07]">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-base font-semibold text-zinc-100">
                      {category.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {category.skills.length}
                  </span>
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center text-sm text-zinc-200 font-medium"
                    >
                      <span
                        aria-hidden="true"
                        className="mr-2.5 h-1 w-1 rounded-sm bg-indigo-400 shrink-0"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
