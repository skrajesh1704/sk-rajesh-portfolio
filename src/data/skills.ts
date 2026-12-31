import type { SkillCategory } from '../types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    id: 'mobile',
    title: 'Mobile Development',
    description: 'Cross-platform mobile engineering with production Flutter.',
    skills: [
      { name: 'Flutter', iconKey: 'flutter', level: 'core' },
      { name: 'Dart', iconKey: 'dart', level: 'core' },
    ],
  },
  {
    id: 'state-management',
    title: 'State Management',
    description: 'Predictable state flows and immutable data modeling.',
    skills: [
      { name: 'BLoC', iconKey: 'bloc', level: 'core' },
      { name: 'Freezed', iconKey: 'freezed', level: 'core' },
    ],
  },
  {
    id: 'architecture',
    title: 'Architecture',
    description: 'Maintainable, modular, and testable codebases.',
    skills: [
      { name: 'Clean Architecture', iconKey: 'architecture', level: 'core' },
      { name: 'Feature-First Architecture', iconKey: 'layers', level: 'core' },
      { name: 'SOLID Principles', iconKey: 'solid', level: 'core' },
    ],
  },
  {
    id: 'api-integration',
    title: 'API Integration',
    description: 'Reliable networking, interceptors, and error handling.',
    skills: [
      { name: 'REST APIs', iconKey: 'api', level: 'core' },
      { name: 'Dio', iconKey: 'dio', level: 'core' },
    ],
  },
  {
    id: 'di-fp',
    title: 'Dependency Injection & Functional Programming',
    description: 'Decoupled service locators and type-safe failure handling.',
    skills: [
      { name: 'GetIt', iconKey: 'getit', level: 'core' },
      { name: 'Dartz', iconKey: 'dartz', level: 'core' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational data modeling and structured querying.',
    skills: [
      { name: 'MySQL', iconKey: 'mysql', level: 'core' },
      { name: 'SQL', iconKey: 'sql', level: 'core' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    description: 'Responsive web interfaces and modern frontend tooling.',
    skills: [
      { name: 'HTML5', iconKey: 'html5', level: 'core' },
      { name: 'CSS3', iconKey: 'css3', level: 'core' },
      { name: 'JavaScript', iconKey: 'javascript', level: 'core' },
      { name: 'React', iconKey: 'react', level: 'learning' },
      { name: 'TypeScript', iconKey: 'typescript', level: 'learning' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Expanding into server-side JavaScript and API design.',
    skills: [
      { name: 'Node.js', iconKey: 'nodejs', level: 'learning' },
      { name: 'Express.js', iconKey: 'express', level: 'learning' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    description: 'Daily workflow, version control, API testing, and containers.',
    skills: [
      { name: 'Git', iconKey: 'git', level: 'core' },
      { name: 'GitHub', iconKey: 'github', level: 'core' },
      { name: 'Postman', iconKey: 'postman', level: 'core' },
      { name: 'Docker', iconKey: 'docker', level: 'learning' },
      { name: 'Firebase', iconKey: 'firebase', level: 'learning' },
    ],
  },
];
