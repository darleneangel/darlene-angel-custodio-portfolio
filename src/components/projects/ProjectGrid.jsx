// src/components/projects/ProjectGrid.jsx

import { useState } from "react";
import { ProjectCard } from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export function ProjectGrid({ projects }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="w-full px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      {/* GRID CONTAINER */}
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
        {projects?.map((project) => (
          <ProjectCard
            key={project.id || project.title}
            project={project}
            onSelect={(proj) => setSelectedProject(proj)}
          />
        ))}
      </div>

      {/* POPUP MODAL */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}