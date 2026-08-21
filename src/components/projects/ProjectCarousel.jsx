import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Keyboard,
  A11y,
} from "swiper/modules";

import {
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import ProjectCard from "./ProjectCard";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function ProjectCarousel({
  projects,
  onProjectClick,
}) {
  if (!projects.length) {
    return (
      <div className="px-5 py-20 text-center">

        <div className="mx-auto max-w-md rounded-[2rem] border border-dashed border-slate-300 p-10 dark:border-zinc-700">

          <div className="text-4xl text-zinc-300 dark:text-zinc-700">
            ◌
          </div>

          <h3 className="mt-4 font-black">
            No projects here yet
          </h3>

          <p className="mt-2 text-sm text-zinc-500">
            More projects will be added to this category.
          </p>

        </div>

      </div>
    );
  }

  return (
    <section className="relative py-12 sm:py-16">

      <Swiper
        modules={[
          Navigation,
          Pagination,
          Keyboard,
          A11y,
        ]}
        centeredSlides
        keyboard={{
          enabled: true,
        }}
        navigation={{
          prevEl: ".projects-prev",
          nextEl: ".projects-next",
        }}
        pagination={{
          el: ".projects-pagination",
          clickable: true,
        }}
        spaceBetween={18}
        slidesPerView={1.08}
        breakpoints={{
          640: {
            slidesPerView: 1.5,
          },

          768: {
            slidesPerView: 1.8,
          },

          1024: {
            slidesPerView: 2.2,
          },

          1280: {
            slidesPerView: 2.55,
          },
        }}
        className="!overflow-visible"
      >

        {projects.map((project, index) => (

          <SwiperSlide key={project.id}>

            {({ isActive }) => (

              <ProjectCard
                project={project}
                index={index}
                isActive={isActive}
                onClick={() =>
                  onProjectClick(project)
                }
              />

            )}

          </SwiperSlide>

        ))}

      </Swiper>

      <div className="mx-auto mt-8 flex max-w-7xl items-center justify-center gap-5 px-5">

        <button
          className="
            projects-prev
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            border
            border-slate-200
            bg-white
            text-zinc-500
            shadow-sm
            transition
            hover:-translate-x-1
            hover:bg-zinc-950
            hover:text-white
            dark:border-zinc-800
            dark:bg-zinc-900
          "
        >
          <FaChevronLeft />
        </button>

        <div className="projects-pagination !static !flex !w-auto gap-1" />

        <button
          className="
            projects-next
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            border
            border-slate-200
            bg-white
            text-zinc-500
            shadow-sm
            transition
            hover:translate-x-1
            hover:bg-zinc-950
            hover:text-white
            dark:border-zinc-800
            dark:bg-zinc-900
          "
        >
          <FaChevronRight />
        </button>

      </div>

      <p className="mt-5 text-center text-[8px] font-black uppercase tracking-[0.3em] text-zinc-400">
        Drag · Swipe · Click
      </p>

    </section>
  );
}

export default ProjectCarousel;