import { motion } from "framer-motion";
import { useState } from "react";

import { technologies } from "../../data/homeData";

function TechCloud() {
  const [active, setActive] = useState(null);

  return (
    <div className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
            My toolbox
          </p>

          <h2 className="mt-2 text-2xl font-black">
            Technologies I work with.
          </h2>
        </div>

        <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-500 dark:bg-zinc-800">
          Hover to explore
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        {technologies.map((tech) => (
          <motion.button
            key={tech.name}
            onMouseEnter={() => setActive(tech.name)}
            onMouseLeave={() => setActive(null)}
            whileHover={{
              scale: 1.08,
              rotate: Math.random() > 0.5 ? 2 : -2,
            }}
            whileTap={{ scale: 0.95 }}
            className={`group flex items-center gap-3 rounded-2xl border px-4 py-3 transition-all ${
              active === tech.name
                ? "border-zinc-950 bg-zinc-950 text-white shadow-lg dark:border-white dark:bg-white dark:text-zinc-950"
                : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-600"
            }`}
          >
            <span className="text-lg">
              {tech.icon}
            </span>

            <span className="text-sm font-bold">
              {tech.name}
            </span>

            <span className="hidden text-[10px] uppercase tracking-wider opacity-50 sm:block">
              {tech.category}
            </span>
          </motion.button>
        ))}
      </div>

      <div className="mt-8 rounded-2xl bg-gradient-to-r from-violet-50 via-fuchsia-50 to-pink-50 p-5 dark:from-violet-950/20 dark:via-fuchsia-950/20 dark:to-pink-950/20">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {active
            ? `Currently exploring projects involving ${active}.`
            : "Hover over a technology to explore how it connects to my projects."}
        </p>
      </div>
    </div>
  );
}

export default TechCloud;