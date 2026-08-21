// src/components/projects/ProjectFilters.jsx

import { motion, LayoutGroup } from "framer-motion";

const DEFAULT_FILTERS = [
  "All",
  "Web Development",
  "Data & Business Analysis",
  "Mobile & Game Dev",
];

export default function ProjectFilters({
  activeFilter = "All",
  setActiveFilter,
  filters = DEFAULT_FILTERS,
}) {
  return (
    <section className="px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <LayoutGroup id="project-filter-group">
          <div className="flex items-center gap-2 overflow-x-auto border-b border-zinc-200/80 pb-4 scrollbar-none dark:border-zinc-800/80">
            {/* Filter Label */}
            <span className="mr-2 flex shrink-0 items-center text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
              Filter
            </span>

            {/* Filter Buttons */}
            {filters.map((filter) => {
              const active = activeFilter === filter;

              return (
                <button
                  type="button"
                  key={filter}
                  onClick={() => setActiveFilter && setActiveFilter(filter)}
                  aria-pressed={active}
                  className={`
                    relative shrink-0 rounded-full px-5 py-2.5 text-xs font-bold transition-colors duration-200 
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950
                    ${
                      active
                        ? "text-zinc-950 dark:text-white"
                        : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                    }
                  `}
                >
                  {/* Animated Background Pill */}
                  {active && (
                    <motion.span
                      layoutId="activeFilterPill"
                      className="absolute inset-0 -z-10 rounded-full border border-zinc-200 bg-white shadow-md shadow-zinc-200/50 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-none"
                      transition={{
                        type: "spring",
                        stiffness: 450,
                        damping: 35,
                      }}
                    />
                  )}

                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>
    </section>
  );
}