// src/pages/Projects.jsx

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  FaCode,
  FaDatabase,
  FaMobileAlt,
  FaLayerGroup,
  FaArrowDown,
} from "react-icons/fa";

import { projectsData } from "../data/projectsData";

import ProjectFilters from "../components/projects/ProjectFilters";
import ProjectCarousel from "../components/projects/ProjectCarousel";
import ProjectModal from "../components/projects/ProjectModal";

export function ProjectsHero({ projectCount = 0 }) {
  const count = String(projectCount).padStart(2, "0");

  return (
    <section className="relative overflow-hidden bg-[#FAF8F9] px-6 pb-20 pt-36 dark:bg-[#0E0C0F] sm:pt-40 lg:px-8">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#EBC9D7]/40 blur-3xl dark:bg-[#9F3F67]/15" />
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#C85C88]/20 blur-3xl dark:bg-[#C85C88]/10" />
        <div className="absolute inset-0 opacity-40 dark:opacity-15">
          <div className="h-full w-full bg-[radial-gradient(#d8bcc8_1px,transparent_1px)] [background-size:28px_28px] dark:bg-[radial-gradient(#3f3542_1px,transparent_1px)]" />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Top Header Label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-center justify-between"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EBC9D7] bg-[#FDF0F5] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#9F3F67] dark:border-[#3F3542] dark:bg-[#1A151C] dark:text-[#E57BA3]">
            <span>✦</span>
            Portfolio
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-[#EBC9D7] bg-white px-4 py-2 text-xs font-bold dark:border-[#3F3542] dark:bg-[#171419] sm:flex">
            <span className="uppercase tracking-wider text-[#6B6268] dark:text-zinc-400">
              Archive
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#C85C88]" />
            <span className="text-[#2D2530] dark:text-white">{count}</span>
          </div>
        </motion.div>

        {/* Hero Grid Content */}
        <div className="grid items-end gap-12 lg:grid-cols-[1fr_0.8fr]">
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="max-w-5xl text-6xl font-black leading-[0.92] tracking-[-0.05em] text-[#2D2530] sm:text-7xl lg:text-[6.5rem] dark:text-[#F7F3F5]">
              Ideas turned
              <span className="block font-serif font-normal italic tracking-normal text-[#9F3F67] dark:text-[#E57BA3]">
                into digital.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-[#6B6268] dark:text-zinc-400">
              A collection of web applications, mobile systems, analytical
              solutions, and interactive experiments created to solve real
              problems through technology.
            </p>

            {/* Stat Pills */}
            <div className="mt-8 flex flex-wrap gap-3">
              <StatPill number={count} label="Projects" />
              <StatPill number="03" label="Domains" />
              <StatPill number="∞" label="Possibilities" />
            </div>
          </motion.div>

          {/* Right Card Column */}
          <motion.div
            initial={{ opacity: 0, rotate: 4, scale: 0.95 }}
            animate={{ opacity: 1, rotate: 2, scale: 1 }}
            transition={{ duration: 0.8 }}
            whileHover={{ rotate: 0, y: -5 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="rotate-2 rounded-[2rem] border border-[#EBC9D7] bg-white p-6 shadow-2xl shadow-[#2D2530]/5 dark:border-[#3F3542] dark:bg-[#171419]">
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-[#EBC9D7]/60 pb-4 dark:border-[#2A242D]">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF0F5] text-[#9F3F67] dark:bg-[#231B24] dark:text-[#E57BA3]">
                    <FaLayerGroup />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#6B6268] dark:text-zinc-400">
                      What I build
                    </p>
                    <p className="text-sm font-black text-[#2D2530] dark:text-white">
                      Across different domains
                    </p>
                  </div>
                </div>
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#C85C88]" />
              </div>

              {/* Focus List */}
              <div className="mt-4 space-y-2">
                <FocusItem
                  icon={<FaCode />}
                  number="01"
                  title="Web Development"
                  text="Interfaces & systems"
                />
                <FocusItem
                  icon={<FaDatabase />}
                  number="02"
                  title="Data & Analysis"
                  text="Workflows & insights"
                />
                <FocusItem
                  icon={<FaMobileAlt />}
                  number="03"
                  title="Mobile & Interactive"
                  text="Apps & game prototypes"
                />
              </div>

              {/* Card Footer */}
              <div className="mt-6 flex items-center justify-between border-t border-[#EBC9D7]/60 pt-4 dark:border-[#2A242D]">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6268] dark:text-zinc-400">
                    Explore the work
                  </p>
                  <p className="text-xs text-[#6B6268] dark:text-zinc-400">
                    Scroll through the collection
                  </p>
                </div>
                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2D2530] text-white dark:bg-[#E57BA3] dark:text-[#0E0C0F]"
                >
                  <FaArrowDown className="text-xs" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function StatPill({ number, label }) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-[#EBC9D7] bg-white px-4 py-2 text-xs font-bold text-[#6B6268] shadow-sm dark:border-[#3F3542] dark:bg-[#171419] dark:text-zinc-400">
      <span className="font-black text-[#2D2530] dark:text-white">{number}</span>
      <span className="uppercase tracking-wider">{label}</span>
    </div>
  );
}

function FocusItem({ icon, number, title, text }) {
  return (
    <div className="group flex items-center gap-3 rounded-2xl border border-transparent p-2.5 transition-all duration-300 hover:border-[#EBC9D7] hover:bg-[#FDF0F5]/60 dark:hover:border-[#3F3542] dark:hover:bg-[#1F1A22]">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDF0F5] text-[#9F3F67] dark:bg-[#231B24] dark:text-[#E57BA3]">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-[#9F3F67]/60 dark:text-[#E57BA3]/60">
            {number}
          </span>
          <p className="truncate text-xs font-black text-[#2D2530] dark:text-white">
            {title}
          </p>
        </div>
        <p className="text-[11px] text-[#6B6268] dark:text-zinc-400">{text}</p>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [modalProject, setModalProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projectsData;
    return projectsData.filter(
      (p) => p.category.toLowerCase() === activeFilter.toLowerCase()
    );
  }, [activeFilter]);

  return (
    <div className="min-h-screen bg-[#FAF8F9] text-[#2D2530] dark:bg-[#0E0C0F] dark:text-[#F7F3F5]">
      <ProjectsHero projectCount={projectsData.length} />

      <div className="mt-8">
        <ProjectFilters
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />
      </div>

      <div className="mt-6 pb-16">
        <ProjectCarousel
          projects={filteredProjects}
          onProjectClick={(project) => setModalProject(project)}
        />
      </div>

      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </div>
  );
}