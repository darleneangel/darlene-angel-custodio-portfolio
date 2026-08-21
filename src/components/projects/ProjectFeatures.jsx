import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

function ProjectFeatures({ project }) {
  // Extract features array directly from project or fall back safely
  const featuresList = project?.features || [];

  if (!featuresList.length) {
    return null;
  }

  return (
    <section className="px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            <span className="text-fuchsia-500">✦</span>
            Capabilities
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
            Key Features
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Core functionality and key mechanics included in {project.title || "this project"}.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuresList.map((feature, index) => {
            const isString = typeof feature === "string";
            const title = isString ? feature : feature.title;
            const description = isString ? null : feature.description;

            return (
              <motion.div
                key={title || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-zinc-700"
              >
                <div>
                  {/* Feature Index & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100 text-lg text-zinc-800 transition-colors duration-300 group-hover:bg-fuchsia-500 group-hover:text-white dark:bg-zinc-800 dark:text-zinc-200 dark:group-hover:bg-fuchsia-500 dark:group-hover:text-white">
                      <FaCheckCircle />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-300 dark:text-zinc-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Feature Title */}
                  <h3 className="mt-6 text-base font-black text-zinc-900 dark:text-zinc-100">
                    {title}
                  </h3>

                  {/* Optional Description if object format is passed */}
                  {description && (
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {description}
                    </p>
                  )}
                </div>

                {/* Accent Line */}
                <div className="mt-6 h-1 w-8 rounded-full bg-zinc-200 transition-all duration-300 group-hover:w-full group-hover:bg-fuchsia-500 dark:bg-zinc-800" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ProjectFeatures;