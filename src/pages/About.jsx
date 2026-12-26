// src/pages/About.jsx

import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaGraduationCap,
  FaUsers,
  FaCode,
  FaLightbulb,
  FaGlobe,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";

import PageLayout from "../components/layout/PageLayout";

import {
  skillCategories,
  currentlyExploring,
} from "../data/aboutData";

const leadershipTimeline = [
  {
    role: "Vice President for External Affairs",
    org: "Supreme Student Government (SSCRdC)",
    period: "2026 – Present",
  },
  {
    role: "Hackathon / Ideathon Participant",
    org: "Women in Tech – Cambridge University Press & Assessment, Makati City",
    period: "March 2026",
  },
  {
    role: "Secretary",
    org: "Supreme Student Government (SSCRdC)",
    period: "2025 – 2026",
  },
  {
    role: "Vice President for External Affairs",
    org: "Junior Philippine Computer Society (JPCS)",
    period: "2024 – 2025",
  },
  {
    role: "1st Year Representative",
    org: "Junior Philippine Computer Society (JPCS)",
    period: "2023 – 2024",
  },
];

function About() {
  const [activeCategory, setActiveCategory] = useState("web");

  const activeSkills = skillCategories.find(
    (category) => category.id === activeCategory
  );

  return (
    <PageLayout>
      <main className="overflow-hidden bg-[#FAF8F9] text-[#2D2530] dark:bg-[#0E0C0F] dark:text-[#F7F3F5]">
        {/* HERO — CLEAN & CENTERED (NO IMAGE) */}
        <section className="relative px-6 pb-20 pt-36 sm:pt-44 lg:px-8">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EBC9D7]/35 blur-3xl dark:bg-[#9F3F67]/15" />
            <div className="absolute inset-0 opacity-40 dark:opacity-15">
              <div className="h-full w-full bg-[radial-gradient(#d8bcc8_1px,transparent_1px)] [background-size:28px_28px] dark:bg-[radial-gradient(#3f3542_1px,transparent_1px)]" />
            </div>
          </div>

          <div className="relative mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#EBC9D7] bg-[#FDF0F5] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#9F3F67] dark:border-[#3F3542] dark:bg-[#1A151C] dark:text-[#E57BA3]">
                <span>✦</span>
                Behind the code
              </div>

              <h1 className="text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-[5.5rem]">
                More than{" "}
                <span className="font-serif font-normal italic tracking-normal text-[#9F3F67] dark:text-[#E57BA3]">
                  just code.
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#6B6268] sm:text-lg dark:text-zinc-400">
                I'm <strong className="font-semibold text-[#2D2530] dark:text-white">Darlene Angel L. Custodio</strong>,
                an Information Technology student and developer seeking an IT
                internship to apply technical knowledge, strengthen
                problem-solving skills, and contribute to innovative solutions.
              </p>
            </motion.div>
          </div>
        </section>

        {/* QUICK IDENTITY STRIP */}
        <section className="border-y border-[#EBC9D7]/50 bg-[#2D2530] text-white dark:border-[#2A242D] dark:bg-black">
          <div className="mx-auto grid max-w-7xl sm:grid-cols-3">
            <div className="border-b border-white/10 px-6 py-8 sm:border-b-0 sm:border-r">
              <p className="text-xs uppercase tracking-[0.2em] text-[#EBC9D7]/70">
                Honors
              </p>
              <p className="mt-2 text-xl font-black">Summa Cum Laude Candidate</p>
            </div>

            <div className="border-b border-white/10 px-6 py-8 sm:border-b-0 sm:border-r">
              <p className="text-xs uppercase tracking-[0.2em] text-[#EBC9D7]/70">
                Leadership
              </p>
              <p className="mt-2 text-xl font-black">SSG VP for External Affairs</p>
            </div>

            <div className="px-6 py-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[#EBC9D7]/70">
                Research
              </p>
              <p className="mt-2 text-xl font-black">22nd ISRC • Univ. of Latvia</p>
            </div>
          </div>
        </section>

        {/* EDUCATION + RESEARCH */}
        <section className="px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9F3F67] dark:text-[#E57BA3]">
                Background
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
                Education & Research.
              </h2>
            </div>

            <div className="grid items-stretch gap-5 lg:grid-cols-2">
              {/* Education */}
              <motion.div
                whileHover={{ y: -4 }}
                className="flex h-full flex-col justify-between rounded-[2rem] border border-[#EBC9D7] bg-white p-7 shadow-sm dark:border-[#2A242D] dark:bg-[#171419]"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDF0F5] text-[#9F3F67] dark:bg-[#231B24] dark:text-[#E57BA3]">
                      <FaGraduationCap className="text-xl" />
                    </div>
                    <span className="font-serif text-4xl italic text-[#EBC9D7] dark:text-[#2A242D]">
                      01
                    </span>
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#9F3F67] dark:text-[#E57BA3]">
                    2023 – Present
                  </p>
                  <h3 className="mt-2 text-xl font-black">
                    San Sebastian College – Recoletos de Cavite
                  </h3>
                  <p className="mt-1 text-sm text-[#6B6268] dark:text-zinc-400">
                    BS in Information Technology • Dean's Lister (A.Y. 2023–2026) • Candidate for Summa Cum Laude
                  </p>
                </div>

                <div className="mt-6 border-t border-[#EBC9D7]/60 pt-5 dark:border-[#2A242D]">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6B6268] dark:text-zinc-400">
                    2021 – 2023
                  </p>
                  <p className="mt-1 text-sm font-bold">
                    Cavite National High School – Senior High School (STEM)
                  </p>
                  <p className="mt-1 text-xs text-[#6B6268] dark:text-zinc-400">
                    With Highest Honor (2021–2022) • With High Honor (2022–2023)
                  </p>
                </div>
              </motion.div>

              {/* Research Experience */}
              <motion.div
                whileHover={{ y: -4 }}
                className="flex h-full flex-col justify-between rounded-[2rem] border border-[#EBC9D7] bg-white p-7 shadow-sm dark:border-[#2A242D] dark:bg-[#171419]"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDF0F5] text-[#C85C88] dark:bg-[#231B24] dark:text-[#E57BA3]">
                      <FaGlobe className="text-xl" />
                    </div>
                    <span className="font-serif text-4xl italic text-[#EBC9D7] dark:text-[#2A242D]">
                      02
                    </span>
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#9F3F67] dark:text-[#E57BA3]">
                    International Research
                  </p>
                  <h3 className="mt-2 text-xl font-black">
                    22nd International Students' Research Conference
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#6B6268] dark:text-zinc-400">
                    Co-author of{" "}
                    <em className="font-medium text-[#2D2530] dark:text-zinc-200">
                      "Assessment on Information and Communication Technology (ICT) Productivity Tool Literacy of TVL Track Students"
                    </em>
                    . Presented online at the University of Latvia (Riga, Latvia).
                  </p>
                </div>

                <div className="mt-6 border-t border-[#EBC9D7]/60 pt-5 text-xs font-semibold text-[#9F3F67] dark:border-[#2A242D] dark:text-[#E57BA3]">
                  Hosted by University of Latvia • Riga, Latvia
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CO-CURRICULAR & LEADERSHIP */}
        <section className="px-6 pb-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF0F5] text-[#9F3F67] dark:bg-[#231B24] dark:text-[#E57BA3]">
                <FaUsers />
              </div>
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                Leadership & Activities.
              </h2>
            </div>

            <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {leadershipTimeline.map((item, index) => (
                <div
                  key={index}
                  className="flex h-full min-h-[150px] flex-col justify-between rounded-[1.5rem] border border-[#EBC9D7] bg-white p-5 shadow-sm dark:border-[#2A242D] dark:bg-[#171419]"
                >
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#9F3F67] dark:text-[#E57BA3]">
                      {item.period}
                    </p>
                    <h3 className="mt-2 text-base font-black leading-snug">
                      {item.role}
                    </h3>
                  </div>
                  <p className="mt-4 text-xs text-[#6B6268] dark:text-zinc-400">
                    {item.org}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="border-y border-[#EBC9D7]/60 bg-[#FDF0F5]/50 px-6 py-20 dark:border-[#2A242D] dark:bg-[#141116] lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9F3F67] dark:text-[#E57BA3]">
                My toolkit
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">
                Different tools.{" "}
                <span className="font-serif font-normal italic text-[#9F3F67] dark:text-[#E57BA3]">
                  Same goal.
                </span>
              </h2>
            </div>

            {/* Category tabs */}
            <div className="mt-10 flex flex-wrap gap-3">
              {skillCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-bold transition-all ${
                    activeCategory === category.id
                      ? "border-[#2D2530] bg-[#2D2530] text-white shadow-lg dark:border-[#E57BA3] dark:bg-[#E57BA3] dark:text-[#0E0C0F]"
                      : "border-[#EBC9D7] bg-white text-[#6B6268] hover:border-[#9F3F67] dark:border-[#3F3542] dark:bg-[#171419] dark:text-zinc-400"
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
              className="mt-8 grid items-stretch gap-6 lg:grid-cols-[0.7fr_1.3fr]"
            >
              <div className="flex h-full flex-col justify-between rounded-[2rem] bg-[#2D2530] p-7 text-white dark:border dark:border-[#2A242D] dark:bg-[#171419]">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-xl">
                    {activeSkills.emoji}
                  </div>
                  <h3 className="mt-6 text-2xl font-black">
                    {activeSkills.label}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#EBC9D7]/80">
                    {activeSkills.description}
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-2 text-xs uppercase tracking-wider text-[#EBC9D7]">
                  <FaLightbulb />
                  Always learning
                </div>
              </div>

              <div className="grid items-stretch gap-4 sm:grid-cols-2">
                {activeSkills.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className="flex h-full flex-col justify-between rounded-[1.5rem] border border-[#EBC9D7] bg-white p-5 dark:border-[#2A242D] dark:bg-[#171419]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <h4 className="font-black text-[#2D2530] dark:text-white">
                          {skill.name}
                        </h4>
                        <span className="text-xs font-bold text-[#9F3F67] dark:text-[#E57BA3]">
                          {skill.level}%
                        </span>
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs text-[#6B6268] dark:text-zinc-400">
                        {skill.description}
                      </p>
                    </div>
                    <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#FDF0F5] dark:bg-[#2A242D]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#9F3F67] via-[#C85C88] to-[#EBC9D7]"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* CURRENTLY EXPLORING */}
        <section className="px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9F3F67] dark:text-[#E57BA3]">
                  What's next
                </p>
                <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">
                  Currently{" "}
                  <span className="font-serif font-normal italic text-[#9F3F67] dark:text-[#E57BA3]">
                    exploring.
                  </span>
                </h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {currentlyExploring.map((item, index) => (
                  <motion.div
                    key={item}
                    whileHover={{ x: 5, scale: 1.02 }}
                    className="flex items-center gap-4 rounded-2xl border border-[#EBC9D7] bg-white p-5 shadow-sm dark:border-[#2A242D] dark:bg-[#171419]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FDF0F5] text-xs font-black text-[#9F3F67] dark:bg-[#231B24] dark:text-[#E57BA3]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-bold">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden bg-[#2D2530] px-6 py-20 text-white dark:bg-black lg:px-8">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C85C88]/20 blur-3xl" />

          <div className="relative mx-auto max-w-4xl text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#EBC9D7]">
              <FaCode />
            </div>

            <h2 className="mt-6 text-3xl font-black tracking-tight sm:text-5xl">
              Curious about{" "}
              <span className="font-serif font-normal italic text-[#EBC9D7]">
                what I build?
              </span>
            </h2>

            <Link
              to="/projects"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#2D2530] transition hover:-translate-y-1 hover:bg-[#FDF0F5]"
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