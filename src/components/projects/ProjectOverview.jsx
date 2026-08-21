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
      accent: "from-blue-500/20 to-indigo-500/5 text-blue-600 dark:text-blue-400 border-blue-500/30",
      badge: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      id: "problem",
      step: "02",
      title: "The Problem",
      content: overview.problem,
      icon: FaTriangleExclamation,
      accent: "from-amber-500/20 to-orange-500/5 text-amber-600 dark:text-amber-400 border-amber-500/30",
      badge: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
    {
      id: "role",
      step: "03",
      title: "Role & Responsibilities",
      content: overview.role,
      icon: FaUserCheck,
      accent: "from-emerald-500/20 to-teal-500/5 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
      badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    {
      id: "solution",
      step: "04",
      title: "The Solution",
      content: overview.solution,
      icon: FaLightbulb,
      accent: "from-violet-500/20 to-fuchsia-500/5 text-violet-600 dark:text-violet-400 border-violet-500/30",
      badge: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    },
  ];

  return (
    <div className={`w-full px-2 sm:px-4 py-2 ${className}`}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {sections.map((section) => {
          if (!section.content) return null;
          const Icon = section.icon;

          return (
            <div
              key={section.id}
              className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/70 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/60 dark:hover:border-zinc-700 dark:hover:shadow-zinc-950/40"
            >
              {/* Subtle Gradient Accent Overlay on Hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${section.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none`}
              />

              <div className="relative z-10 flex flex-col justify-between h-full">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border bg-white/80 dark:bg-zinc-800/80 shadow-sm ${section.accent}`}
                    >
                      <Icon className="text-sm" />
                    </span>
                    <h4 className="text-xs font-black uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                      {section.title}
                    </h4>
                  </div>
                  
                  {/* Step Badge */}
                  <span
                    className={`rounded-lg px-2 py-0.5 text-[10px] font-mono font-bold ${section.badge}`}
                  >
                    {section.step}
                  </span>
                </div>

                {/* Content */}
                <p className="mt-3.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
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