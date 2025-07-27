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
    company: 'Tech Solutions Inc.',
    role: 'Senior Frontend Developer',
    period: '2020 - Present',
    description: 'Leading the development of user-facing features for our flagship product. Mentoring junior developers and improving code quality standards across the team.',
  },
  {
    id: '2',
    company: 'Web Wizards LLC',
    role: 'Frontend Developer',
    period: '2018 - 2020',
    description: 'Developed and maintained responsive websites for various clients. Collaborated with designers and backend developers to implement pixel-perfect, high-performance UIs.',
  },
  {
    id: '3',
    company: 'Creative Designs Co.',
    role: 'Junior Web Developer',
    period: '2016 - 2018',
    description: 'Assisted in building and testing websites. Gained foundational experience in HTML, CSS, JavaScript, and working in an agile environment.',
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
