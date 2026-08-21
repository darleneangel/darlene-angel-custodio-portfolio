import { motion } from "framer-motion";

const filters = [
  "All",
  "Web Development",
  "Data & Business Analysis",
  "Mobile & Game Dev",
];

function ProjectFilters({
  activeFilter,
  setActiveFilter,
}) {
  return (
    <section className="px-5 sm:px-8 lg:px-12">

      <div className="mx-auto max-w-7xl">

        <div className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-3 scrollbar-hide dark:border-zinc-800">

          <span className="mr-2 flex shrink-0 items-center text-[9px] font-black uppercase tracking-[0.25em] text-zinc-400">
            Filter
          </span>

          {filters.map((filter) => {

            const active =
              activeFilter === filter;

            return (
              <button
                key={filter}
                onClick={() =>
                  setActiveFilter(filter)
                }
                className={`
                  relative
                  shrink-0
                  rounded-full
                  px-4
                  py-2.5
                  text-[10px]
                  font-black
                  transition-all
                  ${
                    active
                      ? "bg-zinc-950 text-white shadow-lg shadow-zinc-950/10 dark:bg-white dark:text-zinc-950"
                      : "text-zinc-500 hover:bg-slate-100 hover:text-zinc-950 dark:hover:bg-zinc-900 dark:hover:text-white"
                  }
                `}
              >

                {filter}

                {active && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 -z-10 rounded-full"
                  />
                )}

              </button>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default ProjectFilters;