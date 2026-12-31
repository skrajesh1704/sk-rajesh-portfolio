import { Award, Building2, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { achievementsData } from '../../data/achievements';
import { SectionHeading } from '../common/SectionHeading';

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-12 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Achievements & Recognition"
          title="Recognition"
          description="Workplace recognition for consistency and dedication."
        />

        <div className="mt-12 grid grid-cols-1 gap-6">
          {achievementsData.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
              className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-8 hover:border-violet-500/40"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gradient-to-br from-violet-500/15 to-blue-500/15 blur-3xl"
              />

              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-[var(--primary)]">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--text)] sm:text-xl">
                      {item.title}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--muted)]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text)]/90">
                        <Building2 className="h-4 w-4 text-violet-500" />
                        {item.organization}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-blue-500" />
                        {item.date}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>

                {item.certificateImage ? (
                  <img
                    src={item.certificateImage}
                    alt={item.title}
                    loading="lazy"
                    className="h-28 w-44 rounded-xl border border-[var(--border)] object-cover shadow-sm"
                  />
                ) : null}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
