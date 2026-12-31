import { Download, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { profileData } from '../../data/profile';
import { SectionHeading } from '../common/SectionHeading';

export function AboutSection() {
  return (
    <section id="about" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Crafting Reliable Mobile & Web Software"
          description="From enterprise Flutter applications to modern full-stack engineering."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="surface-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-[var(--muted)]">
              {profileData.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={index === 0 ? 'text-lg font-medium text-[var(--text)]' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={profileData.cvUrl}
                download="Sk_Rajesh_CV.pdf"
                target={profileData.cvUrl.startsWith('http') ? '_blank' : undefined}
                rel={profileData.cvUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="gradient-bg inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-md shadow-violet-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-violet-500/35"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
              </a>
            </div>
          </motion.div>

          {/* Highlights & Interests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <div className="grid grid-cols-2 gap-4">
              {profileData.highlights.map((item) => (
                <div
                  key={item.label}
                  className="surface-card rounded-2xl p-5 hover:border-violet-500/40"
                >
                  <p className="text-xs font-medium tracking-wide uppercase text-[var(--muted)]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 font-display text-lg font-bold text-[var(--text)]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="surface-card rounded-3xl p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
                <Sparkles className="h-4 w-4 text-violet-500" />
                <span>Engineering Focus &amp; Interests</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {profileData.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text)]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
