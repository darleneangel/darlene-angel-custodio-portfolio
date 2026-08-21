import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
import ProjectFeatures from "../components/projects/ProjectFeatures";
import ProjectModal from "../components/projects/ProjectModal"; // 👈 1. IMPORT MODAL

export function ProjectsHero({ projectCount = 0 }) {
  const count = String(projectCount).padStart(2, "0");

  return (
    <section className="relative overflow-hidden bg-white px-6 pb-20 pt-36 dark:bg-zinc-950 sm:pt-40 lg:px-8">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-violet-300/20 blur-3xl dark:bg-violet-500/10" />
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-fuchsia-300/20 blur-3xl dark:bg-fuchsia-500/10" />
        <div className="absolute inset-0 opacity-30 dark:opacity-10">
          <div className="h-full w-full bg-[radial-gradient(#a1a1aa_1px,transparent_1px)] [background-size:28px_28px]" />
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
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-500 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/80">
            <span className="text-fuchsia-400">✦</span>
            Portfolio
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-xs font-bold dark:border-zinc-800 dark:bg-zinc-900 sm:flex">
            <span className="uppercase tracking-wider text-zinc-500">Archive</span>
            <span className="h-1 w-1 rounded-full bg-fuchsia-500" />
            <span className="text-zinc-900 dark:text-zinc-100">{count}</span>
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
            <h1 className="max-w-5xl text-6xl font-black leading-[0.9] tracking-[-0.06em] sm:text-7xl lg:text-[7rem]">
              Ideas turned
              <span className="block text-zinc-300 dark:text-zinc-700">
                into digital.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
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
            <div className="rotate-2 rounded-[2rem] border border-zinc-200 bg-zinc-50 p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300">
                    <FaLayerGroup />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                      What I build
                    </p>
                    <p className="text-sm font-black text-zinc-900 dark:text-zinc-100">
                      Across different domains
                    </p>
                  </div>
                </div>
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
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
              <div className="mt-6 flex items-center justify-between border-t border-zinc-200 pt-4 dark:border-zinc-800">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    Explore the work
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    Scroll through the collection
                  </p>
                </div>
                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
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
    <div className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-bold text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
      <span className="font-black text-zinc-900 dark:text-zinc-100">{number}</span>
      <span className="uppercase tracking-wider text-zinc-500">{label}</span>
    </div>
  );
}

function FocusItem({ icon, number, title, text }) {
  return (
    <div className="group flex items-center gap-3 rounded-2xl border border-transparent p-2.5 transition-all duration-300 hover:border-zinc-200 hover:bg-white dark:hover:border-zinc-800 dark:hover:bg-zinc-950">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-zinc-400">{number}</span>
          <p className="truncate text-xs font-black text-zinc-900 dark:text-zinc-100">
            {title}
          </p>
        </div>
        <p className="text-[11px] text-zinc-500">{text}</p>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(projectsData[0]);
  const [modalProject, setModalProject] = useState(null); // 👈 2. MODAL STATE VARIABLE

  // Filter projects dynamically based on category tab selection
  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projectsData;
    return projectsData.filter(
      (p) => p.category.toLowerCase() === activeFilter.toLowerCase()
    );
  }, [activeFilter]);

  // Keep selected project aligned with current active filter list
  const activeProject = useMemo(() => {
    if (filteredProjects.includes(selectedProject)) {
      return selectedProject;
    }
    return filteredProjects[0] || null;
  }, [filteredProjects, selectedProject]);

  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Hero Header */}
      <ProjectsHero projectCount={projectsData.length} />

      {/* Filter Tabs */}
      <div className="mt-8">
        <ProjectFilters
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />
      </div>

      {/* Interactive Carousel */}
      <div className="mt-6">
        <ProjectCarousel
          projects={filteredProjects}
          onProjectClick={(project) => {
            setSelectedProject(project); // Active feature highlights
            setModalProject(project);    // 👈 3. OPENS MODAL ON CLICK
          }}
        />
      </div>

      {/* Dynamic Features Grid based on Active Selected Project */}
      <AnimatePresence mode="wait">
        {activeProject && (
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <ProjectFeatures project={activeProject} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 👈 4. RENDER POPUP MODAL */}
      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </div>
  );
}