import { motion } from "framer-motion";
import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { Link } from "react-router-dom";

import { featuredProjects } from "../../data/homeData";

function FeaturedProjects() {
  return (
    <section>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
            Selected work
          </p>

          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Things I've built.
          </h2>
        </div>

        <Link
          to="/projects"
          className="text-sm font-bold text-zinc-600 transition hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
        >
          View all projects →
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {featuredProjects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
            }}
            whileHover={{ y: -8 }}
            className="group overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-2xl hover:shadow-zinc-900/10 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:shadow-black/30"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100 dark:bg-zinc-800">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />

              <div className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-zinc-900 backdrop-blur">
                {project.category}
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-black tracking-tight">
                {project.title}
              </h3>

              <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-500">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2">
                <a
                  href={project.github}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 transition hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:hover:bg-white dark:hover:text-zinc-950"
                  aria-label={`${project.title} GitHub`}
                >
                  <FaGithub />
                </a>

                <a
                  href={project.demo}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 transition hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:hover:bg-white dark:hover:text-zinc-950"
                  aria-label={`${project.title} demo`}
                >
                  <FaArrowUpRightFromSquare className="text-xs" />
                </a>

                <Link
                  to="/projects"
                  className="ml-auto text-sm font-bold text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                >
                  Details →
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProjects;