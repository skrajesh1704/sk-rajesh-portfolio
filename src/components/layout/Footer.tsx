import { Github, Heart, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../../data/profile';
import { RjLogo } from '../common/RjLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]/70 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
        {/* Branding */}
        <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
          <div className="flex items-center gap-2.5">
            <RjLogo className="h-7 w-auto" />
            <span className="font-display text-base font-bold text-[var(--text)]">
              Sk Rajesh
            </span>
          </div>
          <p className="text-xs text-[var(--muted)] sm:text-sm">
            {profileData.headline}
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-3">
          <a
            href={profileData.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] transition-colors hover:border-violet-500/40 hover:text-[var(--primary)]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          {profileData.social.github ? (
            <a
              href={profileData.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] transition-colors hover:border-violet-500/40 hover:text-[var(--primary)]"
            >
              <Github className="h-4 w-4" />
            </a>
          ) : null}
          {profileData.social.email ? (
            <a
              href={`mailto:${profileData.social.email}`}
              aria-label="Send Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] transition-colors hover:border-violet-500/40 hover:text-[var(--primary)]"
            >
              <Mail className="h-4 w-4" />
            </a>
          ) : null}
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center gap-1 text-center text-xs text-[var(--muted)] md:items-end md:text-right">
          <p>&copy; {currentYear} Sk Rajesh (RJ). All rights reserved.</p>
          <p className="inline-flex items-center gap-1">
            <span>Made with</span>
            <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" aria-label="love" />
            <span>by RJ</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
