"use client";

import React, { useState } from 'react';
import type { Project, Experience, Skill, Certification, Language } from '@/lib/types';
import { initialProjects, initialExperience, initialSkills, initialCertifications, languages } from '@/lib/data';

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { HeroSection } from '@/components/sections/hero-section';
import { AboutSection } from '@/components/sections/about-section';
import { ProjectsSection } from '@/components/sections/projects-section';
import { ExperienceSection } from '@/components/sections/experience-section';
import { SkillsSection } from '@/components/sections/skills-section';
import { CertificationsSection } from '@/components/sections/certifications-section';
import { LanguagesSection } from '@/components/sections/languages-section';
import { ContactSection } from '@/components/sections/contact-section';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [experience] = useState<Experience[]>(initialExperience);
  const [skills] = useState<Skill[]>(initialSkills);
  const [certifications] = useState<Certification[]>(initialCertifications);
  const [knownLanguages] = useState<Language[]>(languages);

  const addProject = (project: Omit<Project, 'id'>) => {
    setProjects(prev => [{ ...project, id: Date.now().toString() }, ...prev]);
  };

  const updateProject = (updatedProject: Project) => {
    setProjects(prev => prev.map(p => p.id === updatedProject.id ? updatedProject : p));
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ExperienceSection experiences={experience} />
        <SkillsSection skills={skills} />
        <CertificationsSection certifications={certifications} />
        <LanguagesSection languages={knownLanguages} />
        <ProjectsSection 
          projects={projects}
          onAddProject={addProject}
          onUpdateProject={updateProject}
          onDeleteProject={deleteProject}
        />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
