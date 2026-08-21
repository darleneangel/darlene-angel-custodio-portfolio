// src/components/projects/ProjectLinks.jsx

import { FaGithub, FaGlobe, FaArrowUpRightFromSquare, FaLock } from "react-icons/fa6";

export default function ProjectLinks({ project, className = "" }) {
  if (!project) return null;

  // Extract link properties safely from ProjectData structure
  const githubUrl = project.github || project.links?.github;
  const liveUrl = project.live || project.links?.live || project.demo;

  const hasGithub = githubUrl && githubUrl !== "#";
  const hasLive = liveUrl && liveUrl !== "#";

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {/* Vercel / Live Demo Link */}
      {hasLive ? (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="group inline-flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-50/60 px-4 py-2.5 text-xs font-bold text-violet-700 transition-all duration-200 hover:border-violet-500 hover:bg-violet-600 hover:text-white dark:border-violet-500/20 dark:bg-violet-950/40 dark:text-violet-300 dark:hover:bg-violet-600 dark:hover:text-white"
        >
          <FaGlobe className="text-sm transition-transform duration-200 group-hover:scale-110" />
          <span>Visit Live App</span>
          <FaArrowUpRightFromSquare className="text-[10px] opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      ) : (
        <span className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/60 bg-zinc-100/50 px-4 py-2.5 text-xs font-semibold text-zinc-400 dark:border-zinc-800/60 dark:bg-zinc-800/40 dark:text-zinc-500">
          <FaGlobe className="text-xs" />
          <span>Deployment Unavailable</span>
        </span>
      )}

      {/* GitHub Repository Link */}
      {hasGithub ? (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="group inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-100/80 px-4 py-2.5 text-xs font-bold text-zinc-800 transition-all duration-200 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-200 dark:hover:border-zinc-100 dark:hover:bg-white dark:hover:text-zinc-950"
        >
          <FaGithub className="text-sm transition-transform duration-200 group-hover:scale-110" />
          <span>Source Code</span>
          <FaArrowUpRightFromSquare className="text-[10px] opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      ) : (
        <span className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/60 bg-zinc-100/50 px-4 py-2.5 text-xs font-semibold text-zinc-400 dark:border-zinc-800/60 dark:bg-zinc-800/40 dark:text-zinc-500">
          <FaLock className="text-xs" />
          <span>Private Repository</span>
        </span>
      )}
    </div>
  );
}