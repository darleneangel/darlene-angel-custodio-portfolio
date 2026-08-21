import { motion } from "framer-motion";
import {
  FaArrowDown,
  FaCode,
  FaDatabase,
  FaMobileAlt,
} from "react-icons/fa";

function ProjectsHero({ projectCount = 0 }) {
  return (
    <section className="relative overflow-hidden px-5 pb-10 pt-28 sm:px-8 sm:pb-14 lg:px-12">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Violet glow */}
        <div className="absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-violet-500/10 blur-3xl" />

        {/* Cyan glow */}
        <div className="absolute -bottom-40 left-1/3 h-[350px] w-[350px] rounded-full bg-cyan-400/5 blur-3xl" />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.035] dark:opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(to right, currentColor 1px, transparent 1px),
              linear-gradient(to bottom, currentColor 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Top Label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-500 opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-violet-500" />
            </span>

            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
              Selected Work
            </span>

            <span className="rounded-full bg-violet-500/10 px-2.5 py-1 text-[9px] font-black text-violet-600 dark:text-violet-400">
              {String(projectCount).padStart(2, "0")}
            </span>
          </div>

          <div className="hidden rounded-full border border-zinc-200 bg-white/70 px-3 py-1.5 text-[9px] font-black uppercase tracking-widest text-zinc-400 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/70 sm:block">
            Portfolio Archive
          </div>
        </motion.div>

        {/* Hero Layout */}
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_300px]">
          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Small label */}
            <div className="mb-5 flex items-center gap-2">
              <span className="rounded-full bg-violet-500 px-2.5 py-1 text-[8px] font-black uppercase tracking-widest text-white">
                01
              </span>

              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                The work behind the code
              </span>
            </div>

            {/* Heading */}
            <h1 className="
  max-w-5xl
  text-[4.5rem]
  font-black
  leading-[0.82]
  tracking-[-0.075em]
  text-zinc-950
  sm:text-7xl
  md:text-8xl
  lg:text-[7rem]
  xl:text-[7.8rem]
  dark:text-white
">
              Things

              <span className="block text-zinc-200 dark:text-zinc-800">
                I've
              </span>

              <span className="relative inline-block">
                built

                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{
                    delay: 0.8,
                    duration: 0.8,
                  }}
                  className="absolute bottom-[-3px] left-0 h-2 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 sm:h-2.5"
                />
              </span>

              <span className="text-violet-500">.</span>
            </h1>

            {/* Description */}
            <div className="mt-8 flex max-w-2xl gap-4">
              <span className="mt-2 hidden h-10 w-1 rounded-full bg-violet-500 sm:block" />

              <p className="max-w-xl text-sm leading-7 text-zinc-500 sm:text-base dark:text-zinc-400">
                Applications, systems, experiments, and interactive
                experiences built while exploring development, data,
                and problem solving.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-8 flex flex-wrap gap-2">
              <MiniStat
                number={String(projectCount).padStart(2, "0")}
                label="Projects"
              />

              <MiniStat
                number="03"
                label="Focus Areas"
              />

              <MiniStat
                number="∞"
                label="Ideas"
              />
            </div>
          </motion.div>

          {/* Focus Card */}
          <motion.div
            initial={{ opacity: 0, x: 30, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{
              delay: 0.25,
              duration: 0.7,
            }}
            whileHover={{
              y: -6,
              rotate: -1,
            }}
            className="
  hidden
  overflow-hidden
  rounded-[2rem]
  border
  border-zinc-200/80
  bg-white/80
  p-5
  shadow-[0_20px_60px_rgba(0,0,0,0.06)]
  backdrop-blur-xl
  transition-all
  lg:block
  dark:border-zinc-800
  dark:bg-zinc-900/80
  dark:shadow-[0_20px_60px_rgba(0,0,0,0.25)]
"
          >
            {/* Card Header */}
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400">
                Focus Areas
              </span>

              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            </div>

            {/* Focus Items */}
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

            {/* Bottom */}
            <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
              <span className="text-[8px] font-bold uppercase tracking-widest text-zinc-400">
                Explore Projects
              </span>

              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
              >
                <FaArrowDown className="text-[9px]" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   MINI STAT
========================================================= */

function MiniStat({ number, label }) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-2 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/70">
      <span className="text-xs font-black text-zinc-950 dark:text-white">
        {number}
      </span>

      <span className="text-[8px] font-black uppercase tracking-widest text-zinc-400">
        {label}
      </span>
    </div>
  );
}

/* =========================================================
   FOCUS ITEM
========================================================= */

function FocusItem({ icon, label, color }) {
  return (
    <motion.div
      whileHover={{ x: 4 }}
      className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-zinc-50 dark:hover:bg-zinc-800/60"
    >
      <span className={`text-lg ${color}`}>
        {icon}
      </span>

      <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
        {label}
      </span>
    </motion.div>
  );
}

export default ProjectsHero;