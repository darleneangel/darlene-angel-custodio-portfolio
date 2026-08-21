import { motion } from "framer-motion";

import {
  FaCode,
  FaDatabase,
  FaLightbulb,
  FaUsers,
} from "react-icons/fa";

const insights = [
  {
    number: "01",
    icon: FaCode,
    title: "Build",
    description:
      "Turning ideas into functional web, mobile, and interactive applications.",
    accent: "violet",
  },
  {
    number: "02",
    icon: FaDatabase,
    title: "Analyze",
    description:
      "Working with structured data, databases, and workflows to understand problems.",
    accent: "cyan",
  },
  {
    number: "03",
    icon: FaLightbulb,
    title: "Solve",
    description:
      "Designing practical solutions around real user needs and system requirements.",
    accent: "fuchsia",
  },
  {
    number: "04",
    icon: FaUsers,
    title: "Understand",
    description:
      "Considering users, processes, and stakeholders—not just the technology.",
    accent: "emerald",
  },
];

const accentStyles = {
  violet: {
    icon: "bg-violet-500/10 text-violet-500",
    line: "from-violet-500",
  },
  cyan: {
    icon: "bg-cyan-500/10 text-cyan-500",
    line: "from-cyan-500",
  },
  fuchsia: {
    icon: "bg-fuchsia-500/10 text-fuchsia-500",
    line: "from-fuchsia-500",
  },
  emerald: {
    icon: "bg-emerald-500/10 text-emerald-500",
    line: "from-emerald-500",
  },
};

function ProjectInsights() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:px-12">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">

          <motion.div
            initial={{
              opacity: 0,
              x: -30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
          >
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-violet-500">
              How I approach projects
            </span>

            <h2 className="mt-4 text-4xl font-black leading-[0.9] tracking-[-0.05em] sm:text-5xl">
              More than
              <span className="block text-zinc-300 dark:text-zinc-800">
                just code.
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            className="max-w-xl self-end text-sm leading-7 text-zinc-500"
          >
            Every project is an opportunity to understand a problem,
            identify the right solution, and build something useful.
            My work sits between development, analysis, and user
            experience.
          </motion.p>

        </div>

        {/* CARDS */}

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

          {insights.map((item, index) => {

            const Icon = item.icon;
            const style = accentStyles[item.accent];

            return (
              <motion.div
                key={item.number}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -6,
                }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  p-6
                  transition-shadow
                  hover:shadow-xl
                  hover:shadow-slate-200/50
                  dark:border-zinc-800
                  dark:bg-zinc-900
                  dark:hover:shadow-black/20
                "
              >

                {/* Number */}

                <div className="flex items-center justify-between">

                  <span className="text-[10px] font-black text-zinc-300 dark:text-zinc-700">
                    {item.number}
                  </span>

                  <div
                    className={`
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-xl
                      ${style.icon}
                    `}
                  >
                    <Icon className="text-xs" />
                  </div>

                </div>

                <h3 className="mt-8 text-xl font-black">
                  {item.title}
                </h3>

                <p className="mt-3 text-xs leading-6 text-zinc-500">
                  {item.description}
                </p>

                {/* Bottom line */}

                <div className="mt-7 h-px w-full overflow-hidden bg-slate-100 dark:bg-zinc-800">

                  <motion.div
                    initial={{
                      width: 0,
                    }}
                    whileInView={{
                      width: "35%",
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: index * 0.15 + 0.3,
                      duration: 0.7,
                    }}
                    className={`h-full bg-gradient-to-r ${style.line} to-transparent`}
                  />

                </div>

                {/* Hover glow */}

                <div className="pointer-events-none absolute -bottom-20 -right-20 h-32 w-32 rounded-full bg-violet-500/5 blur-3xl transition-opacity group-hover:opacity-100" />

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default ProjectInsights;