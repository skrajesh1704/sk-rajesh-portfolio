import portraitImage from '../assets/rj-portrait.png';
import portraitLightImage from '../assets/rj-portrait-light.jpg';
import type { ProfileData } from '../types/portfolio';

const configuredGithub = import.meta.env.VITE_GITHUB_URL?.trim();
const configuredEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim();
const configuredCvUrl = import.meta.env.VITE_CV_URL?.trim();

export const profileData: ProfileData = {
  greeting: "👋 Hello, I'm",
  name: 'Sk Rajesh (RJ)',
  shortName: 'RJ',
  headline: 'Flutter Developer | Software Engineer | Full-Stack Developer',
  heroDescription:
    'I build beautiful, scalable and user-centric applications across mobile and web. Passionate about turning ideas into seamless digital experiences.',
  aboutParagraphs: [
    'I am a Software Developer with 2+ years of professional experience specializing in Flutter and Dart, passionate about building scalable, maintainable, and high-performance applications.',
    'Currently working at Aiinhome Technologies Pvt. Ltd., contributing to enterprise-level aviation and airport operations management applications.',
    'My technical expertise includes Flutter, Dart, BLoC, Freezed, Feature-First Clean Architecture, SOLID Principles, REST APIs, Dio, GetIt, Dartz, MySQL and Git.',
    'Alongside my Flutter expertise, I am expanding my knowledge of Node.js, backend development, database management and REST API design to grow into a Full-Stack Software Engineer.',
    'I enjoy solving complex engineering problems, writing clean and maintainable code, learning new technologies and collaborating with teams to deliver reliable software solutions.',
  ],
  yearsOfExperienceLabel: '2+ Years Experience',
  portraitSrc: portraitImage,
  portraitLightSrc: portraitLightImage,
  portraitAlt: 'Sk Rajesh (RJ) — Flutter Developer & Software Engineer',
  cvUrl: configuredCvUrl || '/Sk_Rajesh_CV.pdf',
  social: {
    linkedin: 'https://www.linkedin.com/in/sk-rajesh-1a498b165/',
    github: configuredGithub || '',
    email: configuredEmail || '',
  },
  highlights: [
    { label: 'Experience', value: '2+ Years' },
    { label: 'Primary Stack', value: 'Flutter & Dart' },
    { label: 'Current Role', value: 'Software Developer' },
    { label: 'Growing Into', value: 'Full-Stack Engineering' },
  ],
  interests: [
    'Clean Architecture',
    'Cross-Platform Mobile Apps',
    'Backend & REST API Design',
    'Database Management',
    'Full-Stack Engineering',
  ],
};
