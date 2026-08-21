import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  FaArrowDown,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

import ProjectFilters from "../components/projects/ProjectFilters";
import ProjectGrid from "../components/projects/ProjectGrid";
import ProjectModal from "../components/projects/ProjectModal";
import projectsData from "../data/projectsData";

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") {
      return projectsData;
    }

    return projectsData.filter(
      (project) => project.category === activeFilter
    );
  }, [activeFilter]);

  return (
    <main className="min-h-screen overflow-hidden bg-white text-zinc-950 dark:bg-zinc-950 dark:text-white">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative px-5 pb-12 pt-32 sm:px-8 lg:px-12 lg:pt-40">

        {/* Decorative grid */}

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            -z-0
            opacity-30
            [background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]
            [background-size:40px_40px]
            dark:opacity-[0.08]
            dark:[background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          "
        />

        <div className="relative mx-auto max-w-7xl">

          <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.45fr]">

            <div>

              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                }}
                className="mb-5 flex items-center gap-3"
              >
                <span className="h-px w-8 bg-violet-500" />

                <span className="text-[9px] font-black uppercase tracking-[0.35em] text-violet-500">
                  Selected Work
                </span>
              </motion.div>

              <motion.h1
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.7,
                }}
                className="
                  max-w-4xl
                  text-5xl
                  font-black
                  leading-[0.9]
                  tracking-[-0.06em]
                  sm:text-6xl
                  lg:text-8xl
                "
              >
                Things I've
                <span className="block text-zinc-300 dark:text-zinc-800">
                  built.
                </span>
              </motion.h1>

              <motion.p
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  delay: 0.3,
                }}
                className="
                  mt-7
                  max-w-xl
                  text-sm
                  leading-7
                  text-zinc-500
                  sm:text-base
                "
              >
                A collection of applications, experiments, and
                systems I've designed and developed across web,
                mobile, data, and interactive development.
              </motion.p>

            </div>

            {/* Right metadata */}

            <motion.div
              initial={{
                opacity: 0,
                x: 20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              className="
                border-l
                border-zinc-200
                pl-6
                dark:border-zinc-800
              "
            >

              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-400">
                Portfolio Index
              </p>

              <div className="mt-5 grid grid-cols-2 gap-5">

                <div>
                  <p className="text-3xl font-black">
                    {String(projectsData.length).padStart(2, "0")}
                  </p>

                  <p className="mt-1 text-[9px] uppercase tracking-wider text-zinc-400">
                    Projects
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-black">
                    04+
                  </p>

                  <p className="mt-1 text-[9px] uppercase tracking-wider text-zinc-400">
                    Domains
                  </p>
                </div>

              </div>

              <div className="mt-6 flex flex-wrap gap-2">

                {[
                  "WEB",
                  "DATA",
                  "MOBILE",
                  "GAME",
                ].map((item) => (
                  <span
                    key={item}
                    className="
                      rounded-full
                      border
                      border-zinc-200
                      px-3
                      py-1.5
                      text-[8px]
                      font-black
                      tracking-widest
                      text-zinc-400
                      dark:border-zinc-800
                    "
                  >
                    {item}
                  </span>
                ))}

              </div>

            </motion.div>

          </div>

        </div>
      </section>

      {/* =====================================================
          FILTER
      ===================================================== */}

      <div className="sticky top-16 z-30 border-y border-zinc-200/70 bg-white/80 backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <ProjectFilters
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
          />

        </div>

      </div>

      {/* =====================================================
          PROJECT GRID
      ===================================================== */}

      <section className="px-5 py-14 sm:px-8 lg:px-12 lg:py-20">

        <div className="mx-auto max-w-7xl">

          <ProjectGrid
            projects={filteredProjects}
            onProjectClick={setSelectedProject}
          />

        </div>

      </section>

      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}

      <section className="px-5 pb-24 sm:px-8 lg:px-12">

        <div
          className="
            relative
            mx-auto
            max-w-7xl
            overflow-hidden
            rounded-[2rem]
            border
            border-zinc-200
            bg-zinc-50
            p-8
            dark:border-zinc-800
            dark:bg-zinc-900
            sm:p-12
          "
        >

          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-end">

            <div>

              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-violet-500">
                Have a project in mind?
              </p>

              <h2 className="mt-3 max-w-2xl text-3xl font-black tracking-tight sm:text-5xl">
                Let's build something
                <span className="text-zinc-300 dark:text-zinc-700">
                  {" "}useful.
                </span>
              </h2>

            </div>

            <a
              href="/contact"
              className="
                inline-flex
                items-center
                gap-3
                rounded-full
                bg-zinc-950
                px-5
                py-3
                text-xs
                font-black
                text-white
                transition
                hover:-translate-y-1
                dark:bg-white
                dark:text-zinc-950
              "
            >
              Start a conversation

              <FaArrowUpRightFromSquare className="text-[9px]" />
            </a>

          </div>

        </div>

      </section>

      {/* =====================================================
          MODAL
      ===================================================== */}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

    </main>
  );
}

export default Projects;