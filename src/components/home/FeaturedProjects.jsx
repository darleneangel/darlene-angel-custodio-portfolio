// src/components/home/FeaturedProjects.jsx

import { motion } from "framer-motion";
import { FaGithub, FaArrowUpRightFromSquare, FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";

// Import your central project data source
import { projectsData } from "../../data/projectsData";

function FeaturedProjects() {
  // Select up to 3 projects directly from projectData.js
  const displayProjects = projectsData.slice(0, 3);

  return (
    <section className="w-full">
      {/* Header Section */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
            Selected Work
          </p>

          <h2 className="mt-1 text-3xl font-black tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Things I've built.
          </h2>
        </div>

        <Link
          to="/projects"
          className="group inline-flex items-center gap-2 text-sm font-bold text-zinc-600 transition-colors hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-400"
        >
          View all projects
          <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        {displayProjects.map((project, index) => {
          const githubLink = project.github;
          const liveLink = project.live;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{ y: -6 }}
              className="group flex flex-col overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white shadow-sm transition-all duration-300 hover:shadow-2xl hover:shadow-zinc-900/10 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700/80 dark:hover:shadow-black/40"
            >
              {/* Cover Image Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                <img
                  src={project.cover}
                  alt={`${project.title} Cover`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

                {/* Category Badge */}
                <div className="absolute left-4 top-4 z-10 rounded-full border border-white/20 bg-zinc-950/70 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md dark:border-zinc-700/50 dark:bg-zinc-900/80">
                  {project.category}
                </div>

                {/* Hover Quick View Link */}
                <div className="absolute inset-0 z-10 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">
                  <Link
                    to={`/projects#${project.id}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-white/95 px-4 py-2 text-xs font-bold text-zinc-950 shadow-lg backdrop-blur transition hover:scale-105"
                  >
                    View Case Study
                    <FaArrowRight className="text-[10px]" />
                  </Link>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-xl font-black tracking-tight text-zinc-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.tagline || project.overview?.about}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="mt-6 border-t border-zinc-100 pt-5 dark:border-zinc-800/80">
                  {/* Technology Chips */}
                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="rounded-full bg-zinc-100 px-2 py-1 text-xs font-semibold text-zinc-400 dark:bg-zinc-800 dark:text-zinc-500">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Actions & Links */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {githubLink && githubLink !== "#" && (
                        <a
                          href={githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 transition hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:hover:bg-white dark:hover:text-zinc-950"
                          aria-label={`${project.title} GitHub Repository`}
                          title="View Source Code"
                        >
                          <FaGithub />
                        </a>
                      )}

                      {liveLink && liveLink !== "#" && (
                        <a
                          href={liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 transition hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:hover:bg-white dark:hover:text-zinc-950"
                          aria-label={`${project.title} Live Demo`}
                          title="Visit Live Application"
                        >
                          <FaArrowUpRightFromSquare className="text-xs" />
                        </a>
                      )}
                    </div>

                    <Link
                      to={`/projects#${project.id}`}
                      className="text-xs font-bold text-violet-600 transition hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300"
                    >
                      Details →
                    </Link>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export default FeaturedProjects;