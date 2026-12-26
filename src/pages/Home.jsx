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
import AchievementMarquee from "../components/ui/AchievementMarquee";
import AnimatedStat from "../components/ui/AnimatedStat";
import TechCloud from "../components/home/TechCloud";
import FeaturedProjects from "../components/home/FeaturedProjects";
import QuickContact from "../components/home/QuickContact";

import { stats } from "../data/homeData";

const GMAIL_URL =
  "https://mail.google.com/mail/?view=cm&fs=1&to=angel.lustre2005@gmail.com&su=Portfolio%20Inquiry";

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

function Home() {
  return (
    <PageLayout>
      {/* HERO SECTION — CLEAN & CENTERED */}
      <section className="relative w-full overflow-hidden bg-[#FAF8F9] pb-20 pt-36 sm:pt-44 lg:pb-28 lg:pt-48 dark:bg-[#0E0C0F]">
        {/* Subtle Radial Dot Background */}
        <div className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-15">
          <div className="h-full w-full bg-[radial-gradient(#d8bcc8_1px,transparent_1px)] [background-size:28px_28px] dark:bg-[radial-gradient(#3f3542_1px,transparent_1px)]" />
        </div>
        {/* Soft Ambient Glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EBC9D7]/35 blur-3xl dark:bg-[#9F3F67]/15" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center"
          >
            {/* Status Badge */}
            <motion.div
              variants={heroItemVariants}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#EBC9D7] bg-[#FDF0F5] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#9F3F67] dark:border-[#3F3542] dark:bg-[#1A151C] dark:text-[#E57BA3]"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#C85C88]" />
              Available for opportunities
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={heroItemVariants}
              className="text-5xl font-black leading-[0.95] tracking-[-0.04em] text-[#2D2530] sm:text-7xl lg:text-[5.5rem] dark:text-[#F7F3F5]"
            >
              Ready to Build <br />
              & Scale with{" "}
              <span className="font-serif font-normal italic tracking-normal text-[#9F3F67] dark:text-[#E57BA3]">
                Purpose.
              </span>
            </motion.h1>

            {/* Bio Summary */}
            <motion.p
              variants={heroItemVariants}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#6B6268] sm:text-lg sm:leading-8 dark:text-zinc-400"
            >
              I'm{" "}
              <strong className="font-semibold text-[#2D2530] dark:text-white">
                Darlene Angel Custodio
              </strong>
              , a full-stack & mobile UI developer crafting performant,
              user-centered web solutions, data workflows, and interactive
              applications.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={heroItemVariants}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
            >
              <Link
                to="/projects"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#2D2530] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#2D2530]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#9F3F67] dark:bg-white dark:text-[#2D2530] dark:shadow-none dark:hover:bg-[#E57BA3] dark:hover:text-white"
              >
                Explore Projects
                <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#EBC9D7] bg-white px-7 py-3.5 text-sm font-bold text-[#2D2530] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-[#FDF0F5] dark:border-[#3F3542] dark:bg-[#171419] dark:text-zinc-200 dark:hover:border-[#E57BA3]/50"
              >
                <FaDownload className="text-xs text-[#9F3F67] dark:text-[#E57BA3]" />
                Download Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={heroItemVariants}
              className="mt-10 flex items-center justify-center gap-3"
            >
              <a
                href="https://github.com/darleneangel"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EBC9D7] bg-white text-[#2D2530] transition duration-300 hover:border-[#9F3F67] hover:bg-[#9F3F67] hover:text-white dark:border-[#3F3542] dark:bg-[#171419] dark:text-zinc-300 dark:hover:border-[#E57BA3] dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F]"
              >
                <FaGithub className="text-sm" />
              </a>

              <a
                href="https://www.linkedin.com/in/darlene-custodio-13011b320/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EBC9D7] bg-white text-[#2D2530] transition duration-300 hover:border-[#9F3F67] hover:bg-[#9F3F67] hover:text-white dark:border-[#3F3542] dark:bg-[#171419] dark:text-zinc-300 dark:hover:border-[#E57BA3] dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F]"
              >
                <FaLinkedinIn className="text-sm" />
              </a>

              <a
                href={GMAIL_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Send Email via Gmail"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EBC9D7] bg-white text-[#2D2530] transition duration-300 hover:border-[#9F3F67] hover:bg-[#9F3F67] hover:text-white dark:border-[#3F3542] dark:bg-[#171419] dark:text-zinc-300 dark:hover:border-[#E57BA3] dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F]"
              >
                <HiMail className="text-base" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <AchievementMarquee />

      {/* OVERVIEW & METRICS DASHBOARD */}
      <section className="bg-[#FDF0F5]/45 py-16 sm:py-24 dark:bg-[#141116]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9F3F67] dark:text-[#E57BA3]">
                Metrics & Stack
              </p>
              <h2 className="mt-1 text-2xl font-black tracking-tight text-[#2D2530] sm:text-4xl dark:text-[#F7F3F5]">
                Snapshot & Expertise
              </h2>
            </div>

            <div className="inline-flex w-fit items-center rounded-full border border-[#EBC9D7] bg-white px-3.5 py-1 text-xs font-medium text-[#6B6268] shadow-sm dark:border-[#3F3542] dark:bg-[#171419] dark:text-zinc-400">
              2026 • Developer Portfolio
            </div>
          </div>

          {/* Stats Grid — Equal Height */}
          <div className="grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <AnimatedStat key={stat.label} {...stat} />
            ))}
          </div>

          {/* Tech Cloud */}
          <div className="mt-4">
            <TechCloud />
          </div>

          {/* Projects & Quick Contact Grid — Equal Height */}
          <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-12">
            <div className="flex h-full flex-col rounded-3xl border border-[#EBC9D7]/80 bg-white p-5 shadow-sm sm:p-8 lg:col-span-8 dark:border-[#2A242D] dark:bg-[#171419]">
              <FeaturedProjects />
            </div>

            <div className="h-full lg:col-span-4">
              <QuickContact />
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="relative overflow-hidden bg-[#2D2530] py-20 text-white dark:bg-black sm:py-28">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C85C88]/20 blur-3xl" />

        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#EBC9D7]/70">
            Let's Collaborate
          </p>

          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
            Have a project in mind?{" "}
            <span className="block font-serif font-normal italic text-[#EBC9D7] sm:inline">
              Let's build it.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#EBC9D7]/80 sm:text-base">
            Whether you need a full web application, mobile interface design, or
            data workflow optimization, I'm available for full-time roles and
            key collaborations.
          </p>

          <div className="mt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#2D2530] shadow-xl transition duration-300 hover:-translate-y-0.5 hover:bg-[#FDF0F5]"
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