// src/components/projects/ProjectModal.jsx

import { AnimatePresence, motion } from "framer-motion";
import ProjectGallery from "./ProjectGallery";

import {
  FaArrowUpRightFromSquare,
  FaGithub,
  FaXmark,
  FaCode,
  FaLayerGroup,
  FaUserGear,
  FaCircleCheck,
  FaSitemap,
  FaBullseye,
} from "react-icons/fa6";

import ProjectLinks from "./ProjectLinks";
import ProjectOverview from "./ProjectOverview";
import ProjectArchitecture from "./ProjectArchitecture";

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  // Fallback array for ProjectGallery
  const galleryImages =
    project.images && project.images.length > 0
      ? project.images
      : project.cover
      ? [project.cover]
      : [];

  return (
    <AnimatePresence>
      {/* BACKDROP */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md"
      />

      {/* MODAL CONTAINER */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed inset-2 z-[101] my-auto flex max-h-[92vh] max-w-6xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 sm:inset-6 md:inset-auto md:left-1/2 md:top-1/2 md:h-fit md:max-h-[90vh] md:w-[92vw] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-[2rem]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-30 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/50 text-xs text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/80 sm:right-4 sm:top-4 sm:h-10 sm:w-10 sm:text-base"
          aria-label="Close project details"
        >
          <FaXmark />
        </button>

        <div className="w-full overflow-y-auto">
          {/* MEDIA GALLERY SECTION */}
          <section className="relative bg-zinc-100 p-3 dark:bg-zinc-900 sm:p-6">
            <ProjectGallery images={galleryImages} title={project.title} />
          </section>

          {/* Modal Links Container */}
          <div className="mt-4 flex justify-center border-t border-zinc-100 pt-3 dark:border-zinc-800 sm:mt-6 sm:pt-4">
            <ProjectLinks project={project} />
          </div>

          {/* MAIN CONTENT */}
          <section className="mx-auto max-w-6xl px-4 py-6 sm:px-8 lg:px-10 lg:py-12">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:gap-8">
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2 sm:mb-4">
                  <span className="rounded-full bg-violet-500/10 px-2.5 py-1 text-[8px] font-black uppercase tracking-widest text-violet-500 sm:px-3 sm:py-1.5">
                    {project.category}
                  </span>
                  <span className="text-[8px] font-bold uppercase tracking-widest text-zinc-400">
                    {project.year}
                  </span>
                </div>

                <h1 className="max-w-4xl text-2xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  {project.title}
                </h1>

                <p className="mt-2 max-w-2xl text-xs leading-6 text-zinc-500 dark:text-zinc-400 sm:mt-4 sm:text-sm sm:leading-7">
                  {project.tagline}
                </p>
              </div>

              <div className="hidden text-right lg:block">
                <p className="text-[8px] font-black uppercase tracking-[0.3em] text-zinc-400">
                  ID
                </p>
                <p className="mt-1 text-3xl font-black uppercase text-zinc-300 dark:text-zinc-700">
                  {project.id}
                </p>
              </div>
            </div>

            {/* EXTERNAL LINKS */}
            <div className="mt-5 flex flex-wrap gap-2 sm:mt-7">
              {project.live && project.live !== "#" && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-3.5 py-2.5 text-[8px] font-black uppercase tracking-widest text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-zinc-950 sm:px-4 sm:py-3 sm:text-[9px]"
                >
                  <FaArrowUpRightFromSquare /> Live Demo
                </a>
              )}

              {project.github && project.github !== "#" && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3.5 py-2.5 text-[8px] font-black uppercase tracking-widest text-zinc-600 transition hover:-translate-y-0.5 hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-300 sm:px-4 sm:py-3 sm:text-[9px]"
                >
                  <FaGithub /> Repository
                </a>
              )}
            </div>

            {/* Project Overview Cards */}
            <div className="mt-6 space-y-4">
              <ProjectOverview overview={project.overview} />
              <ProjectArchitecture architecture={project.architecture} />
            </div>

            {/* SOLUTION HIGHLIGHT */}
            {project.overview?.solution && (
              <div className="mt-5 rounded-2xl border border-violet-200 bg-violet-50 p-4 dark:border-violet-900/50 dark:bg-violet-950/20 sm:rounded-3xl sm:p-6">
                <div className="flex gap-3 sm:gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-500 text-xs text-white sm:h-10 sm:w-10 sm:rounded-2xl sm:text-base">
                    <FaCircleCheck />
                  </div>
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-[0.2em] text-violet-500 sm:text-[9px]">
                      Solution
                    </p>
                    <p className="mt-1 text-xs leading-6 text-zinc-600 dark:text-zinc-300 sm:mt-2 sm:text-sm sm:leading-7">
                      {project.overview.solution}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* FEATURES AND TECHNICAL ARCHITECTURE */}
            <div className="mt-8 grid gap-8 sm:mt-12 lg:grid-cols-2 lg:gap-10">
              {/* KEY FEATURES */}
              <div>
                <SectionLabel>Key Features</SectionLabel>
                <div className="mt-4 grid gap-2 sm:mt-5 sm:grid-cols-2">
                  {project.features?.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 rounded-xl border border-zinc-200 p-2.5 dark:border-zinc-800 sm:rounded-2xl sm:p-3.5"
                    >
                      <FaCircleCheck className="shrink-0 text-[10px] text-violet-500" />
                      <span className="text-[9px] font-bold text-zinc-600 dark:text-zinc-300 sm:text-[10px]">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* TECH STACK & ARCHITECTURE */}
              <div>
                <SectionLabel>System Architecture & Tech</SectionLabel>
                <div className="mt-4 space-y-4 sm:mt-5 sm:space-y-6">
                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <FaCode className="text-[10px] text-violet-500" />
                      <span className="text-[8px] font-black uppercase tracking-widest text-zinc-400 sm:text-[9px]">
                        Technologies Used
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {project.technologies?.map((tech, idx) => (
                        <span
                          key={idx}
                          className="rounded-lg border border-zinc-200 bg-white px-2 py-1 text-[8px] font-bold text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 sm:px-2.5 sm:py-1.5 sm:text-[9px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <FaSitemap className="text-[10px] text-violet-500" />
                      <span className="text-[8px] font-black uppercase tracking-widest text-zinc-400 sm:text-[9px]">
                        Architecture Modules
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {project.architecture?.map((arch, idx) => (
                        <span
                          key={idx}
                          className="rounded-lg border border-violet-200/50 bg-violet-50/50 px-2 py-1 text-[8px] font-bold text-violet-600 dark:border-violet-900/40 dark:bg-violet-950/30 dark:text-violet-300 sm:px-2.5 sm:py-1.5 sm:text-[9px]"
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
    </AnimatePresence>
  );
}

function InfoCard({ icon, label, children }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900 sm:rounded-3xl sm:p-6">
      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-violet-500 shadow-sm dark:bg-zinc-800 sm:h-9 sm:w-9">
        {icon}
      </div>
      <p className="mt-3 text-[8px] font-black uppercase tracking-[0.2em] text-zinc-400 sm:mt-5 sm:text-[9px]">
        {label}
      </p>
      <div className="mt-2 text-xs leading-5 text-zinc-500 dark:text-zinc-400 sm:mt-3 sm:leading-6">
        {children}
      </div>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-6 bg-violet-500 sm:w-7" />
      <h2 className="text-[8px] font-black uppercase tracking-[0.25em] text-zinc-400 sm:text-[9px]">
        {children}
      </h2>
    </div>
  );
}