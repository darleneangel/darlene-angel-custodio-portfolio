// src/components/projects/ProjectOverview.jsx

import {
  FaCircleInfo,
  FaTriangleExclamation,
  FaUserCheck,
  FaLightbulb,
} from "react-icons/fa6";

export default function ProjectOverview({ overview, className = "" }) {
  if (!overview) return null;

  const sections = [
    {
      id: "about",
      step: "01",
      title: "About the Project",
      content: overview.about,
      icon: FaCircleInfo,
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      content: overview.problem,
      icon: FaTriangleExclamation,
    },
    {
      id: "role",
      step: "03",
      title: "Role & Responsibilities",
      content: overview.role,
      icon: FaUserCheck,
    },
    {
      id: "solution",
      step: "04",
      title: "The Solution",
      content: overview.solution,
      icon: FaLightbulb,
    },
  ];

  return (
    <div className={`w-full px-2 py-2 sm:px-4 ${className}`}>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {sections.map((section) => {
          if (!section.content) return null;
          const Icon = section.icon;

          return (
            <div
              key={section.id}
              className="group relative overflow-hidden rounded-2xl border border-[#EBC9D7]/80 bg-white/80 p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#9F3F67]/50 hover:shadow-md hover:shadow-[#2D2530]/5 dark:border-[#2A242D] dark:bg-[#171419]/80 dark:hover:border-[#E57BA3]/40 dark:hover:shadow-black/40"
            >
              {/* Subtle Blush Gradient Overlay on Hover */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#FDF0F5]/80 via-transparent to-[#EBC9D7]/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:from-[#9F3F67]/10 dark:to-transparent" />

              <div className="relative z-10 flex h-full flex-col justify-between">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#EBC9D7]/70 bg-[#FDF0F5] text-[#9F3F67] shadow-sm transition-colors duration-300 group-hover:bg-[#9F3F67] group-hover:text-white dark:border-[#3F3542] dark:bg-[#231B24] dark:text-[#E57BA3] dark:group-hover:bg-[#E57BA3] dark:group-hover:text-[#0E0C0F]">
                      <Icon className="text-xs" />
                    </span>
                    <h4 className="text-xs font-black uppercase tracking-wider text-[#2D2530] dark:text-[#F7F3F5]">
                      {section.title}
                    </h4>
                  </div>

                  {/* Step Badge */}
                  <span className="rounded-lg bg-[#FDF0F5] px-2 py-0.5 font-serif text-xs italic text-[#9F3F67] dark:bg-[#231B24] dark:text-[#E57BA3]">
                    {section.step}
                  </span>
                </div>

                {/* Content */}
                <p className="mt-3 text-xs leading-relaxed text-[#6B6268] dark:text-zinc-300">
                  {section.content}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}