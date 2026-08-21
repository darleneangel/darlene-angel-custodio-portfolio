// src/components/projects/ProjectArchitecture.jsx

import { FaLayerGroup, FaCheck, FaServer } from "react-icons/fa6";

export default function ProjectArchitecture({ architecture = [], className = "" }) {
  if (!architecture || architecture.length === 0) return null;

  return (
    <div className={`w-full px-2 sm:px-4 py-2 ${className}`}>
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-50/60 text-indigo-600 dark:border-indigo-500/20 dark:bg-indigo-950/40 dark:text-indigo-400">
            <FaLayerGroup className="text-xs" />
          </span>
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
              System Architecture & Stack
            </h3>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Technical layers and architectural features implemented in this project.
            </p>
          </div>
        </div>
      </div>

      {/* Grid of Architecture Modules */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {architecture.map((item, index) => (
          <div
            key={index}
            className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/70 p-4 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/60 dark:hover:border-indigo-500/30 dark:hover:shadow-zinc-950/40"
          >
            {/* Hover Accent Glow */}
            <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-indigo-500/10 blur-xl transition-all duration-300 group-hover:scale-150 group-hover:bg-indigo-500/20" />

            <div className="relative z-10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 transition-colors duration-200 group-hover:border-indigo-500/30 group-hover:bg-indigo-50 group-hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-400 dark:group-hover:border-indigo-500/20 dark:group-hover:bg-indigo-950/50 dark:group-hover:text-indigo-400">
                  <FaServer className="text-xs" />
                </span>
                <span className="truncate text-xs font-bold text-zinc-800 dark:text-zinc-200">
                  {item}
                </span>
              </div>

              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-[10px] font-mono font-bold text-zinc-400 group-hover:bg-indigo-500/10 group-hover:text-indigo-600 dark:bg-zinc-800 dark:text-zinc-500 dark:group-hover:text-indigo-400">
                <FaCheck className="text-[9px]" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}