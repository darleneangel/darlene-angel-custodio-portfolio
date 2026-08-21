import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "./ProjectCard";

function ProjectGrid({
  projects,
  onProjectClick,
}) {
  return (
    <AnimatePresence mode="wait">

      <motion.div
        key={projects.map((project) => project.id).join("-")}
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        exit={{
          opacity: 0,
        }}
        transition={{
          duration: 0.3,
        }}
        className="
          grid
          auto-rows-[minmax(250px,auto)]
          gap-4
          sm:grid-cols-2
          lg:grid-cols-3
        "
      >

        {projects.map((project, index) => (

          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onClick={() => onProjectClick(project)}
          />

        ))}

      </motion.div>

    </AnimatePresence>
  );
}

export default ProjectGrid;