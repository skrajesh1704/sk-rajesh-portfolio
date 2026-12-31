import { Activity, Camera, HeartHandshake, Wallet } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';

interface ProjectMockupProps {
  project: ProjectItem;
}

export function ProjectMockup({ project }: ProjectMockupProps) {
  const gradientStyle = {
    backgroundImage: `linear-gradient(135deg, ${project.accentFrom}22 0%, ${project.accentTo}28 100%)`,
  };

  return (
    <div
      style={gradientStyle}
      className="relative flex h-48 w-full items-center justify-center overflow-hidden border-b border-[var(--border)] p-5"
    >
      {/* Subtle decorative orbs */}
      <div
        className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full opacity-35 blur-2xl"
        style={{ backgroundColor: project.accentFrom }}
      />
      <div
        className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full opacity-30 blur-2xl"
        style={{ backgroundColor: project.accentTo }}
      />

      {project.mockupType === 'photografeed' ? (
        <div className="relative w-full max-w-[270px] rounded-xl border border-white/20 bg-[var(--surface)]/90 p-3 shadow-xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>
            <span className="font-mono text-[10px] text-[var(--muted)]">photografeed.in</span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            <div className="col-span-2 flex h-16 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/30 to-blue-500/30">
              <Camera className="h-6 w-6 text-violet-500 dark:text-violet-300" />
            </div>
            <div className="grid gap-1.5">
              <div className="h-7 rounded-md bg-violet-500/20" />
              <div className="h-7 rounded-md bg-blue-500/20" />
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] text-[var(--muted)]">
            <span>Competition Showcase</span>
            <span className="font-semibold text-violet-500">~500 Members</span>
          </div>
        </div>
      ) : null}

      {project.mockupType === 'spendly' ? (
        <div className="relative flex w-40 flex-col rounded-2xl border border-white/20 bg-[var(--surface)]/95 p-3 shadow-xl backdrop-blur-md">
          <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-[var(--border)]" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-[var(--muted)]">Spendly</span>
            <Wallet className="h-3.5 w-3.5 text-violet-500" />
          </div>
          <div className="mt-2 rounded-xl bg-gradient-to-r from-violet-500/20 to-cyan-500/20 p-2.5">
            <div className="h-1.5 w-12 rounded bg-violet-400/50" />
            <div className="mt-1.5 h-3 w-20 rounded bg-[var(--text)]/20" />
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div className="flex items-center justify-between rounded-lg bg-[var(--bg)] px-2 py-1.5">
              <span className="h-1.5 w-14 rounded bg-[var(--muted)]/40" />
              <span className="h-1.5 w-6 rounded bg-cyan-500/50" />
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[var(--bg)] px-2 py-1.5">
              <span className="h-1.5 w-12 rounded bg-[var(--muted)]/40" />
              <span className="h-1.5 w-8 rounded bg-violet-500/50" />
            </div>
          </div>
        </div>
      ) : null}

      {project.mockupType === 'fittrack' ? (
        <div className="relative flex w-40 flex-col rounded-2xl border border-white/20 bg-[var(--surface)]/95 p-3 shadow-xl backdrop-blur-md">
          <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-[var(--border)]" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-[var(--muted)]">FitTrack</span>
            <Activity className="h-3.5 w-3.5 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-end gap-1.5 rounded-xl bg-gradient-to-br from-blue-500/15 to-emerald-500/15 p-2.5">
            <div className="h-6 w-3 rounded-sm bg-blue-500/50" />
            <div className="h-10 w-3 rounded-sm bg-blue-500/70" />
            <div className="h-8 w-3 rounded-sm bg-emerald-500/60" />
            <div className="h-12 w-3 rounded-sm bg-emerald-500/80" />
            <div className="h-9 w-3 rounded-sm bg-blue-500/60" />
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] text-[var(--muted)]">
            <span>Workouts</span>
            <span className="font-semibold text-emerald-500">Goals</span>
          </div>
        </div>
      ) : null}

      {project.mockupType === 'pawbridge' ? (
        <div className="relative w-full max-w-[270px] rounded-xl border border-white/20 bg-[var(--surface)]/90 p-3 shadow-xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
            <div className="flex items-center gap-1.5">
              <HeartHandshake className="h-4 w-4 text-pink-500" />
              <span className="text-xs font-bold text-[var(--text)]">PawBridge</span>
            </div>
            <span className="rounded-md bg-pink-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-pink-500">
              Concept
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-[var(--bg)] p-2">
              <div className="h-1.5 w-12 rounded bg-pink-500/50" />
              <div className="mt-1.5 h-1.5 w-16 rounded bg-[var(--muted)]/30" />
            </div>
            <div className="rounded-lg bg-[var(--bg)] p-2">
              <div className="h-1.5 w-12 rounded bg-violet-500/50" />
              <div className="mt-1.5 h-1.5 w-16 rounded bg-[var(--muted)]/30" />
            </div>
          </div>
          <div className="mt-2 text-[10px] text-[var(--muted)]">
            Rescue • Adoption • Volunteers
          </div>
        </div>
      ) : null}
    </div>
  );
}
