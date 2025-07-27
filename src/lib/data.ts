import type { Project, Experience, Skill, Certification } from '@/lib/types';
import { Code, Database, Palette, Smartphone, GitBranch, Linkedin, Github, Twitter, Layers, Award } from 'lucide-react';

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

export const initialCertifications: Certification[] = [
    {
      id: '1',
      name: 'IELTS Academic',
      issuer: 'IDP IELTS (MOD IELTS)',
      date: 'Issued Jun 2025 · Expires Jun 2027',
      credentialId: '25IA503474PANS003A',
      skills: ['English as a Second Language (ESL)', 'Academic English'],
    },
    {
      id: '2',
      name: 'Foundations of Project Management',
      issuer: 'Coursera',
      date: 'Issued May 2025',
      credentialId: '8BU3VH9VCCQY',
      skills: ['Project Management', 'Strategic Thinking', 'Business Communications', 'Strategy and Operations', 'Organizational Culture', 'Career Development', 'Change Management', 'Organizational Development'],
    },
    {
      id: '3',
      name: 'Marketing Analytics',
      issuer: 'NPTEL',
      date: 'Issued May 2025',
      credentialId: 'NPTEL25MG45S114280154804713925',
      skills: ['Marketing Analytics'],
    },
    {
        id: '4',
        name: 'Accenture North America - Project Management Job Simulation',
        issuer: 'Forage',
        date: 'Issued Jan 2025',
        credentialId: '7XTwLTfNY5bt2mpyz',
        skills: ['Project Management'],
    },
    {
        id: '5',
        name: 'Cloud Computing',
        issuer: 'NPTEL',
        date: 'Issued Apr 2024',
        credentialId: 'NPTEL24CS17S352903389',
        skills: ['Cloud Computing'],
    },
    {
        id: '6',
        name: 'The Bits and Bytes of Computer Networking',
        issuer: 'Coursera',
        date: 'Issued Dec 2023',
        credentialId: 'GR8FHK346769',
        skills: ['Computer Networking'],
    },
    {
        id: '7',
        name: 'Python Essentials',
        issuer: 'Vityarthi',
        date: 'Issued May 2023',
        credentialId: '100305034306126809',
        skills: ['Python'],
    },
]

export const socialLinks = [
    { name: 'GitHub', icon: Github, url: 'https://github.com' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/sujeyvigram/' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com' },
];
