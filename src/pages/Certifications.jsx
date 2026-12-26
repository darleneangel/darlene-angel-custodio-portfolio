// src/pages/Certifications.jsx

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCertificate,
  FaCheckCircle,
  FaAward,
  FaTimes,
  FaExpandAlt,
  FaExternalLinkAlt,
} from "react-icons/fa";
import PageLayout from "../components/layout/PageLayout";
import {
  certificatesData,
  certificationFilters,
} from "../data/certificationData";

function Certifications() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedCert, setSelectedCert] = useState(null);

  const filteredCerts =
    activeFilter === "All"
      ? certificatesData
      : certificatesData.filter((c) => c.category === activeFilter);

  const isPdf = (filePath) =>
    typeof filePath === "string" && filePath.toLowerCase().endsWith(".pdf");

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedCert(null);
      if (
        selectedCert &&
        (e.ctrlKey || e.metaKey) &&
        (e.key.toLowerCase() === "s" || e.key.toLowerCase() === "p")
      ) {
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCert]);

  return (
    <PageLayout>
      <main className="min-h-screen bg-[#FAF8F9] px-6 pb-24 pt-36 text-[#2D2530] dark:bg-[#0E0C0F] dark:text-[#F7F3F5] sm:pt-40 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#EBC9D7] bg-[#FDF0F5] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#9F3F67] dark:border-[#3F3542] dark:bg-[#1A151C] dark:text-[#E57BA3]">
              <FaCertificate />
              Credentials & Seminars
            </div>

            <h1 className="text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-7xl">
              Verified{" "}
              <span className="font-serif font-normal italic tracking-normal text-[#9F3F67] dark:text-[#E57BA3]">
                Certifications.
              </span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-[#6B6268] dark:text-zinc-400">
              Completed Cisco Networking Academy credentials and technical
              seminar participations. Click any card to preview the certificate.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {certificationFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-4 py-1.5 text-xs font-bold transition-all sm:px-5 sm:py-2 sm:text-sm ${
                  activeFilter === filter
                    ? "border-[#2D2530] bg-[#2D2530] text-white dark:border-[#E57BA3] dark:bg-[#E57BA3] dark:text-[#0E0C0F]"
                    : "border-[#EBC9D7] bg-white text-[#6B6268] hover:border-[#9F3F67] dark:border-[#3F3542] dark:bg-[#171419] dark:text-zinc-400"
                }`}
              >
                {filter === "All" ? `All (${certificatesData.length})` : filter}
              </button>
            ))}
          </div>

          {/* Grid — Compact Cards with Preview Thumbnails & Descriptions */}
          <div className="mt-8 grid items-stretch gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredCerts.map((cert, index) => {
              const hasFile = Boolean(cert.file);
              const fileIsPdf = isPdf(cert.file);

              return (
                <motion.article
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.025 }}
                  whileHover={{ y: -4 }}
                  onClick={() => hasFile && setSelectedCert(cert)}
                  onContextMenu={(e) => e.preventDefault()}
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EBC9D7] bg-white shadow-sm transition-all hover:shadow-md dark:border-[#2A242D] dark:bg-[#171419] ${
                    hasFile ? "cursor-pointer hover:border-[#9F3F67]" : ""
                  }`}
                >
                  {/* Compact Thumbnail Preview Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#EBC9D7]/60 bg-[#FDF0F5] dark:border-[#2A242D] dark:bg-[#231B24]">
                    {hasFile ? (
                      fileIsPdf ? (
                        <iframe
                          src={`${cert.file}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                          title={cert.title}
                          loading="lazy"
                          tabIndex={-1}
                          className="pointer-events-none h-full w-full border-0 bg-white"
                        />
                      ) : (
                        <img
                          src={cert.file}
                          alt={cert.title}
                          loading="lazy"
                          draggable={false}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      )
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[11px] font-semibold text-[#9F3F67] dark:text-[#E57BA3]">
                        Preview unavailable
                      </div>
                    )}

                    {/* Overlay to block right-click and trigger modal */}
                    <div
                      className="absolute inset-0 z-10 flex items-center justify-center bg-[#2D2530]/0 transition duration-300 group-hover:bg-[#2D2530]/35"
                      onContextMenu={(e) => e.preventDefault()}
                    >
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#2D2530] opacity-0 shadow-md transition duration-300 group-hover:opacity-100">
                        <FaExpandAlt className="text-[9px]" />
                        Preview
                      </span>
                    </div>

                    {/* Category Badge */}
                    <span className="absolute left-2.5 top-2.5 z-20 rounded-full bg-[#2D2530]/80 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                      {cert.category}
                    </span>
                  </div>

                  {/* Compact Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="line-clamp-2 text-sm font-black leading-snug tracking-tight text-[#2D2530] dark:text-white">
                          {cert.title}
                        </h2>
                        {cert.category === "Cisco" ? (
                          <FaCheckCircle className="mt-0.5 shrink-0 text-xs text-[#C85C88]" />
                        ) : (
                          <FaAward className="mt-0.5 shrink-0 text-sm text-[#C85C88]" />
                        )}
                      </div>

                      <p className="mt-1 line-clamp-1 text-[11px] font-semibold text-[#9F3F67] dark:text-[#E57BA3]">
                        {cert.issuer}
                      </p>

                      {cert.description && (
                        <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-[#6B6268] dark:text-zinc-400">
                          {cert.description}
                        </p>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#EBC9D7]/60 pt-2.5 text-[11px] font-semibold text-[#6B6268] dark:border-[#2A242D] dark:text-zinc-400">
                      <span className="truncate">{cert.date}</span>

                      {cert.credlyUrl && (
                        <a
                          href={cert.credlyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FDF0F5] px-2 py-0.5 text-[10px] font-bold text-[#9F3F67] transition hover:bg-[#9F3F67] hover:text-white dark:bg-[#231B24] dark:text-[#E57BA3] dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F]"
                        >
                          <FaExternalLinkAlt className="text-[8px]" />
                          Credly
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </main>

      {/* CERTIFICATE VIEWER MODAL (PREVIEW ONLY — NO SAVE/PRINT) */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            onContextMenu={(e) => e.preventDefault()}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E0C0F]/85 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-[2rem] border border-[#EBC9D7]/40 bg-white shadow-2xl dark:border-[#3F3542] dark:bg-[#171419]"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[#EBC9D7]/60 px-6 py-4 dark:border-[#2A242D]">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#9F3F67] dark:text-[#E57BA3]">
                    {selectedCert.category}
                  </p>
                  <h3 className="mt-0.5 text-base font-black text-[#2D2530] sm:text-lg dark:text-white">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs text-[#6B6268] dark:text-zinc-400">
                    {selectedCert.issuer} • {selectedCert.date}
                  </p>
                  {selectedCert.description && (
                    <p className="mt-1.5 text-xs text-[#6B6268] dark:text-zinc-300">
                      {selectedCert.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {selectedCert.credlyUrl && (
                    <a
                      href={selectedCert.credlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#9F3F67] px-3.5 text-xs font-bold text-white transition hover:bg-[#C85C88] dark:bg-[#E57BA3] dark:text-[#0E0C0F] dark:hover:bg-white"
                    >
                      <FaExternalLinkAlt className="text-[10px]" />
                      <span className="hidden sm:inline">View Badge</span>
                    </a>
                  )}

                  <button
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate viewer"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#EBC9D7] text-[#2D2530] transition hover:bg-[#9F3F67] hover:text-white dark:border-[#3F3542] dark:text-zinc-300 dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F]"
                  >
                    <FaTimes />
                  </button>
                </div>
              </div>

              {/* Preview-Only Body */}
              <div
                className="relative flex h-[75vh] w-full items-center justify-center overflow-hidden bg-[#FAF8F9] p-2 sm:p-4 dark:bg-[#0E0C0F]"
                onContextMenu={(e) => e.preventDefault()}
              >
                {isPdf(selectedCert.file) ? (
                  <iframe
                    src={`${selectedCert.file}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                    title={selectedCert.title}
                    className="h-full w-full rounded-xl border border-[#EBC9D7]/40 bg-white dark:border-[#2A242D]"
                  />
                ) : (
                  <img
                    src={selectedCert.file}
                    alt={selectedCert.title}
                    draggable={false}
                    className="max-h-full w-auto select-none rounded-xl object-contain shadow-md"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
}

export default Certifications;