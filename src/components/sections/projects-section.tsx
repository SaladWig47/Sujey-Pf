"use client";

import React, { useState } from 'react';
import type { Project } from '@/lib/types';
import { ProjectCard } from '@/components/project-card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { ProjectForm } from '@/components/project-form';

interface ProjectsSectionProps {
  projects: Project[];
  onAddProject: (project: Omit<Project, 'id'>) => void;
  onUpdateProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
}

export function ProjectsSection({ projects, onAddProject, onUpdateProject, onDeleteProject }: ProjectsSectionProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const handleAddClick = () => {
    setEditingProject(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (project: Project) => {
    setEditingProject(project);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (projectData: Omit<Project, 'id'> | Project) => {
    if ('id' in projectData) {
      onUpdateProject(projectData);
    } else {
      onAddProject(projectData);
    }
    setIsFormOpen(false);
    setEditingProject(null);
  };

  return (
    <section id="projects" className="container py-16 md:py-24">
      <div className="mb-12 flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <h2 className="font-headline text-3xl font-bold md:text-4xl">
          Featured Projects
        </h2>
        <Button onClick={handleAddClick} className="bg-accent text-accent-foreground hover:bg-accent/90">
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Project
        </Button>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onEdit={() => handleEditClick(project)}
            onDelete={() => onDeleteProject(project.id)}
          />
        ))}
      </div>
      <ProjectForm
        isOpen={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSubmit={handleFormSubmit}
        project={editingProject}
      />
    </section>
  );
}
