// src/components/projects/ProjectFeatures.jsx

import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

function ProjectFeatures({ project }) {
  // Extract features array directly from project or fall back safely
  const featuresList = project?.features || [];

  if (!featuresList.length) {
    return null;
  }

  return (
    <section className="px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-8 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EBC9D7] bg-[#FDF0F5] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9F3F67] dark:border-[#3F3542] dark:bg-[#1A151C] dark:text-[#E57BA3]">
            <span>✦</span>
            Capabilities
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-[#2D2530] dark:text-[#F7F3F5] sm:text-3xl">
            Key Features
          </h2>
          <p className="mt-2 text-sm text-[#6B6268] dark:text-zinc-400">
            Core functionality and key mechanics included in{" "}
            {project.title || "this project"}.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuresList.map((feature, index) => {
            const isString = typeof feature === "string";
            const title = isString ? feature : feature.title;
            const description = isString ? null : feature.description;

            return (
              <motion.div
                key={title || index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#EBC9D7]/80 bg-white p-5 shadow-sm transition-all duration-300 hover:border-[#9F3F67]/50 hover:shadow-md hover:shadow-[#2D2530]/5 dark:border-[#2A242D] dark:bg-[#171419]/80 dark:hover:border-[#E57BA3]/40"
              >
                <div>
                  {/* Feature Index & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF0F5] text-base text-[#9F3F67] transition-colors duration-300 group-hover:bg-[#9F3F67] group-hover:text-white dark:bg-[#231B24] dark:text-[#E57BA3] dark:group-hover:bg-[#E57BA3] dark:group-hover:text-[#0E0C0F]">
                      <FaCheckCircle />
                    </div>
                    <span className="font-serif text-lg italic text-[#EBC9D7] dark:text-[#3F3542]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Feature Title */}
                  <h3 className="mt-4 text-sm font-black text-[#2D2530] dark:text-[#F7F3F5]">
                    {title}
                  </h3>

                  {/* Optional Description if object format is passed */}
                  {description && (
                    <p className="mt-1.5 text-xs leading-relaxed text-[#6B6268] dark:text-zinc-400">
                      {description}
                    </p>
                  )}
                </div>

                {/* Accent Line */}
                <div className="mt-4 h-1 w-8 rounded-full bg-[#EBC9D7] transition-all duration-300 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-[#9F3F67] group-hover:to-[#C85C88] dark:bg-[#2A242D] dark:group-hover:from-[#E57BA3] dark:group-hover:to-[#C85C88]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ProjectFeatures;