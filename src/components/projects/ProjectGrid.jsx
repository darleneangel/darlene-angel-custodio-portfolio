// src/components/projects/ProjectGrid.jsx

import { useState } from "react";
import { FaFolderOpen } from "react-icons/fa6";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export function ProjectGrid({ projects = [] }) {
  const [selectedProject, setSelectedProject] = useState(null);

  if (!projects.length) {
    return (
      <div className="px-4 py-12 text-center sm:px-6">
        <div className="mx-auto max-w-sm rounded-2xl border border-dashed border-[#EBC9D7] bg-[#FDF0F5]/50 p-6 dark:border-[#3F3542] dark:bg-[#171419]/60">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl text-[#9F3F67] shadow-sm dark:bg-[#231B24] dark:text-[#E57BA3]">
            <FaFolderOpen />
          </div>
          <h3 className="mt-3 text-sm font-black text-[#2D2530] dark:text-[#F7F3F5]">
            No projects found
          </h3>
          <p className="mt-1 text-xs text-[#6B6268] dark:text-zinc-400">
            More projects will be added to this category soon.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="w-full px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      {/* GRID CONTAINER */}
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
        {projects.map((project) => (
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

export default ProjectGrid;