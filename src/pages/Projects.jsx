// src/pages/Projects.jsx

import { useMemo, useState } from "react";

import ProjectsHero from "../components/projects/ProjectsHero";
import ProjectFilters from "../components/projects/ProjectFilters";
import ProjectGrid from "../components/projects/ProjectGrid";
import ProjectModal from "../components/projects/ProjectModal";

import projectsData from "../data/projectsData";

function Projects() {
  
  const [activeFilter, setActiveFilter] =
    useState("All");

  const [selectedProject, setSelectedProject] =
    useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") {
      return projectsData;
    }

    return projectsData.filter(
      (project) =>
        project.category === activeFilter
    );
  }, [activeFilter]);

  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950">

      <ProjectsHero
        projectCount={projectsData.length}
      />

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12">

        {/* FILTER */}

        <div className="sticky top-16 z-30 -mx-5 mb-8 border-b border-zinc-200/70 bg-white/80 px-5 backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">

          <div className="mx-auto max-w-7xl">
            <ProjectFilters
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
            />
          </div>

        </div>

        {/* PROJECT CAROUSEL */}

        <ProjectGrid
          projects={filteredProjects}
          onProjectClick={setSelectedProject}
        />

      </section>

      {/* MODAL */}

      <ProjectModal
        project={selectedProject}
        onClose={() =>
          setSelectedProject(null)
        }
      />

    </main>
  );
}

export default Projects;