import type { Project, Experience, Skill } from '@/lib/types';
import { Code, Database, Palette, Smartphone, GitBranch, Linkedin, Github, Twitter, Layers } from 'lucide-react';

export const initialProjects: Project[] = [
  {
    id: '1',
    title: 'Project Alpha',
    description: 'A web application for managing tasks and collaborating with teams in real-time. Built with modern web technologies.',
    imageUrl: 'https://placehold.co/600x400.png',
    projectUrl: '#',
    githubUrl: '#',
    tags: ['React', 'Node.js', 'Firebase'],
  },
  {
    id: '2',
    title: 'Project Beta',
    description: 'An e-commerce platform with a focus on user experience and performance. Includes payment gateway integration.',
    imageUrl: 'https://placehold.co/600x400.png',
    projectUrl: '#',
    githubUrl: '#',
    tags: ['Next.js', 'Stripe', 'Tailwind CSS'],
  },
  {
    id: '3',
    title: 'Project Gamma',
    description: 'A mobile app for tracking personal fitness goals and daily activity. Available on both iOS and Android.',
    imageUrl: 'https://placehold.co/600x400.png',
    projectUrl: '#',
    githubUrl: '#',
    tags: ['React Native', 'GraphQL', 'PostgreSQL'],
  },
];

export const initialExperience: Experience[] = [
  {
    id: '1',
    company: 'VIT Bhopal University',
    role: 'Hostel Mess Committee Member',
    period: 'Jan 2025 - Present',
    description: 'Responsible for ensuring the quality of food and hygiene in the hostel mess, addressing student concerns, and coordinating with vendors.',
  },
  {
    id: '2',
    company: 'Skill Savvy Intern',
    role: 'Frontend Web Developer',
    period: 'Nov 2024 - Dec 2024',
    description: 'Accomplished 3 frontend web-related tasks within a 2-month internship, utilizing HTML5, CSS, and other modern web technologies.',
  },
  {
    id: '3',
    company: 'VIT Bhopal University',
    role: 'Hostel Discipline Committee Member',
    period: 'Jan 2024 - May 2024',
    description: 'Maintained discipline within the hostel, resolved conflicts between students, and ensured adherence to hostel regulations.',
  }
];

export const initialSkills: Skill[] = [
  { name: 'Frontend', icon: Code },
  { name: 'Backend', icon: Database },
  { name: 'UI/UX Design', icon: Palette },
  { name: 'Mobile Dev', icon: Smartphone },
  { name: 'Version Control', icon: GitBranch },
  { name: 'Full-Stack', icon: Layers },
];

export const socialLinks = [
    { name: 'GitHub', icon: Github, url: 'https://github.com' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com' },
];
