import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: 'photografeed',
    title: 'PhotograFeed',
    category: 'Web',
    categoryLabel: 'Photography Website',
    status: 'Live',
    duration: 'October 2022 – March 2024',
    description:
      'PhotograFeed is a photography showcase platform that displays high-quality photographs selected through competitions organized by a photography group.',
    longDescription:
      'Built as a freelance web developer for a photography community of approximately 500 members, PhotograFeed curates and presents winning and selected photographs from community-organized competitions in a clean, distraction-free gallery experience.',
    highlights: [
      'Community of approximately 500 members',
      'Photography competition showcase',
      'Selected high-quality photography curation',
      'Freelance / self-employed project',
    ],
    technologies: [
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'JavaScript' },
    ],
    liveUrl: 'https://photografeed.in/',
    accentFrom: '#8B5CF6',
    accentTo: '#3B82F6',
    mockupType: 'photografeed',
  },
  {
    id: 'spendly',
    title: 'Spendly – Expense Tracker',
    category: 'Mobile',
    categoryLabel: 'Mobile Application',
    status: 'In Development',
    description:
      'Personal finance and expense tracking application designed to help users manage expenses, monitor spending and understand their financial habits.',
    longDescription:
      'Spendly is an ongoing Flutter mobile application focused on clean architecture and predictable state management with BLoC. The project is actively in development to deliver clear daily expense logging, categorized spending views, and personal finance insights.',
    highlights: [
      'Expense logging and category organization (in progress)',
      'Structured with Flutter & BLoC state management',
      'Focused on clean, responsive mobile UX',
    ],
    technologies: [
      { name: 'Flutter' },
      { name: 'Dart' },
      { name: 'BLoC' },
      { name: 'Firebase', note: 'Planned / evaluating' },
    ],
    accentFrom: '#7C3AED',
    accentTo: '#06B6D4',
    mockupType: 'spendly',
  },
  {
    id: 'fittrack',
    title: 'FitTrack – Fitness Tracker',
    category: 'Mobile',
    categoryLabel: 'Mobile Application',
    status: 'In Development',
    description:
      'Fitness tracking application designed to help users track workouts, monitor fitness progress and manage personal fitness goals.',
    longDescription:
      'FitTrack is a Flutter mobile application currently under development, built to provide a structured workout log, personal goal tracking, and progress summaries with modular Dart architecture.',
    highlights: [
      'Workout tracking and personal fitness goals (in progress)',
      'Built with Flutter & Dart',
      'Designed for clean daily tracking workflows',
    ],
    technologies: [
      { name: 'Flutter' },
      { name: 'Dart' },
      { name: 'REST API', note: 'Planned' },
    ],
    accentFrom: '#3B82F6',
    accentTo: '#10B981',
    mockupType: 'fittrack',
  },
  {
    id: 'pawbridge',
    title: 'PawBridge – Dog Welfare Platform',
    category: 'Web',
    categoryLabel: 'Web Application',
    status: 'Planned / Early Stage',
    description:
      'A dog welfare platform connecting animal lovers, volunteers, rescue organizations, veterinarians and potential adopters.',
    longDescription:
      'PawBridge is an early-stage full-stack web concept aimed at unifying dog rescue reporting, adoption coordination, volunteer participation, veterinary support, and community engagement into a single accessible platform.',
    highlights: [
      'Planned: Dog rescue reporting & adoption management',
      'Planned: Donation support & volunteer participation',
      'Planned: Community engagement for rescuers & adopters',
    ],
    technologies: [
      { name: 'React', note: 'Planned' },
      { name: 'Node.js', note: 'Planned' },
      { name: 'MongoDB', note: 'Planned' },
    ],
    accentFrom: '#EC4899',
    accentTo: '#8B5CF6',
    mockupType: 'pawbridge',
  },
];
