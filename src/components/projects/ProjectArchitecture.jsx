// src/components/projects/ProjectArchitecture.jsx

import { FaLayerGroup, FaCheck, FaServer } from "react-icons/fa6";

export default function ProjectArchitecture({ architecture = [], className = "" }) {
  if (!architecture || architecture.length === 0) return null;

  return (
    <div className={`w-full px-2 py-2 sm:px-4 ${className}`}>
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#EBC9D7] bg-[#FDF0F5] text-[#9F3F67] dark:border-[#3F3542] dark:bg-[#231B24] dark:text-[#E57BA3]">
            <FaLayerGroup className="text-xs" />
          </span>
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-[#2D2530] dark:text-[#F7F3F5]">
              System Architecture & Stack
            </h3>
            <p className="text-[11px] text-[#6B6268] dark:text-zinc-400">
              Technical layers and architectural features implemented in this project.
            </p>
          </div>
        </div>
      </div>

      {/* Grid of Architecture Modules */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {architecture.map((item, index) => (
          <div
            key={index}
            className="group relative overflow-hidden rounded-2xl border border-[#EBC9D7]/80 bg-white/80 p-3.5 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9F3F67]/50 hover:shadow-md hover:shadow-[#2D2530]/5 dark:border-[#2A242D] dark:bg-[#171419]/80 dark:hover:border-[#E57BA3]/40 dark:hover:shadow-black/40"
          >
            {/* Hover Accent Glow */}
            <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[#EBC9D7]/30 blur-xl transition-all duration-300 group-hover:scale-150 group-hover:bg-[#C85C88]/20 dark:bg-[#9F3F67]/15 dark:group-hover:bg-[#E57BA3]/20" />

            <div className="relative z-10 flex items-center justify-between gap-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#EBC9D7]/70 bg-[#FAF8F9] text-[#6B6268] transition-colors duration-200 group-hover:border-[#9F3F67]/40 group-hover:bg-[#FDF0F5] group-hover:text-[#9F3F67] dark:border-[#3F3542] dark:bg-[#231B24] dark:text-zinc-400 dark:group-hover:border-[#E57BA3]/30 dark:group-hover:text-[#E57BA3]">
                  <FaServer className="text-[11px]" />
                </span>
                <span className="truncate text-xs font-bold text-[#2D2530] dark:text-zinc-200">
                  {item}
                </span>
              </div>

              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FDF0F5] text-[10px] font-bold text-[#9F3F67] transition-colors group-hover:bg-[#9F3F67] group-hover:text-white dark:bg-[#231B24] dark:text-[#E57BA3] dark:group-hover:bg-[#E57BA3] dark:group-hover:text-[#0E0C0F]">
                <FaCheck className="text-[9px]" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}