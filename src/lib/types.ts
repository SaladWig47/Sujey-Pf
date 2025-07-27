import type { LucideProps } from 'lucide-react';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  projectUrl?: string;
  githubUrl?: string;
  tags: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  type: 'professional' | 'volunteer';
}

export interface Skill {
  name: string;
  icon?: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
}

export interface Certification {
    id: string;
    name: string;
    issuer: string;
    date: string;
    credentialId: string;
    credentialUrl?: string;
    skills?: string[];
}

export interface Language {
  name: string;
  proficiency: string;
}
