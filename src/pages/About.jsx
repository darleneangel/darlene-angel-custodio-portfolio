import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaGraduationCap,
  FaUsers,
  FaCode,
  FaChartLine,
  FaGamepad,
  FaLightbulb,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";


import PageLayout from "../components/layout/PageLayout";

import portrait from "../assets/profile/portrait.jpg";

import {
  skillCategories,
  education,
  leadership,
  currentlyExploring,
} from "../data/aboutData";

function About() {
  const [activeCategory, setActiveCategory] = useState("web");

  const activeSkills = skillCategories.find(
    (category) => category.id === activeCategory
  );

  return (
    <PageLayout>
      <main className="overflow-hidden bg-white dark:bg-zinc-950">

        {/* =====================================================
            HERO
        ====================================================== */}

        <section className="relative px-6 pb-20 pt-36 sm:pt-40 lg:px-8">
          {/* Background decoration */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-violet-300/20 blur-3xl dark:bg-violet-500/10" />

            <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-fuchsia-300/20 blur-3xl dark:bg-fuchsia-500/10" />

            <div className="absolute inset-0 opacity-30 dark:opacity-10">
              <div className="h-full w-full bg-[radial-gradient(#a1a1aa_1px,transparent_1px)] [background-size:28px_28px]" />
            </div>
          </div>

          <div className="relative mx-auto max-w-7xl">
            <div className="grid items-end gap-12 lg:grid-cols-[1fr_0.8fr]">

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
              >
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-500 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/80">
                  <span className="text-fuchsia-400">✦</span>
                  Behind the code
                </div>

                <h1 className="max-w-5xl text-6xl font-black leading-[0.9] tracking-[-0.06em] sm:text-7xl lg:text-[7rem]">
                  More than
                  <span className="block text-zinc-300 dark:text-zinc-700">
                    just code.
                  </span>
                </h1>

                <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                  I'm a recent Information Technology graduate who
                  enjoys turning ideas, requirements, and messy
                  problems into things that actually work.
                </p>
              </motion.div>

              {/* Identity card */}
              <motion.div
                initial={{ opacity: 0, rotate: 4, scale: 0.95 }}
                animate={{ opacity: 1, rotate: 2, scale: 1 }}
                transition={{ duration: 0.8 }}
                whileHover={{ rotate: 0, y: -5 }}
                className="relative mx-auto w-full max-w-md"
              >
                <div className="rotate-2 rounded-[2rem] border border-zinc-200 bg-zinc-50 p-5 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-zinc-200 dark:bg-zinc-800">
                    <img
                      src={portrait}
                      alt="Darlene Angel Custodio"
                      className="h-full w-full object-cover"
                    />

                   

                    <div className="absolute bottom-4 left-4 rounded-xl bg-white/90 px-4 py-2 backdrop-blur dark:bg-zinc-950/90">
                      <p className="text-xs text-zinc-500">
                        currently
                      </p>
                      <p className="font-bold">
                        building my next chapter.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-2 pb-1 pt-5">
                    <div>
                      <p className="font-black">
                        Darlene Angel Custodio
                      </p>

                      <p className="text-sm text-zinc-500">
                        Developer • Analyst • Builder
                      </p>
                    </div>

                    <span className="text-2xl">✦</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* =====================================================
            QUICK IDENTITY STRIP
        ====================================================== */}

        <section className="border-y border-zinc-200 bg-zinc-950 text-white dark:border-zinc-800">
          <div className="mx-auto grid max-w-7xl sm:grid-cols-3">

            <div className="border-b border-white/10 px-6 py-8 sm:border-b-0 sm:border-r">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                Background
              </p>

              <p className="mt-2 text-xl font-black">
                Information Technology
              </p>
            </div>

            <div className="border-b border-white/10 px-6 py-8 sm:border-b-0 sm:border-r">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                Leadership
              </p>

              <p className="mt-2 text-xl font-black">
                SSG Executive Board
              </p>
            </div>

            <div className="px-6 py-8">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                Direction
              </p>

              <p className="mt-2 text-xl font-black">
                Build • Analyze • Improve
              </p>
            </div>

          </div>
        </section>

        {/* =====================================================
            EDUCATION + LEADERSHIP
        ====================================================== */}

        <section className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">

            <div className="mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                Where I came from
              </p>

              <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
                The foundation.
              </h2>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">

              {/* Education */}
              <motion.div
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-50 p-7 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-violet-400/20 blur-2xl" />

                <div className="relative">

                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-300">
                      <FaGraduationCap className="text-xl" />
                    </div>

                    <span className="text-4xl text-zinc-200 dark:text-zinc-800">
                      01
                    </span>
                  </div>

                  <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                    Education
                  </p>

                  <h3 className="mt-3 max-w-xl text-2xl font-black">
                    {education.degree}
                  </h3>

                  <p className="mt-2 font-semibold text-violet-500">
                    {education.school}
                  </p>

                  <p className="mt-5 text-sm leading-7 text-zinc-500">
                    {education.description}
                  </p>
                </div>
              </motion.div>

              {/* Leadership */}
              <motion.div
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-50 p-7 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-fuchsia-400/20 blur-2xl" />

                <div className="relative">

                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-500/10 dark:text-fuchsia-300">
                      <FaUsers className="text-xl" />
                    </div>

                    <span className="text-4xl text-zinc-200 dark:text-zinc-800">
                      02
                    </span>
                  </div>

                  <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                    Leadership
                  </p>

                  <h3 className="mt-3 text-2xl font-black">
                    {leadership.position}
                  </h3>

                  <p className="mt-2 font-semibold text-fuchsia-500">
                    {leadership.organization} • {leadership.period}
                  </p>

                  <p className="mt-5 text-sm leading-7 text-zinc-500">
                    {leadership.description}
                  </p>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* =====================================================
            SKILLS
        ====================================================== */}

        <section className="border-y border-zinc-200 bg-zinc-50 px-6 py-24 dark:border-zinc-800 dark:bg-zinc-900/40 lg:px-8">
          <div className="mx-auto max-w-7xl">

            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                My toolkit
              </p>

              <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
                Different tools.
                <span className="block text-zinc-400 dark:text-zinc-600">
                  Same goal.
                </span>
              </h2>

              <p className="mt-5 leading-7 text-zinc-500">
                I don't see technologies as isolated skills.
                They're tools I use to understand a problem,
                design a solution, and build something useful.
              </p>
            </div>

            {/* Category tabs */}
            <div className="mt-12 flex flex-wrap gap-3">
              {skillCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-3 rounded-2xl border px-5 py-3 text-sm font-bold transition-all ${
                    activeCategory === category.id
                      ? "border-zinc-950 bg-zinc-950 text-white shadow-lg dark:border-white dark:bg-white dark:text-zinc-950"
                      : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
                  }`}
                >
                  <span>{category.emoji}</span>
                  {category.label}
                </button>
              ))}
            </div>

            {/* Active category */}
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-8 grid gap-8 lg:grid-cols-[0.7fr_1.3fr]"
            >

              <div className="rounded-[2rem] bg-zinc-950 p-7 text-white dark:border dark:border-zinc-800">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                  {activeSkills.emoji}
                </div>

                <h3 className="mt-7 text-2xl font-black">
                  {activeSkills.label}
                </h3>

                <p className="mt-4 text-sm leading-7 text-zinc-400">
                  {activeSkills.description}
                </p>

                <div className="mt-8 flex items-center gap-2 text-xs uppercase tracking-wider text-zinc-500">
                  <FaLightbulb className="text-yellow-300" />
                  Always learning
                </div>

              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {activeSkills.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: index * 0.08,
                    }}
                    className="rounded-[1.5rem] border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-black">
                        {skill.name}
                      </h4>

                      <span className="text-xs font-bold text-zinc-400">
                        {skill.level}%
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-zinc-500">
                      {skill.description}
                    </p>

                    <div className="mt-5 h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width: `${skill.level}%`,
                        }}
                        transition={{
                          duration: 0.8,
                          delay: index * 0.1,
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

            </motion.div>
          </div>
        </section>

        {/* =====================================================
            CURRENTLY EXPLORING
        ====================================================== */}

        <section className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">

            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                  What's next
                </p>

                <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
                  Currently
                  <span className="text-violet-400">
                    {" "}exploring.
                  </span>
                </h2>

                <p className="mt-5 leading-7 text-zinc-500">
                  Technology changes quickly. Instead of trying
                  to know everything, I focus on continuously
                  improving the skills that help me create better
                  solutions.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {currentlyExploring.map((item, index) => (
                  <motion.div
                    key={item}
                    whileHover={{
                      x: 5,
                      scale: 1.02,
                    }}
                    className="flex items-center gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-xs font-black text-zinc-500 shadow-sm dark:bg-zinc-950">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="font-bold">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* =====================================================
            CTA
        ====================================================== */}

        <section className="relative overflow-hidden bg-zinc-950 px-6 py-24 text-white dark:bg-black lg:px-8">

          <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-4xl text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
              <FaCode />
            </div>

            <h2 className="mt-7 text-4xl font-black tracking-tight sm:text-6xl">
              Curious about
              <span className="text-violet-400">
                {" "}what I build?
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-zinc-400">
              Explore the projects where I turn the things I've
              learned into actual applications and experiments.
            </p>

            <Link
              to="/projects"
              className="group mt-8 inline-flex items-center gap-3 rounded-2xl bg-white px-7 py-4 font-bold text-zinc-950 transition hover:-translate-y-1 hover:bg-zinc-200"
            >
              Explore my projects
              <FaArrowRight className="transition group-hover:translate-x-1" />
            </Link>

          </div>
        </section>

      </main>
    </PageLayout>
  );
}

export default About;