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
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed inset-3 z-[101] flex overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 sm:inset-6 lg:inset-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/70"
          aria-label="Close project details"
        >
          <FaXmark />
        </button>

        <div className="w-full overflow-y-auto">
          {/* MEDIA GALLERY SECTION */}
          <section className="relative bg-zinc-100 p-4 dark:bg-zinc-900 sm:p-6">
            <ProjectGallery images={galleryImages} title={project.title} />
          </section>

                    {/* Modal Links Container */}
       <div className="mt-6 flex justify-center border-t border-zinc-100 pt-4 dark:border-zinc-800">
  <ProjectLinks project={project} />
</div>
        




          {/* MAIN CONTENT */}
          <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-violet-500/10 px-3 py-1.5 text-[8px] font-black uppercase tracking-widest text-violet-500">
                    {project.category}
                  </span>
                  <span className="text-[8px] font-bold uppercase tracking-widest text-zinc-400">
                    {project.year}
                  </span>
                </div>

                <h1 className="max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  {project.title}
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-500 dark:text-zinc-400">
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
            <div className="mt-7 flex flex-wrap gap-2">
              {project.live && project.live !== "#" && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-4 py-3 text-[9px] font-black uppercase tracking-widest text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-zinc-950"
                >
                  <FaArrowUpRightFromSquare /> Live Demo
                </a>
              )}

              {project.github && project.github !== "#" && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-4 py-3 text-[9px] font-black uppercase tracking-widest text-zinc-600 transition hover:-translate-y-0.5 hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-300"
                >
                  <FaGithub /> Repository
                </a>
              )}
            </div>

 {/* Project Overview Cards */}
        <div className="mt-6">
          <ProjectOverview overview={project.overview} />
        {/* Section 2: Architecture & System Stack */}
          <ProjectArchitecture architecture={project.architecture} />
        </div>

            {/* SOLUTION HIGHLIGHT */}
            {project.overview?.solution && (
              <div className="mt-5 rounded-3xl border border-violet-200 bg-violet-50 p-6 dark:border-violet-900/50 dark:bg-violet-950/20">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-violet-500 text-white">
                    <FaCircleCheck />
                  </div>
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-violet-500">
                      Solution
                    </p>
                    <p className="mt-2 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                      {project.overview.solution}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* FEATURES AND TECHNICAL ARCHITECTURE */}
            <div className="mt-12 grid gap-10 lg:grid-cols-2">
              {/* KEY FEATURES */}
              <div>
                <SectionLabel>Key Features</SectionLabel>
                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  {project.features?.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 rounded-2xl border border-zinc-200 p-3.5 dark:border-zinc-800"
                    >
                      <FaCircleCheck className="shrink-0 text-[10px] text-violet-500" />
                      <span className="text-[10px] font-bold text-zinc-600 dark:text-zinc-300">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* TECH STACK & ARCHITECTURE */}
              <div>
                <SectionLabel>System Architecture & Tech</SectionLabel>
                <div className="mt-5 space-y-6">
                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <FaCode className="text-[10px] text-violet-500" />
                      <span className="text-[9px] font-black uppercase tracking-widest text-zinc-400">
                        Technologies Used
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies?.map((tech, idx) => (
                        <span
                          key={idx}
                          className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-[9px] font-bold text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <FaSitemap className="text-[10px] text-violet-500" />
                      <span className="text-[9px] font-black uppercase tracking-widest text-zinc-400">
                        Architecture Modules
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.architecture?.map((arch, idx) => (
                        <span
                          key={idx}
                          className="rounded-lg border border-violet-200/50 bg-violet-50/50 px-2.5 py-1.5 text-[9px] font-bold text-violet-600 dark:border-violet-900/40 dark:bg-violet-950/30 dark:text-violet-300"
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
    <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-violet-500 shadow-sm dark:bg-zinc-800">
        {icon}
      </div>
      <p className="mt-5 text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400">
        {label}
      </p>
      <div className="mt-3 text-xs leading-6 text-zinc-500 dark:text-zinc-400">
        {children}
      </div>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-7 bg-violet-500" />
      <h2 className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-400">
        {children}
      </h2>
    </div>
  );
}