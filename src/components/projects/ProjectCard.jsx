// src/components/projects/ProjectCard.jsx

import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";

export default function ProjectCard({ project, onSelect }) {
  if (!project) return null;

  return (
    <div
      onClick={() => onSelect?.(project)}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white p-4 antialiased transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
      style={{
        backfaceVisibility: "hidden",
        transformStyle: "preserve-3d",
      }}
    >
      {/* THUMBNAIL CONTAINER - Fixed Aspect Ratio */}
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-950">
        <img
          src={project.cover || project.images?.[0]}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 will-change-transform group-hover:scale-105"
        />

        {/* CATEGORY BADGE */}
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-full bg-zinc-950/80 px-2.5 py-1 text-[8px] font-black uppercase tracking-wider text-white backdrop-blur-md dark:bg-black/80">
            {project.category}
          </span>
        </div>
      </div>

      {/* CARD CONTENT - Flex Growing Container */}
      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div className="space-y-1">
          <h3 className="line-clamp-1 text-lg font-bold text-zinc-900 transition-colors group-hover:text-violet-500 dark:text-zinc-100">
            {project.title}
          </h3>
          <p className="line-clamp-2 min-h-[2.5rem] text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            {project.tagline}
          </p>
        </div>

        {/* TECH BADGES & EXTERNAL LINKS */}
        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 dark:border-zinc-800/60">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies?.slice(0, 3).map((tech, i) => (
              <span
                key={i}
                className="rounded-md bg-zinc-100 px-2 py-0.5 text-[8px] font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {project.github && project.github !== "#" && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-zinc-400 transition-colors hover:text-zinc-900 dark:hover:text-white"
                aria-label="GitHub Repository"
              >
                <FaGithub className="text-sm" />
              </a>
            )}
            {project.live && project.live !== "#" && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-zinc-400 transition-colors hover:text-violet-500"
                aria-label="Live Demo"
              >
                <FaArrowUpRightFromSquare className="text-xs" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}