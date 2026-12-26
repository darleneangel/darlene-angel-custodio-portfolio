// src/components/projects/ProjectGallery.jsx

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaExpand, FaXmark, FaChevronLeft, FaChevronRight } from "react-icons/fa6";

export default function ProjectGallery({ images = [], title = "Project" }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (!images || images.length === 0) return null;

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="w-full space-y-3">
      {/* MAIN DISPLAY IMAGE */}
      <div className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border border-[#EBC9D7]/80 bg-[#FDF0F5] p-2 dark:border-[#2A242D] dark:bg-[#0E0C0F]">
        <img
          src={images[activeImageIndex]}
          alt={`${title} preview ${activeImageIndex + 1}`}
          className="h-full w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.02]"
        />

        {/* CONTROLS OVERLAY */}
        <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {images.length > 1 ? (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2D2530]/80 text-white backdrop-blur-md transition hover:scale-110 hover:bg-[#9F3F67] dark:bg-[#0E0C0F]/80 dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F]"
              >
                <FaChevronLeft className="text-xs" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2D2530]/80 text-white backdrop-blur-md transition hover:scale-110 hover:bg-[#9F3F67] dark:bg-[#0E0C0F]/80 dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F]"
              >
                <FaChevronRight className="text-xs" />
              </button>
            </>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            aria-label="Expand image"
            className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#2D2530]/80 text-white backdrop-blur-md transition hover:scale-110 hover:bg-[#9F3F67] dark:bg-[#0E0C0F]/80 dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F]"
          >
            <FaExpand className="text-xs" />
          </button>
        </div>
      </div>

      {/* THUMBNAIL TRACK */}
      {images.length > 1 && (
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
          {images.map((img, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() => setActiveImageIndex(idx)}
              className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-xl border-2 bg-[#FDF0F5] transition-all dark:bg-[#171419] ${
                activeImageIndex === idx
                  ? "scale-105 border-[#9F3F67] shadow-sm dark:border-[#E57BA3]"
                  : "border-[#EBC9D7]/60 opacity-60 hover:opacity-100 dark:border-[#2A242D]"
              }`}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                className="h-full w-full object-contain p-0.5"
              />
            </button>
          ))}
        </div>
      )}

      {/* FULLSCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E0C0F]/90 p-4 backdrop-blur-md"
            onClick={() => setIsFullscreen(false)}
          >
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              aria-label="Close fullscreen preview"
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#9F3F67] dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F]"
            >
              <FaXmark className="text-lg" />
            </button>

            <img
              src={images[activeImageIndex]}
              alt={`${title} zoomed`}
              className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}