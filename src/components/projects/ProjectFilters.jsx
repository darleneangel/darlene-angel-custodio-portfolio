// src/components/projects/ProjectFilters.jsx

import { motion, LayoutGroup } from "framer-motion";

const DEFAULT_FILTERS = [
  "All",
  "Web Development",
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
          <div className="flex items-center gap-2 overflow-x-auto border-b border-[#EBC9D7]/70 pb-4 scrollbar-none dark:border-[#2A242D]">
            {/* Filter Label */}
            <span className="mr-2 flex shrink-0 items-center text-[10px] font-black uppercase tracking-[0.2em] text-[#6B6268] dark:text-zinc-500">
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
                    relative shrink-0 rounded-full px-5 py-2 text-xs font-bold transition-colors duration-200
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F3F67] focus-visible:ring-offset-2 dark:focus-visible:ring-[#E57BA3] dark:focus-visible:ring-offset-[#0E0C0F]
                    ${
                      active
                        ? "text-[#9F3F67] dark:text-[#E57BA3]"
                        : "text-[#6B6268] hover:text-[#2D2530] dark:text-zinc-400 dark:hover:text-white"
                    }
                  `}
                >
                  {/* Animated Background Pill */}
                  {active && (
                    <motion.span
                      layoutId="activeFilterPill"
                      className="absolute inset-0 -z-10 rounded-full border border-[#EBC9D7] bg-[#FDF0F5] shadow-sm dark:border-[#3F3542] dark:bg-[#1A151C] dark:shadow-none"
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