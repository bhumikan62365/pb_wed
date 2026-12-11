import { useEffect, useState } from 'react';
import { Check, ExternalLink, Github, Monitor, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasLiveDemo = Boolean(project.liveDemoUrl && project.liveDemoUrl.trim().length > 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0E1016] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/[0.08] glass-surface px-6 py-4">
          <p className="font-mono text-xs text-indigo-300">
            {project.shortCategory}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors duration-150"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#12151E] aspect-video">
            {!imgFailed && project.imageUrl ? (
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#12151E] to-[#171A2B]">
                <Monitor className="h-8 w-8 text-indigo-400" />
                <p className="mt-3 font-display text-base font-medium text-zinc-200">
                  {project.title}
                </p>
              </div>
            )}
          </div>

          <div>
            <h3
              id="project-modal-title"
              className="text-2xl font-bold tracking-tight text-zinc-50 text-balance"
            >
              {project.title}
            </h3>
            <p className="mt-3 text-base text-zinc-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="border-t border-white/[0.08] pt-5">
            <h4 className="text-sm font-semibold text-zinc-100">
              Technology Stack
            </h4>
            <p className="mt-2 font-mono text-xs leading-relaxed text-indigo-300">
              {project.technologies.join(' · ')}
            </p>
          </div>

          <div className="border-t border-white/[0.08] pt-5">
            <h4 className="text-sm font-semibold text-zinc-100">
              Key Capabilities & Implementation
            </h4>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-zinc-300"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/[0.08] pt-5 flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Github className="h-4 w-4 shrink-0" />
              <span>GitHub Repository</span>
            </a>

            {hasLiveDemo ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-[#141720] px-5 py-2.5 text-sm font-medium text-zinc-100 hover:border-indigo-400/50 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <ExternalLink className="h-4 w-4 shrink-0" />
                <span>Open Live Demo</span>
              </a>
            ) : (
              <span className="text-xs text-zinc-400">
                Live demo URL can be configured in the project data file when deployed.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
