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
      <div className="px-5 py-20 text-center">
        <div className="mx-auto max-w-md rounded-[2rem] border border-dashed border-zinc-300 bg-zinc-50/50 p-10 dark:border-zinc-800 dark:bg-zinc-900/50">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-100 text-2xl text-zinc-400 dark:bg-zinc-800 dark:text-zinc-500">
            <FaFolderOpen />
          </div>
          <h3 className="mt-4 text-base font-black text-zinc-900 dark:text-zinc-100">
            No projects found
          </h3>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            More projects will be added to this category soon.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="relative w-full py-8 sm:py-12">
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

      <div className="projects-carousel relative">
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
          spaceBetween={20}
          slidesPerView={1.1}
          breakpoints={{
            640: { slidesPerView: 1.4, spaceBetween: 24 },
            768: { slidesPerView: 1.8, spaceBetween: 24 },
            1024: { slidesPerView: 2.2, spaceBetween: 28 },
            1280: { slidesPerView: 2.6, spaceBetween: 32 },
          }}
          className="!overflow-visible px-4"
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
      <div className="mx-auto mt-8 flex max-w-7xl items-center justify-center gap-6 px-5">
        <button
          ref={prevRef}
          type="button"
          aria-label="Previous Project"
          className="group flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 shadow-sm transition-all duration-200 hover:-translate-x-0.5 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-950 disabled:pointer-events-none disabled:opacity-30"
        >
          <FaChevronLeft className="text-sm transition-transform group-hover:-translate-x-0.5" />
        </button>

        {/* Dynamic Pagination Bullets */}
        <div
          ref={paginationRef}
          className="swiper-pagination !static flex min-w-[60px] items-center justify-center gap-1.5"
        />

        <button
          ref={nextRef}
          type="button"
          aria-label="Next Project"
          className="group flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 shadow-sm transition-all duration-200 hover:translate-x-0.5 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-950 disabled:pointer-events-none disabled:opacity-30"
        >
          <FaChevronRight className="text-sm transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Hint Footer */}
      <p className="mt-4 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-400 dark:text-zinc-500">
        Swipe · Drag · Keyboard Navigation
      </p>
    </section>
  );
}