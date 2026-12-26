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
      <div className="px-4 py-10 text-center sm:px-5 sm:py-12">
        <div className="mx-auto max-w-sm rounded-2xl border border-dashed border-[#EBC9D7] bg-[#FDF0F5]/50 p-5 dark:border-[#3F3542] dark:bg-[#171419]/60 sm:p-8">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg text-[#9F3F67] shadow-sm dark:bg-[#231B24] dark:text-[#E57BA3]">
            <FaFolderOpen />
          </div>
          <h3 className="mt-3 text-xs font-black text-[#2D2530] dark:text-[#F7F3F5] sm:text-sm">
            No projects found
          </h3>
          <p className="mt-1 text-[11px] text-[#6B6268] dark:text-zinc-400 sm:text-xs">
            More projects will be added to this category soon.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="relative w-full overflow-hidden py-4 sm:py-6">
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
          width: 7px;
          height: 7px;
          margin: 0 !important;
          background: #EBC9D7;
          opacity: 0.7;
          transition: all 0.3s ease;
          border-radius: 9999px;
          cursor: pointer;
        }
        .projects-carousel .swiper-pagination-bullet-active {
          width: 22px;
          opacity: 1;
          background: #9F3F67;
        }
        .dark .projects-carousel .swiper-pagination-bullet {
          background: #3F3542;
        }
        .dark .projects-carousel .swiper-pagination-bullet-active {
          background: #E57BA3;
        }
        .projects-carousel .swiper-wrapper {
          align-items: stretch !important;
        }
      `}</style>

      <div className="projects-carousel relative mx-auto w-full max-w-6xl overflow-hidden px-4 sm:px-6">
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
          slidesPerView={1.1}
          slidesPerGroup={1}
          breakpoints={{
            480: { slidesPerView: 1.4, slidesPerGroup: 1, spaceBetween: 16 },
            640: { slidesPerView: 2, slidesPerGroup: 2, spaceBetween: 18 },
            768: { slidesPerView: 2, slidesPerGroup: 2, spaceBetween: 20 },
            1024: { slidesPerView: 2, slidesPerGroup: 2, spaceBetween: 24 },
            1280: { slidesPerView: 2, slidesPerGroup: 2, spaceBetween: 24 },
          }}
          className="overflow-hidden"
        >
          {projects.map((project, index) => (
            <SwiperSlide
              key={project.id || index}
              className="!flex !h-auto flex-col pb-3"
            >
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
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-center gap-4 px-4 sm:mt-5">
        <button
          ref={prevRef}
          type="button"
          aria-label="Previous Projects"
          className="group flex h-9 w-9 items-center justify-center rounded-full border border-[#EBC9D7] bg-white text-[#2D2530] shadow-sm transition-all duration-200 hover:-translate-x-0.5 hover:border-[#9F3F67] hover:bg-[#9F3F67] hover:text-white disabled:pointer-events-none disabled:opacity-30 dark:border-[#3F3542] dark:bg-[#171419] dark:text-zinc-300 dark:hover:border-[#E57BA3] dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F]"
        >
          <FaChevronLeft className="text-xs transition-transform group-hover:-translate-x-0.5" />
        </button>

        {/* Dynamic Pagination Bullets */}
        <div
          ref={paginationRef}
          className="swiper-pagination !static flex min-w-[44px] items-center justify-center gap-1.5"
        />

        <button
          ref={nextRef}
          type="button"
          aria-label="Next Projects"
          className="group flex h-9 w-9 items-center justify-center rounded-full border border-[#EBC9D7] bg-white text-[#2D2530] shadow-sm transition-all duration-200 hover:translate-x-0.5 hover:border-[#9F3F67] hover:bg-[#9F3F67] hover:text-white disabled:pointer-events-none disabled:opacity-30 dark:border-[#3F3542] dark:bg-[#171419] dark:text-zinc-300 dark:hover:border-[#E57BA3] dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F]"
        >
          <FaChevronRight className="text-xs transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Hint Footer */}
      <p className="mt-2.5 text-center text-[9px] font-bold uppercase tracking-[0.2em] text-[#6B6268]/70 dark:text-zinc-500">
        Swipe · Drag · Keyboard Navigation
      </p>
    </section>
  );
}