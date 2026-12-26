// src/components/projects/ProjectsHero.jsx

import { motion } from "framer-motion";
import { FaArrowDown, FaCode } from "react-icons/fa";

function ProjectsHero({ projectCount = 0 }) {
  return (
    <section className="relative overflow-hidden bg-[#FAF8F9] px-5 pb-10 pt-28 dark:bg-[#0E0C0F] sm:px-8 sm:pb-14 lg:px-12">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Blush glow */}
        <div className="absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#EBC9D7]/40 blur-3xl dark:bg-[#9F3F67]/15" />

        {/* Rose glow */}
        <div className="absolute -bottom-40 left-1/3 h-[350px] w-[350px] rounded-full bg-[#C85C88]/20 blur-3xl dark:bg-[#C85C88]/10" />

        {/* Subtle Grid */}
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
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C85C88] opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#9F3F67] dark:bg-[#E57BA3]" />
            </span>

            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#6B6268] dark:text-zinc-400">
              Selected Work
            </span>

            <span className="rounded-full bg-[#FDF0F5] px-2.5 py-1 text-[9px] font-black text-[#9F3F67] dark:bg-[#231B24] dark:text-[#E57BA3]">
              {String(projectCount).padStart(2, "0")}
            </span>
          </div>

          <div className="hidden rounded-full border border-[#EBC9D7] bg-white/80 px-3 py-1.5 text-[9px] font-black uppercase tracking-widest text-[#6B6268] backdrop-blur-md dark:border-[#3F3542] dark:bg-[#171419]/80 dark:text-zinc-400 sm:block">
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
              <span className="rounded-full bg-[#9F3F67] px-2.5 py-1 text-[8px] font-black uppercase tracking-widest text-white dark:bg-[#E57BA3] dark:text-[#0E0C0F]">
                01
              </span>

              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#6B6268] dark:text-zinc-400">
                The work behind the code
              </span>
            </div>

            {/* Heading */}
            <h1 className="max-w-5xl text-[4.5rem] font-black leading-[0.82] tracking-[-0.075em] text-[#2D2530] dark:text-[#F7F3F5] sm:text-7xl md:text-8xl lg:text-[7rem] xl:text-[7.8rem]">
              Things
              <span className="block font-serif font-normal italic tracking-normal text-[#EBC9D7] dark:text-[#3F3542]">
                I've
              </span>
              <span className="relative inline-block">
                built
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                  className="absolute bottom-[-3px] left-0 h-2 rounded-full bg-gradient-to-r from-[#9F3F67] via-[#C85C88] to-[#EBC9D7] sm:h-2.5"
                />
              </span>
              <span className="text-[#9F3F67] dark:text-[#E57BA3]">.</span>
            </h1>

            {/* Description */}
            <div className="mt-8 flex max-w-2xl gap-4">
              <span className="mt-2 hidden h-10 w-1 rounded-full bg-[#9F3F67] dark:bg-[#E57BA3] sm:block" />

              <p className="max-w-xl text-sm leading-7 text-[#6B6268] dark:text-zinc-400 sm:text-base">
                Web applications, interactive systems, and digital experiences
                built while exploring development and real-world problem
                solving.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-8 flex flex-wrap gap-2">
              <MiniStat
                number={String(projectCount).padStart(2, "0")}
                label="Projects"
              />
              <MiniStat number="01" label="Focus Area" />
              <MiniStat number="∞" label="Ideas" />
            </div>
          </motion.div>

          {/* Focus Card */}
          <motion.div
            initial={{ opacity: 0, x: 30, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            whileHover={{ y: -6, rotate: -1 }}
            className="hidden overflow-hidden rounded-[2rem] border border-[#EBC9D7]/80 bg-white/85 p-5 shadow-[0_20px_60px_rgba(45,37,48,0.06)] backdrop-blur-xl transition-all dark:border-[#2A242D] dark:bg-[#171419]/85 dark:shadow-[0_20px_60px_rgba(0,0,0,0.3)] lg:block"
          >
            {/* Card Header */}
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#6B6268] dark:text-zinc-400">
                Focus Area
              </span>

              <span className="h-2 w-2 animate-pulse rounded-full bg-[#C85C88]" />
            </div>

            {/* Focus Item */}
            <div className="mt-6 space-y-3">
              <FocusItem
                icon={<FaCode />}
                label="Web Development"
                color="text-[#9F3F67] dark:text-[#E57BA3]"
              />
            </div>

            {/* Bottom */}
            <div className="mt-6 flex items-center justify-between border-t border-[#EBC9D7]/60 pt-4 dark:border-[#2A242D]">
              <span className="text-[8px] font-bold uppercase tracking-widest text-[#6B6268] dark:text-zinc-400">
                Explore Projects
              </span>

              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2D2530] text-white dark:bg-[#E57BA3] dark:text-[#0E0C0F]"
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
    <div className="flex items-center gap-2 rounded-full border border-[#EBC9D7] bg-white/80 px-3 py-2 backdrop-blur-md dark:border-[#3F3542] dark:bg-[#171419]/80">
      <span className="text-xs font-black text-[#2D2530] dark:text-white">
        {number}
      </span>

      <span className="text-[8px] font-black uppercase tracking-widest text-[#6B6268] dark:text-zinc-400">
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
      className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-[#FDF0F5]/70 dark:hover:bg-[#231B24]/70"
    >
      <span className={`text-lg ${color}`}>{icon}</span>

      <span className="text-xs font-bold text-[#2D2530] dark:text-zinc-200">
        {label}
      </span>
    </motion.div>
  );
}

export default ProjectsHero;