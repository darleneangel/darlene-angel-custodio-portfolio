import { motion } from "framer-motion";
import {
  FaCode,
  FaDatabase,
  FaMobileAlt,
} from "react-icons/fa";

function ProjectsHero({ projectCount }) {
  return (
    <section className="px-5 pb-12 pt-32 sm:px-8 sm:pb-20 lg:px-12">

      <div className="mx-auto max-w-7xl">

        <div className="grid items-end gap-12 lg:grid-cols-[1fr_auto]">

          <motion.div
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
          >

            <div className="mb-7 flex items-center gap-3">

              <span className="h-px w-8 bg-violet-500" />

              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">
                Selected Work
              </span>

              <span className="rounded-full bg-violet-500/10 px-2.5 py-1 text-[9px] font-black text-violet-600 dark:text-violet-400">
                {String(projectCount).padStart(2, "0")}
              </span>

            </div>

            <h1 className="max-w-5xl text-6xl font-black leading-[0.82] tracking-[-0.07em] sm:text-7xl md:text-8xl lg:text-[9rem]">

              Things

              <span className="block text-slate-300 dark:text-zinc-800">
                I've
              </span>

              <span className="relative inline-block">

                built

                <motion.span
                  initial={{
                    width: 0,
                  }}
                  animate={{
                    width: "100%",
                  }}
                  transition={{
                    delay: 0.8,
                    duration: 0.7,
                  }}
                  className="
                    absolute
                    bottom-0
                    left-0
                    h-1.5
                    rounded-full
                    bg-gradient-to-r
                    from-violet-500
                    via-fuchsia-500
                    to-cyan-400
                    sm:h-2
                  "
                />

              </span>

              <span className="text-violet-500">.</span>

            </h1>

            <p className="mt-8 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Applications, systems, experiments, and interactive
              experiences built while exploring development,
              data, and problem solving.
            </p>

          </motion.div>

          {/* Focus card */}

          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: 0.25,
            }}
            className="
              hidden
              w-64
              rounded-[2rem]
              border
              border-slate-200
              bg-white/70
              p-5
              shadow-xl
              shadow-slate-200/40
              backdrop-blur-xl
              lg:block
              dark:border-zinc-800
              dark:bg-zinc-900/70
              dark:shadow-black/20
            "
          >

            <div className="flex items-center justify-between">

              <span className="text-[9px] font-black uppercase tracking-widest text-zinc-400">
                Focus Areas
              </span>

              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />

            </div>

            <div className="mt-6 space-y-4">

              <FocusItem
                icon={<FaCode />}
                label="Web Development"
                color="text-violet-500"
              />

              <FocusItem
                icon={<FaDatabase />}
                label="Data & Analysis"
                color="text-cyan-500"
              />

              <FocusItem
                icon={<FaMobileAlt />}
                label="Mobile & Game"
                color="text-fuchsia-500"
              />

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

function FocusItem({
  icon,
  label,
  color,
}) {
  return (
    <div className="flex items-center gap-3 text-xs font-bold">

      <span className={`${color}`}>
        {icon}
      </span>

      {label}

    </div>
  );
}

export default ProjectsHero;