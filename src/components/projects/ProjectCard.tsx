import { ArrowUpRight, ExternalLink, Github, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import type { ProjectItem } from '../../types/portfolio';
import { ProjectMockup } from './ProjectMockup';

interface ProjectCardProps {
  project: ProjectItem;
  onViewDetails: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onViewDetails }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      className="surface-card group flex flex-col overflow-hidden rounded-3xl hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/10"
    >
      <ProjectMockup project={project} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-wide uppercase text-[var(--primary)]">
            {project.categoryLabel}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              project.status === 'Live'
                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                : project.status === 'In Development'
                  ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                  : 'bg-sky-500/15 text-sky-600 dark:text-sky-300'
            }`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mt-2 font-display text-xl font-bold text-[var(--text)]">
          {project.title}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--muted)]">
          {project.description}
        </p>

        {/* Tech Badges */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech.name}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--text)]"
              title={tech.note}
            >
              {tech.name}
              {tech.note ? (
                <span className="ml-1 text-[10px] text-[var(--muted)]">• {tech.note}</span>
              ) : null}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-4">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-bg inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-violet-500/20 transition-opacity hover:opacity-95"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </a>
          ) : null}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-violet-500/40"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : null}

          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-violet-500/25 bg-violet-500/10 px-3.5 py-2 text-xs font-semibold text-[var(--primary)] transition-colors hover:bg-violet-500/20"
          >
            <Info className="h-3.5 w-3.5" />
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
