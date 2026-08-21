// src/components/projects/ProjectGrid.jsx

import { motion } from "framer-motion";

import {
  Swiper,
  SwiperSlide,
} from "swiper/react";

import {
  Navigation,
  A11y,
} from "swiper/modules";

import {
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa6";

import ProjectCard from "./ProjectCard";

import "swiper/css";

function ProjectGrid({
  projects,
  onProjectClick,
}) {
  return (
    <div className="relative">

      {/* =================================================
          CAROUSEL CONTROLS
      ================================================= */}

      <div className="mb-5 flex items-center justify-between">

        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400">
          {projects.length}{" "}
          {projects.length === 1
            ? "Project"
            : "Projects"}
        </p>

        <div className="flex gap-2">

          <button
            type="button"
            className="
              project-carousel-prev
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              border
              border-zinc-200
              bg-white
              text-zinc-500
              transition
              hover:border-violet-400
              hover:text-violet-500
              dark:border-zinc-800
              dark:bg-zinc-900
            "
            aria-label="Previous project"
          >
            <FaArrowLeft className="text-[10px]" />
          </button>

          <button
            type="button"
            className="
              project-carousel-next
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-full
              border
              border-zinc-200
              bg-white
              text-zinc-500
              transition
              hover:border-violet-400
              hover:text-violet-500
              dark:border-zinc-800
              dark:bg-zinc-900
            "
            aria-label="Next project"
          >
            <FaArrowRight className="text-[10px]" />
          </button>

        </div>

      </div>

      {/* =================================================
          CAROUSEL
      ================================================= */}

      <Swiper
        modules={[
          Navigation,
          A11y,
        ]}
        navigation={{
          prevEl: ".project-carousel-prev",
          nextEl: ".project-carousel-next",
        }}
        spaceBetween={16}
        slidesPerView={1.15}
        breakpoints={{
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
        className="!overflow-visible"
      >

        {projects.map((project, index) => (

          <SwiperSlide
            key={project.id}
            className="!h-auto"
          >

            <motion.div
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.08,
              }}
              className="h-full"
            >

              <ProjectCard
                project={project}
                onClick={() =>
                  onProjectClick(project)
                }
              />

            </motion.div>

          </SwiperSlide>

        ))}

      </Swiper>

    </div>
  );
}

export default ProjectGrid;