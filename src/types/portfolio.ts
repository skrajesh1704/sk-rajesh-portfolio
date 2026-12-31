export type ThemeMode = 'light' | 'dark';

export interface SocialLinks {
  linkedin: string;
  github: string;
  email: string;
}

export interface ProfileData {
  greeting: string;
  name: string;
  shortName: string;
  headline: string;
  heroDescription: string;
  aboutParagraphs: string[];
  yearsOfExperienceLabel: string;
  portraitSrc: string;
  portraitLightSrc: string;
  portraitAlt: string;
  cvUrl: string;
  social: SocialLinks;
  highlights: {
    label: string;
    value: string;
  }[];
  interests: string[];
}

export type SkillLevel = 'core' | 'learning';

export interface SkillItem {
  name: string;
  iconKey: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export type ProjectCategoryFilter = 'All' | 'Mobile' | 'Web';

export type ProjectStatus = 'Live' | 'In Development' | 'Planned / Early Stage';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  category: Exclude<ProjectCategoryFilter, 'All'>;
  categoryLabel: string;
  status: ProjectStatus;
  duration?: string;
  description: string;
  longDescription: string;
  highlights: string[];
  technologies: {
    name: string;
    note?: string;
  }[];
  liveUrl?: string;
  githubUrl?: string;
  accentFrom: string;
  accentTo: string;
  mockupType: 'photografeed' | 'spendly' | 'fittrack' | 'pawbridge';
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  employmentType?: string;
  duration: string;
  description?: string;
  domains?: string[];
  projectNote?: string;
  current?: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  boardOrUniversity?: string;
  degree: string;
  field: string;
  duration: string;
  grade?: string;
  skills?: string[];
  note?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  certificateImage?: string;
}
