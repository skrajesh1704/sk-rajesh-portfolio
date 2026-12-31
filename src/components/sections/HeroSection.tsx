import { ArrowRight, Code2, Download, Mail, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { profileData } from '../../data/profile';
import type { ThemeMode } from '../../types/portfolio';
import { TechIcon } from '../common/TechIcon';

interface HeroSectionProps {
  theme: ThemeMode;
}

export function HeroSection({ theme }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16"
    >
      {/* Abstract Gradient Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-36 -left-32 h-[420px] w-[420px] rounded-full bg-violet-600/15 blur-[110px] dark:bg-violet-600/22" />
        <div className="absolute top-16 right-0 h-[380px] w-[380px] rounded-full bg-blue-500/15 blur-[110px] dark:bg-blue-500/20" />
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-4 py-1.5 text-sm font-medium text-[var(--text)] shadow-sm">
            <span>{profileData.greeting}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
            <span className="gradient-text">{profileData.name}</span>
          </h1>

          <p className="mt-4 font-display text-lg font-semibold text-[var(--text)]/90 sm:text-xl lg:text-2xl">
            {profileData.headline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {profileData.heroDescription}
          </p>

          {/* Tech Badges */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] shadow-sm">
              <TechIcon iconKey="flutter" className="h-4 w-4" />
              <span>Flutter &amp; Dart</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] shadow-sm">
              <TechIcon iconKey="react" className="h-4 w-4" />
              <span>React &amp; TypeScript</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] shadow-sm">
              <Code2 className="h-4 w-4 text-violet-500" />
              <span>Clean Architecture</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="gradient-bg inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-violet-500/40"
            >
              <span>View My Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5 text-sm font-semibold text-[var(--text)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-500/40 hover:text-[var(--primary)]"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </button>

            <a
              href={profileData.cvUrl}
              download="Sk_Rajesh_CV.pdf"
              target={profileData.cvUrl.startsWith('http') ? '_blank' : undefined}
              rel={profileData.cvUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-5 py-3.5 text-sm font-semibold text-[var(--primary)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-500/20"
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </a>
          </div>
        </motion.div>

        {/* Right Portrait Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5"
        >
          <div className="relative aspect-[4/4.25] overflow-hidden rounded-3xl border border-slate-900/10 bg-gradient-to-br from-slate-200/80 via-indigo-100/75 to-violet-100/80 shadow-2xl shadow-violet-500/15 dark:border-white/10 dark:from-[#161E35] dark:via-[#111827] dark:to-[#172038]">
            {/* Studio radial spotlight behind subject */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(124,58,237,0.22),transparent_68%)] dark:bg-[radial-gradient(circle_at_50%_35%,rgba(139,92,246,0.28),transparent_68%)]"
            />

            <img
              key={theme}
              src={theme === 'light' ? profileData.portraitLightSrc : profileData.portraitSrc}
              alt={profileData.portraitAlt}
              className="relative z-10 h-full w-full object-cover object-top"
            />

            {/* Subtle bottom vignette */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-slate-900/20 to-transparent dark:from-[#0B1020]/70" />

            {/* Floating Developer Badges */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-4 left-4 z-30 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)]/95 px-3 py-2 text-xs font-semibold text-[var(--text)] shadow-lg backdrop-blur-md"
            >
              <TechIcon iconKey="flutter" className="h-4 w-4" />
              <span>Flutter</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute right-4 bottom-4 z-30 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)]/95 px-3 py-2 text-xs font-semibold text-[var(--text)] shadow-lg backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-violet-500" />
              <span>2+ Yrs Experience</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
