// src/components/home/FeaturedProjects.jsx

import { motion } from "framer-motion";
import { FaGithub, FaArrowUpRightFromSquare, FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { projectsData } from "../../data/projectsData";

function FeaturedProjects() {
  const displayProjects = projectsData.slice(0, 3);

  return (
    <section className="w-full">
      {/* Header Section */}
      <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9F3F67] dark:text-[#E57BA3]">
            Selected Work
          </p>

          <h2 className="mt-0.5 text-2xl font-black tracking-tight text-[#2D2530] sm:text-3xl dark:text-white">
            Things I've built.
          </h2>
        </div>

        <Link
          to="/projects"
          className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#6B6268] transition-colors hover:text-[#9F3F67] dark:text-zinc-400 dark:hover:text-[#E57BA3]"
        >
          View all projects
          <FaArrowRight className="text-[10px] transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {/* Projects Grid — More Compact */}
      <div className="grid items-stretch gap-4 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        {displayProjects.map((project, index) => {
          const githubLink = project.github;
          const liveLink = project.live;
          const techList = project.tech || project.technologies || project.tags || [];
          const coverImage = project.cover || project.image;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EBC9D7]/80 bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-[#2D2530]/10 dark:border-[#2A242D] dark:bg-[#171419] dark:hover:border-[#3F3542]"
            >
              {/* Cover Image Frame */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#FDF0F5] dark:bg-[#231B24]">
                {coverImage ? (
                  <img
                    src={coverImage}
                    alt={`${project.title} Cover`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-3 text-center text-xs font-bold text-[#9F3F67] dark:text-[#E57BA3]">
                    {project.shortTitle || project.title}
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#2D2530]/75 via-[#2D2530]/15 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

                {/* Category Badge */}
                <div className="absolute left-3 top-3 z-10 rounded-full border border-white/20 bg-[#2D2530]/75 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                  {project.category}
                </div>

                {/* Hover Quick View */}
                <div className="absolute inset-0 z-10 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">
                  <Link
                    to={`/projects#${project.id}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#2D2530] shadow-md transition hover:scale-105"
                  >
                    Case Study
                    <FaArrowRight className="text-[9px]" />
                  </Link>
                </div>
              </div>

              {/* Card Body — Compact */}
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="line-clamp-2 text-sm font-black leading-snug tracking-tight text-[#2D2530] dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-[#6B6268] dark:text-zinc-400">
                    {project.tagline || project.description || project.overview?.about}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="mt-3.5 border-t border-[#EBC9D7]/60 pt-3 dark:border-[#2A242D]">
                  <div className="mb-3 flex flex-wrap gap-1">
                    {techList.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-[#FDF0F5] px-2 py-0.5 text-[10px] font-semibold text-[#9F3F67] dark:bg-[#231B24] dark:text-[#E57BA3]"
                      >
                        {tech}
                      </span>
                    ))}
                    {techList.length > 3 && (
                      <span className="rounded-full bg-[#FDF0F5] px-2 py-0.5 text-[10px] font-semibold text-[#6B6268] dark:bg-[#231B24] dark:text-zinc-400">
                        +{techList.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      {githubLink && githubLink !== "#" && (
                        <a
                          href={githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#EBC9D7] text-xs text-[#2D2530] transition hover:bg-[#2D2530] hover:text-white dark:border-[#3F3542] dark:text-zinc-300 dark:hover:bg-white dark:hover:text-[#2D2530]"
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
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#EBC9D7] text-xs text-[#2D2530] transition hover:bg-[#2D2530] hover:text-white dark:border-[#3F3542] dark:text-zinc-300 dark:hover:bg-white dark:hover:text-[#2D2530]"
                          aria-label={`${project.title} Live Demo`}
                          title="Visit Live Application"
                        >
                          <FaArrowUpRightFromSquare className="text-[10px]" />
                        </a>
                      )}
                    </div>

                    <Link
                      to={`/projects#${project.id}`}
                      className="text-[11px] font-bold text-[#9F3F67] transition hover:text-[#C85C88] dark:text-[#E57BA3] dark:hover:text-white"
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