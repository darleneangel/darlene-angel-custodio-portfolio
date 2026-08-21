// src/pages/Home.jsx

import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaDownload,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import { Link } from "react-router-dom";

import PageLayout from "../components/layout/PageLayout";
import FloatingCollage from "../components/home/FloatingCollage";
import AchievementMarquee from "../components/ui/AchievementMarquee";
import AnimatedStat from "../components/ui/AnimatedStat";
import TechCloud from "../components/home/TechCloud";
import FeaturedProjects from "../components/home/FeaturedProjects";
import QuickContact from "../components/home/QuickContact";

import { stats } from "../data/homeData";

// Hero Motion Variants (Matched to Projects Hero Transition)
const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const heroImageVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.15,
    },
  },
};

function Home() {
  return (
    <PageLayout>
      {/* HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-white pt-20 sm:pt-24 lg:pt-16 dark:bg-zinc-950">
        {/* Subtle Background Grid Pattern */}
        <div className="pointer-events-none absolute inset-0 opacity-30 dark:opacity-15">
          <div className="h-full w-full bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)] [background-size:4rem_4rem] dark:bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
            className="grid items-end gap-8 lg:grid-cols-12 lg:gap-8"
          >

            

            
            {/* LEFT CONTENT */}
            <div className="relative z-10 py-8 lg:col-span-7 lg:py-16">
              {/* Status Badge */}
              <motion.div
                variants={heroItemVariants}
                
              
                className="max-w-5xl text-6xl font-black leading-[0.9] tracking-[-0.06em] sm:text-7xl lg:text-[7rem]"
              >
                Ready to Build & Scale
                <span className="block text-zinc-300 dark:text-zinc-700" />
                with purpose
              </motion.div>

              {/* Bio Summary */}
              <motion.p
                variants={heroItemVariants}
                className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg sm:leading-8 dark:text-zinc-400"
              >
                I'm{" "}
                <strong className="font-semibold text-zinc-950 dark:text-white">
                  Darlene Angel Custodio
                </strong>
                , a full-stack & mobile UI developer crafting performant, user-centered web solutions, data workflows, and interactive applications.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                variants={heroItemVariants}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <Link
                  to="/projects"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-zinc-950 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-zinc-950/10 transition duration-300 hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:shadow-none dark:hover:bg-zinc-200"
                >
                  Explore Projects
                  <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-zinc-200 bg-white px-6 py-3.5 text-sm font-bold text-zinc-800 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80"
                >
                  <FaDownload className="text-xs text-zinc-500" />
                  Download Resume
                </a>
              </motion.div>

              {/* Social Links */}
              <motion.div
                variants={heroItemVariants}
                className="mt-10 flex items-center gap-3 border-t border-zinc-100 pt-6 dark:border-zinc-900"
              >
                <span className="mr-1 text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Connect
                </span>

                <a
                  href="https://github.com/darleneangel"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50/50 text-zinc-600 transition duration-300 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400 dark:hover:border-white dark:hover:bg-white dark:hover:text-zinc-950"
                >
                  <FaGithub className="text-sm" />
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50/50 text-zinc-600 transition duration-300 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400 dark:hover:border-white dark:hover:bg-white dark:hover:text-zinc-950"
                >
                  <FaLinkedinIn className="text-sm" />
                </a>

                <a
                  href="mailto:angel.lustre2005@gmail.com"
                  aria-label="Send Email"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50/50 text-zinc-600 transition duration-300 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400 dark:hover:border-white dark:hover:bg-white dark:hover:text-zinc-950"
                >
                  <HiMail className="text-base" />
                </a>
              </motion.div>
            </div>

            {/* RIGHT SIDE: FLUSH IMAGE */}
            <motion.div
              variants={heroImageVariants}
              className="relative flex justify-center lg:col-span-5 lg:justify-end lg:-mt-12"
            >
              <FloatingCollage />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <AchievementMarquee />

      {/* OVERVIEW & METRICS DASHBOARD */}
      <section className="bg-zinc-50/80 py-16 sm:py-24 dark:bg-zinc-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-500">
                Metrics & Stack
              </p>
              <h2 className="mt-1 text-2xl font-black tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
                Snapshot & Expertise
              </h2>
            </div>

            <div className="inline-flex w-fit items-center rounded-full border border-zinc-200 bg-white px-3.5 py-1 text-xs font-medium text-zinc-500 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
              2026 • Developer Portfolio
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <AnimatedStat key={stat.label} {...stat} />
            ))}
          </div>

          {/* Tech Cloud */}
          <div className="mt-4">
            <TechCloud />
          </div>

          {/* Projects & Quick Contact Grid */}
          <div className="mt-4 grid gap-4 lg:grid-cols-12">
            <div className="rounded-3xl border border-zinc-200/80 bg-white p-5 shadow-sm sm:p-8 lg:col-span-8 dark:border-zinc-800 dark:bg-zinc-950">
              <FeaturedProjects />
            </div>

            <div className="lg:col-span-4">
              <QuickContact />
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="relative overflow-hidden bg-zinc-950 py-20 text-white dark:bg-black sm:py-28">
        {/* Glow backdrop effect */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/15 blur-3xl" />

        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-zinc-500">
            Let's Collaborate
          </p>

          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
            Have a project in mind?{" "}
            <span className="block text-violet-400 sm:inline">
              Let's build it.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Whether you need a full web application, mobile interface design, or data workflow optimization, I'm available for full-time roles and key collaborations.
          </p>

          <div className="mt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-zinc-950 shadow-xl transition duration-300 hover:-translate-y-0.5 hover:bg-zinc-100"
            >
              Get In Touch
              <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

export default Home;