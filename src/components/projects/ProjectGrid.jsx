// src/components/projects/ProjectGrid.jsx

import { useState } from "react";
import { ProjectCard } from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export function ProjectGrid({ projects }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="py-12">
      {/* GRID CONTAINER */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects?.map((project) => (
          <ProjectCard
            key={project.id || project.title}
            project={project}
            onSelect={(proj) => setSelectedProject(proj)}
          />
        ))}
      </div>

      {/* POPUP MODAL (Renders only when selectedProject is not null) */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}