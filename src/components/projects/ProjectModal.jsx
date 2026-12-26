// src/components/projects/ProjectModal.jsx

import { AnimatePresence, motion } from "framer-motion";
import ProjectGallery from "./ProjectGallery";

import {
  FaArrowUpRightFromSquare,
  FaGithub,
  FaXmark,
  FaCode,
  FaSitemap,
  FaCircleCheck,
} from "react-icons/fa6";

import ProjectLinks from "./ProjectLinks";
import ProjectOverview from "./ProjectOverview";
import ProjectArchitecture from "./ProjectArchitecture";

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  // Include cover first, followed by project images (without duplicates)
  const galleryImages = [
    ...(project.cover ? [project.cover] : []),
    ...(project.images || []).filter((img) => img !== project.cover),
  ];

  return (
    <AnimatePresence>
      {/* BACKDROP */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[100] bg-[#0E0C0F]/75 backdrop-blur-md"
      />

      {/* MODAL WRAPPER (Centers modal properly on all screen sizes) */}
      <div className="fixed inset-0 z-[101] flex items-center justify-center p-3 sm:p-6 lg:p-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="relative flex max-h-[90vh] w-full max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-2xl border border-[#EBC9D7] bg-white shadow-2xl dark:border-[#2A242D] dark:bg-[#0E0C0F] sm:max-w-xl md:max-w-3xl lg:max-w-5xl lg:rounded-[2rem]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* CLOSE BUTTON */}
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 z-30 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#2D2530]/80 text-xs text-white backdrop-blur-md transition hover:scale-105 hover:bg-[#9F3F67] dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F] sm:right-4 sm:top-4 sm:h-9 sm:w-9 sm:text-sm"
            aria-label="Close project details"
          >
            <FaXmark />
          </button>

          {/* SCROLLABLE BODY CONTAINER */}
          <div className="w-full overflow-y-auto overflow-x-hidden">
            {/* MEDIA GALLERY SECTION */}
            <section className="relative bg-[#FDF0F5]/60 p-3 dark:bg-[#171419] sm:p-5">
              <ProjectGallery images={galleryImages} title={project.title} />
            </section>

            {/* Modal Links Container */}
            <div className="mt-4 flex justify-center border-t border-[#EBC9D7]/50 px-3 pt-3 dark:border-[#2A242D] sm:mt-6 sm:px-6 sm:pt-4">
              <ProjectLinks project={project} />
            </div>

            {/* MAIN CONTENT */}
            <section className="mx-auto w-full max-w-5xl px-4 py-5 sm:px-6 lg:px-8 lg:py-10">
              <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:gap-8">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2 sm:mb-3">
                    <span className="rounded-full bg-[#FDF0F5] px-2.5 py-1 text-[8px] font-black uppercase tracking-widest text-[#9F3F67] dark:bg-[#231B24] dark:text-[#E57BA3] sm:px-3 sm:py-1.5">
                      {project.category}
                    </span>
                    <span className="text-[8px] font-bold uppercase tracking-widest text-[#6B6268] dark:text-zinc-400">
                      {project.year}
                    </span>
                  </div>

                  <h1 className="text-xl font-black leading-tight tracking-tight text-[#2D2530] dark:text-[#F7F3F5] sm:text-3xl lg:text-4xl">
                    {project.title}
                  </h1>

                  <p className="mt-2 text-xs leading-6 text-[#6B6268] dark:text-zinc-400 sm:mt-3 sm:text-sm sm:leading-7">
                    {project.tagline}
                  </p>
                </div>

                <div className="hidden text-right lg:block">
                  <p className="text-[8px] font-black uppercase tracking-[0.3em] text-[#6B6268] dark:text-zinc-500">
                    ID
                  </p>
                  <p className="mt-1 font-serif text-2xl italic uppercase text-[#EBC9D7] dark:text-[#3F3542]">
                    {project.id}
                  </p>
                </div>
              </div>

              {/* EXTERNAL LINKS */}
              <div className="mt-4 flex flex-wrap gap-2 sm:mt-6">
                {project.live && project.live !== "#" && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#2D2530] px-3.5 py-2 text-[8px] font-black uppercase tracking-widest text-white transition hover:-translate-y-0.5 hover:bg-[#9F3F67] dark:bg-white dark:text-[#2D2530] dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F] sm:px-4 sm:py-2.5 sm:text-[9px]"
                  >
                    <FaArrowUpRightFromSquare /> Live Demo
                  </a>
                )}

                {project.github && project.github !== "#" && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#EBC9D7] px-3.5 py-2 text-[8px] font-black uppercase tracking-widest text-[#6B6268] transition hover:-translate-y-0.5 hover:border-[#9F3F67] hover:text-[#9F3F67] dark:border-[#3F3542] dark:text-zinc-300 dark:hover:border-[#E57BA3] dark:hover:text-[#E57BA3] sm:px-4 sm:py-2.5 sm:text-[9px]"
                  >
                    <FaGithub /> Repository
                  </a>
                )}
              </div>

              {/* Project Overview & Architecture Cards */}
              <div className="mt-5 space-y-4 sm:mt-6">
                <ProjectOverview overview={project.overview} />
                <ProjectArchitecture architecture={project.architecture} />
              </div>

              {/* SOLUTION HIGHLIGHT */}
              {project.overview?.solution && (
                <div className="mt-4 rounded-xl border border-[#EBC9D7] bg-[#FDF0F5] p-3.5 dark:border-[#3F3542] dark:bg-[#1A151C] sm:mt-5 sm:rounded-2xl sm:p-5">
                  <div className="flex gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#9F3F67] text-xs text-white dark:bg-[#E57BA3] dark:text-[#0E0C0F] sm:h-9 sm:w-9 sm:rounded-xl">
                      <FaCircleCheck />
                    </div>
                    <div>
                      <p className="text-[8px] font-black uppercase tracking-[0.2em] text-[#9F3F67] dark:text-[#E57BA3] sm:text-[9px]">
                        Solution
                      </p>
                      <p className="mt-1 text-xs leading-5 text-[#6B6268] dark:text-zinc-300 sm:text-sm sm:leading-6">
                        {project.overview.solution}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* FEATURES AND TECHNICAL ARCHITECTURE */}
              <div className="mt-6 grid gap-6 sm:mt-10 lg:grid-cols-2 lg:gap-8">
                {/* KEY FEATURES */}
                <div>
                  <SectionLabel>Key Features</SectionLabel>
                  <div className="mt-3 grid gap-2 sm:mt-4 sm:grid-cols-2">
                    {project.features?.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 rounded-xl border border-[#EBC9D7]/70 p-2.5 dark:border-[#2A242D] sm:p-3"
                      >
                        <FaCircleCheck className="shrink-0 text-[10px] text-[#9F3F67] dark:text-[#E57BA3]" />
                        <span className="text-[9px] font-bold text-[#6B6268] dark:text-zinc-300 sm:text-[10px]">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* TECH STACK & ARCHITECTURE */}
                <div>
                  <SectionLabel>System Architecture & Tech</SectionLabel>
                  <div className="mt-3 space-y-4 sm:mt-4 sm:space-y-5">
                    <div>
                      <div className="mb-1.5 flex items-center gap-2">
                        <FaCode className="text-[10px] text-[#9F3F67] dark:text-[#E57BA3]" />
                        <span className="text-[8px] font-black uppercase tracking-widest text-[#6B6268] dark:text-zinc-400 sm:text-[9px]">
                          Technologies Used
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {project.technologies?.map((tech, idx) => (
                          <span
                            key={idx}
                            className="rounded-lg border border-[#EBC9D7]/80 bg-white px-2 py-1 text-[8px] font-bold text-[#2D2530] dark:border-[#2A242D] dark:bg-[#171419] dark:text-zinc-300 sm:px-2.5 sm:py-1.5 sm:text-[9px]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="mb-1.5 flex items-center gap-2">
                        <FaSitemap className="text-[10px] text-[#9F3F67] dark:text-[#E57BA3]" />
                        <span className="text-[8px] font-black uppercase tracking-widest text-[#6B6268] dark:text-zinc-400 sm:text-[9px]">
                          Architecture Modules
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {project.architecture?.map((arch, idx) => (
                          <span
                            key={idx}
                            className="rounded-lg border border-[#EBC9D7]/60 bg-[#FDF0F5] px-2 py-1 text-[8px] font-bold text-[#9F3F67] dark:border-[#3F3542] dark:bg-[#231B24] dark:text-[#E57BA3] sm:px-2.5 sm:py-1.5 sm:text-[9px]"
                          >
                            {arch}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="h-px w-5 bg-[#9F3F67] dark:bg-[#E57BA3] sm:w-6" />
      <h2 className="text-[8px] font-black uppercase tracking-[0.2em] text-[#6B6268] dark:text-zinc-400 sm:text-[9px]">
        {children}
      </h2>
    </div>
  );
}