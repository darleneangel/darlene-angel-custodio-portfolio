// src/components/projects/ProjectCarousel.jsx

import { useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Keyboard,
  A11y,
} from "swiper/modules";
import { FaChevronLeft, FaChevronRight, FaFolderOpen } from "react-icons/fa6";
import ProjectCard from "./ProjectCard";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function ProjectCarousel({ projects = [], onProjectClick }) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const paginationRef = useRef(null);
  const swiperRef = useRef(null);

  // Safely update navigation and pagination bindings after render
  useEffect(() => {
    if (swiperRef.current && swiperRef.current.swiper) {
      const swiper = swiperRef.current.swiper;
      swiper.params.navigation.prevEl = prevRef.current;
      swiper.params.navigation.nextEl = nextRef.current;
      swiper.params.pagination.el = paginationRef.current;
      swiper.navigation.destroy();
      swiper.navigation.init();
      swiper.navigation.update();
      swiper.pagination.destroy();
      swiper.pagination.init();
      swiper.pagination.update();
    }
  }, [projects]);

  // Empty State Component
  if (!projects.length) {
    return (
      <div className="px-4 py-16 text-center sm:px-5 sm:py-20">
        <div className="mx-auto max-w-md rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50 sm:rounded-[2rem] sm:p-10">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 text-xl text-zinc-400 dark:bg-zinc-800 dark:text-zinc-500 sm:h-16 sm:w-16 sm:rounded-2xl sm:text-2xl">
            <FaFolderOpen />
          </div>
          <h3 className="mt-3 text-sm font-black text-zinc-900 dark:text-zinc-100 sm:mt-4 sm:text-base">
            No projects found
          </h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 sm:text-sm">
            More projects will be added to this category soon.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="relative w-full overflow-hidden py-6 sm:py-12">
      {/* Custom Styles for Swiper Pagination Bullets */}
      <style>{`
        .projects-carousel .swiper-pagination {
          position: static !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 6px !important;
          width: auto !important;
        }
        .projects-carousel .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          margin: 0 !important;
          background: #a1a1aa;
          opacity: 0.4;
          transition: all 0.3s ease;
          border-radius: 9999px;
          cursor: pointer;
        }
        .projects-carousel .swiper-pagination-bullet-active {
          width: 24px;
          opacity: 1;
          background: #8b5cf6;
        }
        .dark .projects-carousel .swiper-pagination-bullet {
          background: #71717a;
        }
        .dark .projects-carousel .swiper-pagination-bullet-active {
          background: #a78bfa;
        }
        .projects-carousel .swiper-wrapper {
          align-items: stretch !important;
        }
      `}</style>

      <div className="projects-carousel relative w-full overflow-hidden px-4 sm:px-6">
        <Swiper
          ref={swiperRef}
          modules={[Navigation, Pagination, Keyboard, A11y]}
          loop={false}
          centeredSlides={false}
          keyboard={{ enabled: true }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          pagination={{
            el: paginationRef.current,
            clickable: true,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.params.pagination.el = paginationRef.current;
          }}
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{
            480: { slidesPerView: 1.15, spaceBetween: 16 },
            640: { slidesPerView: 1.4, spaceBetween: 24 },
            768: { slidesPerView: 1.8, spaceBetween: 24 },
            1024: { slidesPerView: 2.2, spaceBetween: 28 },
            1280: { slidesPerView: 2.6, spaceBetween: 32 },
          }}
          className="overflow-hidden"
        >
          {projects.map((project, index) => (
            <SwiperSlide key={project.id || index} className="!flex !h-auto flex-col pb-4">
              <div className="flex h-full w-full flex-1 flex-col">
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={onProjectClick}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Control Bar */}
      <div className="mx-auto mt-6 flex max-w-7xl items-center justify-center gap-4 px-4 sm:mt-8 sm:gap-6 sm:px-5">
        <button
          ref={prevRef}
          type="button"
          aria-label="Previous Project"
          className="group flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 shadow-sm transition-all duration-200 hover:-translate-x-0.5 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-950 disabled:pointer-events-none disabled:opacity-30 sm:h-11 sm:w-11"
        >
          <FaChevronLeft className="text-xs transition-transform group-hover:-translate-x-0.5 sm:text-sm" />
        </button>

        {/* Dynamic Pagination Bullets */}
        <div
          ref={paginationRef}
          className="swiper-pagination !static flex min-w-[50px] items-center justify-center gap-1.5 sm:min-w-[60px]"
        />

        <button
          ref={nextRef}
          type="button"
          aria-label="Next Project"
          className="group flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 shadow-sm transition-all duration-200 hover:translate-x-0.5 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-950 disabled:pointer-events-none disabled:opacity-30 sm:h-11 sm:w-11"
        >
          <FaChevronRight className="text-xs transition-transform group-hover:translate-x-0.5 sm:text-sm" />
        </button>
      </div>

      {/* Hint Footer */}
      <p className="mt-3 text-center text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500 sm:mt-4 sm:text-[10px] sm:tracking-[0.25em]">
        Swipe · Drag · Keyboard Navigation
      </p>
    </section>
  );
}