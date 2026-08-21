// src/components/projects/ProjectModal.jsx

import { AnimatePresence, motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Keyboard,
  A11y,
} from "swiper/modules";

import {
  FaArrowUpRightFromSquare,
  FaGithub,
  FaPlay,
  FaXmark,
  FaCode,
  FaDatabase,
  FaLayerGroup,
  FaUsers,
  FaCircleCheck,
} from "react-icons/fa6";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function ProjectModal({
  project,
  onClose,
}) {
  return (
    <AnimatePresence>
      {project && (
        <>
          {/* =====================================================
              BACKDROP
          ===================================================== */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="
              fixed
              inset-0
              z-[100]
              bg-black/70
              backdrop-blur-md
            "
          />

          {/* =====================================================
              MODAL
          ===================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.96,
              y: 20,
            }}
            transition={{
              duration: 0.3,
              ease: "easeOut",
            }}
            className="
              fixed
              inset-3
              z-[101]
              flex
              overflow-hidden
              rounded-[2rem]
              border
              border-zinc-200
              bg-white
              shadow-2xl
              dark:border-zinc-800
              dark:bg-zinc-950
              sm:inset-6
              lg:inset-10
            "
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            {/* =================================================
                CLOSE BUTTON
            ================================================= */}

            <button
              type="button"
              onClick={onClose}
              className="
                absolute
                right-4
                top-4
                z-30
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                border
                border-white/20
                bg-black/40
                text-white
                backdrop-blur-md
                transition
                hover:scale-105
                hover:bg-black/70
              "
              aria-label="Close project details"
            >
              <FaXmark />
            </button>

            {/* =================================================
                SCROLL CONTAINER
            ================================================= */}

            <div className="w-full overflow-y-auto">

              {/* =================================================
                  MEDIA
              ================================================= */}

              <section className="relative bg-zinc-100 dark:bg-zinc-900">

                <Swiper
                  modules={[
                    Navigation,
                    Pagination,
                    Keyboard,
                    A11y,
                  ]}
                  navigation
                  pagination={{
                    clickable: true,
                  }}
                  keyboard={{
                    enabled: true,
                  }}
                  spaceBetween={0}
                  slidesPerView={1}
                  className="
                    project-modal-swiper
                    aspect-video
                    w-full
                  "
                >

                  {/* IMAGES */}

                  {project.images?.map(
                    (image, index) => (
                      <SwiperSlide
                        key={`${image}-${index}`}
                        className="relative"
                      >
                        <img
                          src={image}
                          alt={`${project.title} preview ${index + 1}`}
                          className="
                            h-full
                            w-full
                            object-contain
                            bg-zinc-100
                            dark:bg-zinc-900
                          "
                        />

                        <div
                          className="
                            absolute
                            bottom-4
                            left-4
                            rounded-full
                            bg-black/40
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
                          Preview {index + 1}
                        </div>
                      </SwiperSlide>
                    )
                  )}

                  {/* VIDEO */}

                  {project.previewVideo && (
                    <SwiperSlide>
                      <div className="relative h-full w-full">

                        <video
                          src={project.previewVideo}
                          controls
                          playsInline
                          className="
                            h-full
                            w-full
                            object-contain
                            bg-black
                          "
                        />

                        <div
                          className="
                            pointer-events-none
                            absolute
                            left-4
                            top-4
                            flex
                            items-center
                            gap-2
                            rounded-full
                            bg-black/50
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
                          <FaPlay />
                          Video Demo
                        </div>

                      </div>
                    </SwiperSlide>
                  )}

                </Swiper>

              </section>

              {/* =================================================
                  CONTENT
              ================================================= */}

              <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-10 lg:py-12">

                {/* HEADER */}

                <div className="grid gap-8 lg:grid-cols-[1fr_auto]">

                  <div>

                    <div className="mb-4 flex flex-wrap items-center gap-2">

                      <span
                        className="
                          rounded-full
                          bg-violet-500/10
                          px-3
                          py-1.5
                          text-[8px]
                          font-black
                          uppercase
                          tracking-widest
                          text-violet-500
                        "
                      >
                        {project.category}
                      </span>

                      <span className="text-[8px] font-bold uppercase tracking-widest text-zinc-400">
                        {project.year}
                      </span>

                    </div>

                    <h1
                      className="
                        max-w-4xl
                        text-3xl
                        font-black
                        leading-tight
                        tracking-tight
                        sm:text-4xl
                        lg:text-5xl
                      "
                    >
                      {project.title}
                    </h1>

                    <p
                      className="
                        mt-4
                        max-w-2xl
                        text-sm
                        leading-7
                        text-zinc-500
                        dark:text-zinc-400
                      "
                    >
                      {project.tagline}
                    </p>

                  </div>

                  {/* PROJECT NUMBER */}

                  <div className="hidden text-right lg:block">

                    <p className="text-[8px] font-black uppercase tracking-[0.3em] text-zinc-400">
                      Project
                    </p>

                    <p className="mt-1 text-5xl font-black text-zinc-200 dark:text-zinc-800">
                      01
                    </p>

                  </div>

                </div>

                {/* =================================================
                    ACTION BUTTONS
                ================================================= */}

                <div className="mt-7 flex flex-wrap gap-2">

                  {project.live &&
                    project.live !== "#" && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="
                          inline-flex
                          items-center
                          gap-2
                          rounded-full
                          bg-zinc-950
                          px-4
                          py-3
                          text-[9px]
                          font-black
                          uppercase
                          tracking-widest
                          text-white
                          transition
                          hover:-translate-y-0.5
                          dark:bg-white
                          dark:text-zinc-950
                        "
                      >
                        <FaArrowUpRightFromSquare />
                        Live Preview
                      </a>
                    )}

                  {project.github &&
                    project.github !== "#" && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="
                          inline-flex
                          items-center
                          gap-2
                          rounded-full
                          border
                          border-zinc-200
                          px-4
                          py-3
                          text-[9px]
                          font-black
                          uppercase
                          tracking-widest
                          text-zinc-600
                          transition
                          hover:-translate-y-0.5
                          hover:border-zinc-400
                          dark:border-zinc-800
                          dark:text-zinc-300
                        "
                      >
                        <FaGithub />
                        GitHub
                      </a>
                    )}

                  {project.videoDemo &&
                    project.videoDemo !== "#" && (
                      <a
                        href={project.videoDemo}
                        target="_blank"
                        rel="noreferrer"
                        className="
                          inline-flex
                          items-center
                          gap-2
                          rounded-full
                          border
                          border-violet-200
                          bg-violet-50
                          px-4
                          py-3
                          text-[9px]
                          font-black
                          uppercase
                          tracking-widest
                          text-violet-600
                          transition
                          hover:-translate-y-0.5
                          dark:border-violet-900
                          dark:bg-violet-950/30
                          dark:text-violet-400
                        "
                      >
                        <FaPlay />
                        Full Demo
                      </a>
                    )}

                </div>

                {/* =================================================
                    OVERVIEW
                ================================================= */}

                <div className="mt-12 grid gap-5 lg:grid-cols-3">

                  {/* ABOUT */}

                  <InfoCard
                    icon={<FaLayerGroup />}
                    label="About the System"
                  >
                    <p>
                      {project.overview?.about}
                    </p>
                  </InfoCard>

                  {/* PROBLEM */}

                  <InfoCard
                    icon={<FaCode />}
                    label="Problem Solved"
                  >
                    <p>
                      {project.overview?.problem}
                    </p>
                  </InfoCard>

                  {/* USERS */}

                  <InfoCard
                    icon={<FaUsers />}
                    label="Target Users"
                  >
                    <p>
                      {project.overview?.users}
                    </p>
                  </InfoCard>

                </div>

                {/* =================================================
                    OUTCOME
                ================================================= */}

                <div
                  className="
                    mt-5
                    rounded-3xl
                    border
                    border-violet-200
                    bg-violet-50
                    p-6
                    dark:border-violet-900/50
                    dark:bg-violet-950/20
                  "
                >

                  <div className="flex gap-4">

                    <div
                      className="
                        flex
                        h-10
                        w-10
                        shrink-0
                        items-center
                        justify-center
                        rounded-2xl
                        bg-violet-500
                        text-white
                      "
                    >
                      <FaCircleCheck />
                    </div>

                    <div>

                      <p className="text-[9px] font-black uppercase tracking-[0.2em] text-violet-500">
                        Project Outcome
                      </p>

                      <p className="mt-2 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                        {project.overview?.outcome}
                      </p>

                    </div>

                  </div>

                </div>

                {/* =================================================
                    FEATURES + STACK
                ================================================= */}

                <div className="mt-12 grid gap-10 lg:grid-cols-2">

                  {/* FEATURES */}

                  <div>

                    <SectionLabel>
                      Key Features
                    </SectionLabel>

                    <div className="mt-5 grid gap-2 sm:grid-cols-2">

                      {project.features?.map(
                        (feature) => (
                          <div
                            key={feature}
                            className="
                              flex
                              items-center
                              gap-3
                              rounded-2xl
                              border
                              border-zinc-200
                              p-3.5
                              dark:border-zinc-800
                            "
                          >
                            <FaCircleCheck className="shrink-0 text-[10px] text-violet-500" />

                            <span className="text-[10px] font-bold text-zinc-600 dark:text-zinc-300">
                              {feature}
                            </span>

                          </div>
                        )
                      )}

                    </div>

                  </div>

                  {/* STACK */}

                  <div>

                    <SectionLabel>
                      Technical Architecture
                    </SectionLabel>

                    <div className="mt-5 space-y-5">

                      <StackGroup
                        icon={<FaCode />}
                        title="Frontend"
                        items={
                          project.stack?.frontend
                        }
                      />

                      <StackGroup
                        icon={<FaLayerGroup />}
                        title="Backend"
                        items={
                          project.stack?.backend
                        }
                      />

                      <StackGroup
                        icon={<FaDatabase />}
                        title="Database"
                        items={
                          project.stack?.database
                        }
                      />

                      <StackGroup
                        icon={<FaArrowUpRightFromSquare />}
                        title="Tools"
                        items={
                          project.stack?.tools
                        }
                      />

                    </div>

                  </div>

                </div>

              </section>

            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* =============================================================
   INFO CARD
============================================================= */

function InfoCard({
  icon,
  label,
  children,
}) {
  return (
    <div
      className="
        rounded-3xl
        border
        border-zinc-200
        bg-zinc-50
        p-6
        dark:border-zinc-800
        dark:bg-zinc-900
      "
    >

      <div
        className="
          flex
          h-9
          w-9
          items-center
          justify-center
          rounded-xl
          bg-white
          text-violet-500
          shadow-sm
          dark:bg-zinc-800
        "
      >
        {icon}
      </div>

      <p className="mt-5 text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400">
        {label}
      </p>

      <div className="mt-3 text-xs leading-6 text-zinc-500 dark:text-zinc-400">
        {children}
      </div>

    </div>
  );
}

/* =============================================================
   SECTION LABEL
============================================================= */

function SectionLabel({
  children,
}) {
  return (
    <div className="flex items-center gap-3">

      <span className="h-px w-7 bg-violet-500" />

      <h2 className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-400">
        {children}
      </h2>

    </div>
  );
}

/* =============================================================
   STACK GROUP
============================================================= */

function StackGroup({
  icon,
  title,
  items = [],
}) {
  return (
    <div>

      <div className="mb-2 flex items-center gap-2">

        <span className="text-[10px] text-violet-500">
          {icon}
        </span>

        <span className="text-[9px] font-black uppercase tracking-widest text-zinc-400">
          {title}
        </span>

      </div>

      <div className="flex flex-wrap gap-2">

        {items.map((item) => (
          <span
            key={item}
            className="
              rounded-lg
              border
              border-zinc-200
              bg-white
              px-2.5
              py-1.5
              text-[9px]
              font-bold
              text-zinc-600
              dark:border-zinc-800
              dark:bg-zinc-900
              dark:text-zinc-300
            "
          >
            {item}
          </span>
        ))}

      </div>

    </div>
  );
}

export default ProjectModal;