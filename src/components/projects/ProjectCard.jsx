import { motion } from "framer-motion";
import {
  FaArrowUpRightFromSquare,
  FaPlay,
} from "react-icons/fa6";

function ProjectCard({
  project,
  index,
  onClick,
}) {
  return (
    <motion.article
      layout
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: index * 0.06,
      }}
      whileHover={{
        y: -6,
      }}
      onClick={onClick}
      className={`
        group
        relative
        cursor-pointer
        overflow-hidden
        rounded-3xl
        border
        border-zinc-200
        bg-white
        dark:border-zinc-800
        dark:bg-zinc-900
        ${
          index === 0
            ? "sm:col-span-2 lg:col-span-2"
            : ""
        }
      `}
    >

      {/* =====================================================
          MEDIA
      ===================================================== */}

      <div
        className={`
          relative
          overflow-hidden
          bg-zinc-100
          dark:bg-zinc-800
          ${
            index === 0
              ? "aspect-[16/9]"
              : "aspect-[4/3]"
          }
        `}
      >

        {/* Cover image */}

        <img
          src={project.cover}
          alt={project.title}
          className="
            absolute
            inset-0
            h-full
            w-full
            object-cover
            transition
            duration-700
            group-hover:scale-105
          "
        />

        {/* Video preview */}

        {project.previewVideo && (
          <video
            src={project.previewVideo}
            muted
            loop
            playsInline
            preload="metadata"
            className="
              absolute
              inset-0
              h-full
              w-full
              object-cover
              opacity-0
              transition
              duration-500
              group-hover:opacity-100
            "
            onMouseEnter={(event) => {
              event.currentTarget.play().catch(() => {});
            }}
            onMouseLeave={(event) => {
              event.currentTarget.pause();
              event.currentTarget.currentTime = 0;
            }}
          />
        )}

        {/* Dark gradient */}

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black/80
            via-black/10
            to-transparent
          "
        />

        {/* Video indicator */}

        {project.previewVideo && (
          <div
            className="
              absolute
              right-4
              top-4
              flex
              items-center
              gap-2
              rounded-full
              border
              border-white/20
              bg-black/30
              px-3
              py-1.5
              text-[8px]
              font-black
              uppercase
              tracking-widest
              text-white
              backdrop-blur-md
            "
          >
            <FaPlay className="text-[7px]" />
            Preview
          </div>
        )}

        {/* Category */}

        <span
          className="
            absolute
            left-4
            top-4
            rounded-full
            border
            border-white/20
            bg-black/30
            px-3
            py-1.5
            text-[8px]
            font-black
            uppercase
            tracking-widest
            text-white
            backdrop-blur-md
          "
        >
          {project.category}
        </span>

        {/* Open button */}

        <div
          className="
            absolute
            bottom-4
            right-4
            flex
            h-10
            w-10
            translate-y-3
            items-center
            justify-center
            rounded-full
            bg-white
            text-zinc-950
            opacity-0
            shadow-xl
            transition
            duration-300
            group-hover:translate-y-0
            group-hover:opacity-100
          "
        >
          <FaArrowUpRightFromSquare className="text-[10px]" />
        </div>

        {/* Bottom project title */}

        <div className="absolute bottom-0 left-0 right-0 p-5">

          <p className="mb-2 text-[8px] font-black uppercase tracking-[0.25em] text-white/60">
            {project.year}
          </p>

          <h2 className="max-w-xl text-xl font-black tracking-tight text-white sm:text-2xl">
            {project.title}
          </h2>

          <p className="mt-1 max-w-lg text-[10px] leading-5 text-white/60">
            {project.tagline}
          </p>

        </div>

      </div>

      {/* =====================================================
          BOTTOM CONTENT
      ===================================================== */}

      <div className="flex items-center justify-between gap-4 px-4 py-3.5">

        <div className="flex flex-wrap gap-1.5">

          {project.technologies
            ?.slice(0, 4)
            .map((tech) => (
              <span
                key={tech}
                className="
                  rounded-md
                  bg-zinc-100
                  px-2
                  py-1
                  text-[8px]
                  font-bold
                  text-zinc-500
                  dark:bg-zinc-800
                  dark:text-zinc-400
                "
              >
                {tech}
              </span>
            ))}

        </div>

        <span className="shrink-0 text-[8px] font-black uppercase tracking-widest text-zinc-400">
          View
        </span>

      </div>

    </motion.article>
  );
}

export default ProjectCard;