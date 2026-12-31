import { useEffect } from 'react';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProjectItem } from '../../types/portfolio';
import { ProjectMockup } from './ProjectMockup';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="surface-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/90 text-[var(--text)] backdrop-blur-md transition-colors hover:text-[var(--primary)]"
            >
              <X className="h-4 w-4" />
            </button>

            <ProjectMockup project={project} />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-lg bg-violet-500/10 px-2.5 py-1 text-xs font-semibold text-[var(--primary)]">
                  {project.categoryLabel}
                </span>
                <span
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                    project.status === 'Live'
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : project.status === 'In Development'
                        ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                        : 'bg-sky-500/15 text-sky-600 dark:text-sky-300'
                  }`}
                >
                  {project.status}
                </span>
                {project.duration ? (
                  <span className="text-xs text-[var(--muted)]">{project.duration}</span>
                ) : null}
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-bold text-[var(--text)]"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {project.longDescription}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wider uppercase text-[var(--muted)]">
                  Key Highlights &amp; Scope
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--text)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wider uppercase text-[var(--muted)]">
                  Technologies
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text)]"
                    >
                      <span>{tech.name}</span>
                      {tech.note ? (
                        <span className="text-[10px] text-[var(--muted)]">({tech.note})</span>
                      ) : null}
                    </span>
                  ))}
                </div>
              </div>

              {(project.liveUrl || project.githubUrl) ? (
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gradient-bg inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-500/20"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  ) : null}
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] hover:border-violet-500/40"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
