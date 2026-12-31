import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { projectsData } from '../../data/projects';
import type { ProjectCategoryFilter, ProjectItem } from '../../types/portfolio';
import { SectionHeading } from '../common/SectionHeading';
import { ProjectCard } from '../projects/ProjectCard';
import { ProjectModal } from '../projects/ProjectModal';

const FILTER_OPTIONS: ProjectCategoryFilter[] = ['All', 'Mobile', 'Web'];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategoryFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected Work & Personal Builds"
          description="Production web work alongside mobile and full-stack applications in active development."
        />

        {/* Filter Controls */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`relative rounded-xl px-5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? 'text-white'
                      : 'text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="gradient-bg absolute inset-0 z-0 rounded-xl shadow-sm"
                    />
                  ) : null}
                  <span className="relative z-10">{option}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onViewDetails={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
