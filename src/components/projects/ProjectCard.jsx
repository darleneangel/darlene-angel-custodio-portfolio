// src/components/projects/ProjectCard.jsx

import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";

export default function ProjectCard({ project, onSelect }) {
  if (!project) return null;

  return (
    <div
      onClick={() => onSelect?.(project)}
      className="group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#EBC9D7]/80 bg-white p-5 antialiased transition-all duration-300 hover:-translate-y-1 hover:border-[#9F3F67]/60 hover:shadow-xl hover:shadow-[#2D2530]/10 dark:border-[#2A242D] dark:bg-[#171419] dark:hover:border-[#E57BA3]/40"
      style={{
        backfaceVisibility: "hidden",
        transformStyle: "preserve-3d",
      }}
    >
      {/* THUMBNAIL CONTAINER - Full Image Visible (No Cropping) */}
      <div className="relative flex aspect-[16/10] w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#FDF0F5] p-2 dark:bg-[#0E0C0F]">
        <img
          src={project.cover || project.images?.[0]}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full rounded-xl object-contain transition-transform duration-500 will-change-transform group-hover:scale-105"
        />

        {/* CATEGORY BADGE */}
        <div className="absolute left-3.5 top-3.5 flex items-center gap-1.5">
          <span className="rounded-full bg-[#2D2530]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md dark:bg-[#0E0C0F]/85 dark:text-[#E57BA3]">
            {project.category}
          </span>
        </div>
      </div>

      {/* CARD CONTENT */}
      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div className="space-y-1.5">
          <h3 className="line-clamp-1 text-lg font-black text-[#2D2530] transition-colors group-hover:text-[#9F3F67] dark:text-[#F7F3F5] dark:group-hover:text-[#E57BA3]">
            {project.title}
          </h3>
          <p className="line-clamp-2 min-h-[2.75rem] text-xs leading-relaxed text-[#6B6268] dark:text-zinc-400">
            {project.tagline}
          </p>
        </div>

        {/* TECH BADGES & EXTERNAL LINKS */}
        <div className="mt-4 flex items-center justify-between border-t border-[#EBC9D7]/60 pt-3.5 dark:border-[#2A242D]">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies?.slice(0, 3).map((tech, i) => (
              <span
                key={i}
                className="rounded-md bg-[#FDF0F5] px-2.5 py-1 text-[10px] font-bold text-[#9F3F67] dark:bg-[#231B24] dark:text-[#E57BA3]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {project.github && project.github !== "#" && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-[#6B6268] transition-colors hover:text-[#2D2530] dark:text-zinc-400 dark:hover:text-white"
                aria-label="GitHub Repository"
              >
                <FaGithub className="text-base" />
              </a>
            )}
            {project.live && project.live !== "#" && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-[#6B6268] transition-colors hover:text-[#9F3F67] dark:text-zinc-400 dark:hover:text-[#E57BA3]"
                aria-label="Live Demo"
              >
                <FaArrowUpRightFromSquare className="text-sm" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}