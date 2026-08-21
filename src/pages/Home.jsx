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

//images




import { FaArrowUpRightFromSquare } from "react-icons/fa6";

import { stats } from "../data/homeData";

function Home() {
  return (
    <PageLayout>
      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden bg-white pt-32 dark:bg-zinc-950">
        {/* Decorative grid */}
        <div className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)] [background-size:80px_80px] dark:bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)]" />
        </div>

        <div className="relative mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-8 px-6 pb-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-wider shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/80">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              Freshly graduated • Ready to build
            </div>

            <h1 className="text-[3.5rem] font-black leading-[0.9] tracking-[-0.06em] text-zinc-950 sm:text-7xl lg:text-[6.5rem] dark:text-white">
              I build.
              <span className="block text-violet-400">
                I analyze.
              </span>
              <span className="block">
                I create.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              I'm{" "}
              <strong className="text-zinc-950 dark:text-white">
                Darlene Angel Custodio
              </strong>
              , a BSIT graduate exploring the intersection of
              web development, data, and business problem-solving.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/projects"
                className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-zinc-950 px-6 py-4 font-bold text-white shadow-xl transition hover:-translate-y-1 dark:bg-white dark:text-zinc-950"
              >
                Explore Projects
                <FaArrowRight className="transition group-hover:translate-x-1" />
              </Link>

              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center justify-center gap-3 rounded-2xl border border-zinc-200 bg-white px-6 py-4 font-bold transition hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900"
              >
                <FaDownload />
                Resume
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <span className="mr-2 text-xs uppercase tracking-wider text-zinc-400">
                Connect
              </span>

              <a
                href="https://github.com/darleneangel"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 transition hover:-translate-y-1 hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:hover:bg-white dark:hover:text-zinc-950"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 transition hover:-translate-y-1 hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:hover:bg-white dark:hover:text-zinc-950"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="mailto:angel.lustre2005@gmail.com"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 transition hover:-translate-y-1 hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:hover:bg-white dark:hover:text-zinc-950"
              >
                <HiMail />
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLLAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.15,
            }}
            className="relative"
          >
            <FloatingCollage />
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <AchievementMarquee />

      {/* DASHBOARD */}
      <section className="bg-zinc-50 py-20 dark:bg-zinc-900/40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {/* Section heading */}
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                The dashboard
              </p>

              <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
                A little snapshot of me.
              </h2>
            </div>

            <div className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950">
              2026 • Portfolio
            </div>
          </div>

          {/* Stats */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <AnimatedStat
                key={stat.label}
                {...stat}
              />
            ))}
          </div>

          {/* Tech */}
          <div className="mt-5">
            <TechCloud />
          </div>

          {/* Project + contact */}
          <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.4fr]">
            <div className="rounded-[2rem] border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950 sm:p-8">
              <FeaturedProjects />
            </div>

            <QuickContact />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-zinc-950 py-24 text-white dark:bg-black">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">
            What's next?
          </p>

          <h2 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">
            Let's make something
            <span className="text-fuchsia-400"> interesting.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-zinc-400">
            Whether it's a web application, data-driven solution,
            or a business problem waiting to be understood —
            I'm ready for the challenge.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-white px-7 py-4 font-bold text-zinc-950 transition hover:-translate-y-1 hover:bg-zinc-200"
          >
            Get in touch
            <FaArrowRight />
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}

export default Home;