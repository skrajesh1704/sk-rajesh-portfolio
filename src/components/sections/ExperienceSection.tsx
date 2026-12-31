import { Briefcase, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { experienceData } from '../../data/experience';
import { SectionHeading } from '../common/SectionHeading';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Career Timeline"
          description="Building production software across enterprise aviation operations, apprenticeships, and freelance web development."
        />

        <div className="relative mt-14">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-0.5 bg-gradient-to-b from-violet-500 via-blue-500/60 to-transparent sm:left-6"
          />

          <div className="space-y-8">
            {experienceData.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.08, 0.25) }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-2 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:left-4 ${
                    item.current
                      ? 'border-violet-400 bg-violet-600 shadow-md shadow-violet-500/50'
                      : 'border-[var(--border)] bg-[var(--surface)]'
                  }`}
                >
                  {item.current ? (
                    <span className="h-2 w-2 rounded-full bg-white" />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--muted)]" />
                  )}
                </span>

                <div className="surface-card rounded-3xl p-6 sm:p-7 hover:border-violet-500/35">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-bold text-[var(--text)] sm:text-xl">
                          {item.position}
                        </h3>
                        {item.employmentType ? (
                          <span className="rounded-lg bg-violet-500/10 px-2.5 py-0.5 text-xs font-semibold text-[var(--primary)]">
                            {item.employmentType}
                          </span>
                        ) : null}
                        {item.current ? (
                          <span className="rounded-lg bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                            Current
                          </span>
                        ) : null}
                      </div>

                      <div className="mt-1.5 flex items-center gap-2 text-sm font-medium text-[var(--text)]/90">
                        <Briefcase className="h-4 w-4 text-violet-500" />
                        <span>{item.company}</span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 self-start rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--muted)]">
                      <Calendar className="h-3.5 w-3.5 text-blue-500" />
                      <span>{item.duration}</span>
                    </div>
                  </div>

                  {item.description ? (
                    <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                      {item.description}
                    </p>
                  ) : null}

                  {item.domains && item.domains.length > 0 ? (
                    <div className="mt-4">
                      <p className="text-xs font-semibold tracking-wider uppercase text-[var(--muted)]">
                        Project Domains
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {item.domains.map((domain) => (
                          <span
                            key={domain}
                            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-medium text-[var(--text)]"
                          >
                            {domain}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {item.projectNote ? (
                    <p className="mt-4 inline-flex items-center rounded-xl border border-violet-500/20 bg-violet-500/5 px-3 py-1.5 text-xs font-medium text-[var(--primary)]">
                      {item.projectNote}
                    </p>
                  ) : null}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
