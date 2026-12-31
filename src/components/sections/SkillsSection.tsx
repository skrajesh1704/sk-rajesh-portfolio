import { useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../../data/skills';
import { SectionHeading } from '../common/SectionHeading';
import { TechIcon } from '../common/TechIcon';

export function SkillsSection() {
  const [filter, setFilter] = useState<'all' | 'core' | 'learning'>('all');

  const filteredCategories = skillCategories
    .map((category) => ({
      ...category,
      skills:
        filter === 'all'
          ? category.skills
          : category.skills.filter((s) => s.level === filter),
    }))
    .filter((category) => category.skills.length > 0);

  return (
    <section id="skills" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technology Stack & Skills"
          title="Tools, Frameworks & Engineering Foundations"
          description="Production mobile and web technologies I work with, alongside backend and full-stack tools I am actively expanding into."
        />

        {/* Filter & Legend */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div
            role="tablist"
            aria-label="Filter skills by proficiency stage"
            className="inline-flex rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1"
          >
            {[
              { id: 'all', label: 'All Technologies' },
              { id: 'core', label: 'Professional Stack' },
              { id: 'learning', label: 'Currently Learning' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id as 'all' | 'core' | 'learning')}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'gradient-bg text-white shadow-sm'
                      : 'text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-xs text-[var(--muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-violet-500" />
              Professional Experience
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-sky-400" />
              Currently Learning
            </span>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
              className="surface-card flex flex-col rounded-2xl p-6 hover:border-violet-500/35"
            >
              <h3 className="font-display text-base font-bold text-[var(--text)]">
                {category.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                {category.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {category.skills.map((skill) => {
                  const isLearning = skill.level === 'learning';
                  return (
                    <div
                      key={skill.name}
                      className={`group flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                        isLearning
                          ? 'border-sky-500/25 bg-sky-500/5 text-[var(--text)] hover:border-sky-500/50'
                          : 'border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-violet-500/45'
                      }`}
                    >
                      <span className="transition-transform duration-200 group-hover:scale-110">
                        <TechIcon iconKey={skill.iconKey} className="h-4 w-4" />
                      </span>
                      <span>{skill.name}</span>
                      {isLearning ? (
                        <span className="rounded-md bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-sky-600 dark:text-sky-300">
                          Learning
                        </span>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
