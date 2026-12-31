import { Award, Building2, Calendar, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import { educationData } from '../../data/education';
import { SectionHeading } from '../common/SectionHeading';

export function EducationSection() {
  return (
    <section id="education" className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          description="Engineering and technical foundation in computer science, algorithms, and software development."
        />

        <div className="mt-10 space-y-6">
          {educationData.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.08, 0.2) }}
              className="surface-card rounded-3xl p-6 sm:p-8 hover:border-violet-500/35"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <div className="gradient-bg flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-md shadow-violet-500/20">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--text)] sm:text-xl">
                      {edu.degree} in {edu.field}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[var(--primary)]">
                      {edu.institution}
                    </p>
                    {edu.boardOrUniversity ? (
                      <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                        <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-500/80" />
                        <span>{edu.boardOrUniversity}</span>
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                  <span className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--muted)]">
                    <Calendar className="h-3.5 w-3.5 text-blue-500" />
                    <span>{edu.duration}</span>
                  </span>
                  {edu.grade ? (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      <Award className="h-3.5 w-3.5" />
                      <span>{edu.grade}</span>
                    </span>
                  ) : null}
                </div>
              </div>

              {edu.skills && edu.skills.length > 0 ? (
                <div className="mt-5 border-t border-[var(--border)] pt-4">
                  <p className="text-xs font-semibold tracking-wider uppercase text-[var(--muted)]">
                    Key Coursework &amp; Skills
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {edu.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--text)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
