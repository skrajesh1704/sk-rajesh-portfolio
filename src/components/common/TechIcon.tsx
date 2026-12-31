import {
  Blocks,
  Box,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Github,
  Globe,
  Layers,
  Network,
  PackageCheck,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
} from 'lucide-react';

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export function TechIcon({ iconKey, className = 'h-5 w-5' }: TechIconProps) {
  switch (iconKey) {
    case 'flutter':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} text-sky-500`} aria-hidden="true">
          <path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z" />
        </svg>
      );
    case 'dart':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} text-cyan-500`} aria-hidden="true">
          <path d="M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895zm.679.679v11.787c.002.543.021 1.024.498 1.508L10.204 23h8.533v-4.263L4.784 4.784z" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={`${className} text-sky-400`} aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'typescript':
      return (
        <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-blue-600 text-[10px] font-bold text-white">
          TS
        </span>
      );
    case 'javascript':
      return (
        <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-amber-400 text-[10px] font-bold text-slate-950">
          JS
        </span>
      );
    case 'html5':
      return <FileCode2 className={`${className} text-orange-500`} />;
    case 'css3':
      return <Code2 className={`${className} text-blue-500`} />;
    case 'nodejs':
      return <Server className={`${className} text-emerald-500`} />;
    case 'express':
      return <Terminal className={`${className} text-slate-500 dark:text-slate-300`} />;
    case 'bloc':
      return <Blocks className={`${className} text-violet-500`} />;
    case 'freezed':
      return <Sparkles className={`${className} text-indigo-400`} />;
    case 'architecture':
      return <Cpu className={`${className} text-violet-500`} />;
    case 'layers':
      return <Layers className={`${className} text-blue-500`} />;
    case 'solid':
      return <ShieldCheck className={`${className} text-emerald-500`} />;
    case 'api':
      return <Globe className={`${className} text-blue-500`} />;
    case 'dio':
      return <Network className={`${className} text-cyan-500`} />;
    case 'getit':
      return <PackageCheck className={`${className} text-violet-500`} />;
    case 'dartz':
      return <Smartphone className={`${className} text-fuchsia-500`} />;
    case 'mysql':
      return <Database className={`${className} text-sky-600 dark:text-sky-400`} />;
    case 'sql':
      return <Database className={`${className} text-indigo-500`} />;
    case 'git':
      return <GitBranch className={`${className} text-orange-500`} />;
    case 'github':
      return <Github className={`${className} text-slate-700 dark:text-slate-200`} />;
    case 'postman':
      return <Send className={`${className} text-orange-500`} />;
    case 'docker':
      return <Box className={`${className} text-sky-500`} />;
    case 'firebase':
      return <Flame className={`${className} text-amber-500`} />;
    default:
      return <Code2 className={`${className} text-violet-500`} />;
  }
}
