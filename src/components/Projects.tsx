import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Eye, Github, Monitor } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import { SectionHeading } from './SectionHeading';

interface ProjectsProps {
  onDemoUnavailable: (projectTitle: string) => void;
}

export function Projects({ onDemoUnavailable }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleLiveDemo = (project: ProjectItem) => {
    if (project.liveDemoUrl && project.liveDemoUrl.trim().length > 0) {
      window.open(project.liveDemoUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setSelectedProject(project);
    onDemoUnavailable(project.title);
  };

  return (
    <section id="projects" className="border-b border-white/[0.07] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04. Projects"
          title="Featured Engineering Projects"
          subtitle="Applied computer vision and full-stack AI platforms engineered for real-world safety and municipal operations."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, index) => {
            const imgFailed = !project.imageUrl || Boolean(failedImages[project.id]);
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D0F14] hover:border-indigo-500/40 transition-colors duration-200"
              >
                <div className="relative aspect-video overflow-hidden border-b border-white/[0.07] bg-[#12151E]">
                  {!imgFailed ? (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#12151E] to-[#171A2B] p-6 text-center">
                      <Monitor className="h-8 w-8 text-indigo-400" />
                      <p className="mt-3 font-display text-sm font-medium text-zinc-200">
                        {project.title}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="font-mono text-xs text-indigo-300">
                      {project.shortCategory}
                    </p>

                    <h3 className="mt-2 text-xl font-bold tracking-tight text-zinc-50 text-balance">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mt-4 border-t border-white/[0.07] pt-4">
                      <p className="text-xs font-medium text-zinc-400">
                        Technology Stack
                      </p>
                      <p className="mt-1.5 font-mono text-xs leading-relaxed text-zinc-200">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-white/[0.07] pt-4">
                      <p className="text-xs font-medium text-zinc-400 mb-2.5">
                        Key Features
                      </p>
                      <ul className="space-y-1.5">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm text-zinc-300"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-400" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-white/[0.07] pt-5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-500 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
                    >
                      <Eye className="h-3.5 w-3.5 shrink-0" />
                      <span>View Project</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-[#12151E] px-4 py-2 text-xs font-medium text-zinc-100 hover:border-white/25 hover:bg-[#171B26] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
                    >
                      <Github className="h-3.5 w-3.5 shrink-0" />
                      <span>GitHub Repository</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleLiveDemo(project)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.1] bg-transparent px-4 py-2 text-xs font-medium text-zinc-300 hover:border-indigo-400/50 hover:text-zinc-50 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
