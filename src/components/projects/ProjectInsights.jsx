// src/components/projects/ProjectInsights.jsx

import { motion } from "framer-motion";
import { FaCode, FaDatabase, FaLightbulb, FaUsers } from "react-icons/fa";

const insights = [
  {
    number: "01",
    icon: FaCode,
    title: "Build",
    description:
      "Turning ideas into responsive, functional web and interactive applications.",
  },
  {
    number: "02",
    icon: FaDatabase,
    title: "Structure",
    description:
      "Designing clean databases, APIs, and workflows to keep systems reliable.",
  },
  {
    number: "03",
    icon: FaLightbulb,
    title: "Solve",
    description:
      "Crafting practical solutions around real user needs and system requirements.",
  },
  {
    number: "04",
    icon: FaUsers,
    title: "Understand",
    description:
      "Considering users, processes, and stakeholders—not just the technology.",
  },
];

function ProjectInsights() {
  return (
    <section className="px-5 py-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9F3F67] dark:text-[#E57BA3]">
              How I approach projects
            </span>

            <h2 className="mt-3 text-4xl font-black leading-[0.95] tracking-[-0.04em] text-[#2D2530] dark:text-[#F7F3F5] sm:text-5xl">
              More than{" "}
              <span className="block font-serif font-normal italic tracking-normal text-[#9F3F67] dark:text-[#E57BA3]">
                just code.
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl self-end text-sm leading-7 text-[#6B6268] dark:text-zinc-400"
          >
            Every project is an opportunity to understand a problem, identify
            the right solution, and build something useful. My work sits between
            development, structured thinking, and user experience.
          </motion.p>
        </div>

        {/* CARDS */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {insights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -5 }}
                className="group relative overflow-hidden rounded-2xl border border-[#EBC9D7]/80 bg-white p-5 transition-all hover:border-[#9F3F67]/50 hover:shadow-lg hover:shadow-[#2D2530]/5 dark:border-[#2A242D] dark:bg-[#171419] dark:hover:border-[#E57BA3]/40 dark:hover:shadow-black/30"
              >
                {/* Number & Icon */}
                <div className="flex items-center justify-between">
                  <span className="font-serif text-lg italic text-[#EBC9D7] dark:text-[#3F3542]">
                    {item.number}
                  </span>

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FDF0F5] text-[#9F3F67] transition-colors duration-300 group-hover:bg-[#9F3F67] group-hover:text-white dark:bg-[#231B24] dark:text-[#E57BA3] dark:group-hover:bg-[#E57BA3] dark:group-hover:text-[#0E0C0F]">
                    <Icon className="text-xs" />
                  </div>
                </div>

                <h3 className="mt-6 text-lg font-black text-[#2D2530] dark:text-[#F7F3F5]">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-[#6B6268] dark:text-zinc-400">
                  {item.description}
                </p>

                {/* Bottom line */}
                <div className="mt-6 h-px w-full overflow-hidden bg-[#FDF0F5] dark:bg-[#2A242D]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "40%" }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.12 + 0.25,
                      duration: 0.7,
                    }}
                    className="h-full bg-gradient-to-r from-[#9F3F67] via-[#C85C88] to-transparent dark:from-[#E57BA3] dark:via-[#C85C88]"
                  />
                </div>

                {/* Hover glow */}
                <div className="pointer-events-none absolute -bottom-16 -right-16 h-28 w-28 rounded-full bg-[#EBC9D7]/30 blur-2xl transition-opacity group-hover:opacity-100 dark:bg-[#9F3F67]/15" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ProjectInsights;