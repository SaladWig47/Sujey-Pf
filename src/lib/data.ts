import type { Project, Experience, Skill, Certification, Language } from '@/lib/types';
import { Code, Database, Palette, Smartphone, GitBranch, Linkedin, Github, Twitter, Layers, Award, Briefcase, BarChart2, Sparkles, DollarSign, BrainCircuit } from 'lucide-react';

export const initialProjects: Project[] = [
  {
    id: '1',
    title: 'Personal Portfolio Website',
    description: 'The very website you are on right now! A dynamic, interactive portfolio built with Next.js to showcase my skills and projects.',
    imageUrl: 'https://placehold.co/600x400.png',
    projectUrl: '#',
    githubUrl: '#',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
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
    type: 'volunteer',
  },
  {
    id: '2',
    company: 'Skill Savvy Intern',
    role: 'Frontend Web Developer',
    period: 'Nov 2024 - Dec 2024',
    description: 'Accomplished 3 frontend web-related tasks within a 2-month internship, utilizing HTML5, CSS, and other modern web technologies.',
    type: 'professional',
  },
  {
    id: '3',
    company: 'VIT Bhopal University',
    role: 'Hostel Discipline Committee Member',
    period: 'Jan 2024 - May 2024',
    description: 'Maintained discipline within the hostel, resolved conflicts between students, and ensured adherence to hostel regulations.',
    type: 'volunteer',
  }
];

export const initialSkills: Skill[] = [
  { name: 'Frontend', icon: Code },
  { name: 'Project Management', icon: Briefcase },
  { name: 'Marketing Analytics', icon: BarChart2 },
  { name: 'AI Prompting', icon: Sparkles },
  { name: 'Business Analytics', icon: DollarSign },
  { name: 'AI/ML', icon: BrainCircuit },
];

export const initialCertifications: Certification[] = [
    {
      id: '1',
      name: 'IELTS Academic',
      issuer: 'IDP IELTS (MOD IELTS)',
      date: 'Issued Jun 2025 · Expires Jun 2027',
      credentialId: '25IA503474PANS003A',
      credentialUrl: 'https://drive.google.com/file/d/1IiMdAuXkaKM_l4nPdybWdbMEZBV0SoY7/view?usp=sharing',
      skills: ['English as a Second Language (ESL)', 'Academic English'],
    },
    {
      id: '2',
      name: 'Foundations of Project Management',
      issuer: 'Coursera',
      date: 'Issued May 2025',
      credentialId: '8BU3VH9VCCQY',
      credentialUrl: 'https://drive.google.com/file/d/1d4AhaVBhNDxP4aYK-kWHIB0yY_phmQfg/view?usp=drive_link',
      skills: ['Project Management', 'Strategic Thinking', 'Business Communications', 'Strategy and Operations', 'Organizational Culture', 'Career Development', 'Change Management', 'Organizational Development'],
    },
    {
      id: '3',
      name: 'Marketing Analytics',
      issuer: 'NPTEL',
      date: 'Issued May 2025',
      credentialId: 'NPTEL25MG45S114280154804713925',
      credentialUrl: 'https://drive.google.com/file/d/1hrHGM41uliWqwdldzLGaTa6ESEIRqolM/view?usp=drive_link',
      skills: ['Marketing Analytics'],
    },
    {
        id: '4',
        name: 'Accenture North America - Project Management Job Simulation',
        issuer: 'Forage',
        date: 'Issued Jan 2025',
        credentialId: '7XTwLTfNY5bt2mpyz',
        credentialUrl: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/T6kdcdKSTfg2aotxT/tHFz7Bfjmh35DXQv6_T6kdcdKSTfg2aotxT_cWvFkCvajJL6uB6Lq_1737992358331_completion_certificate.pdf',
        skills: ['Project Management'],
    },
    {
        id: '5',
        name: 'Cloud Computing',
        issuer: 'NPTEL',
        date: 'Issued Apr 2024',
        credentialId: 'NPTEL24CS17S352903389',
        credentialUrl: 'https://drive.google.com/file/d/1a-g_lOfaI3PN3FxOVZy25ZO5q9oteb1E/view?usp=drive_link',
        skills: ['Cloud Computing'],
    },
    {
        id: '6',
        name: 'The Bits and Bytes of Computer Networking',
        issuer: 'Coursera',
        date: 'Issued Dec 2023',
        credentialId: 'GR8FHK346769',
        credentialUrl: 'https://drive.google.com/file/d/1cjlME4JYP4cpze5v1z-osEncJ9aJnWtf/view?usp=drive_link',
        skills: ['Computer Networking'],
    },
    {
        id: '7',
        name: 'Python Essentials',
        issuer: 'Vityarthi',
        date: 'Issued May 2023',
        credentialId: '100305034306126809',
        credentialUrl: 'https://drive.google.com/file/d/162pH4iWUR0w4AB-Bm-fD7ecMF6QD0vjJ/view?usp=drive_link',
        skills: ['Python'],
    },
]

export const languages: Language[] = [
  { name: 'English', proficiency: 'Professional working proficiency' },
  { name: 'Tamil', proficiency: 'Native or bilingual proficiency' },
];

export const socialLinks = [
    { name: 'GitHub', icon: Github, url: 'https://github.com/SaladWig47' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/sujeyvigram/' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com' },
];
