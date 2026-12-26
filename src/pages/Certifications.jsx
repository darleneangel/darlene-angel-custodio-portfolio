// src/pages/Certifications.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import { FaCertificate, FaCheckCircle } from "react-icons/fa";
import PageLayout from "../components/layout/PageLayout";

const certificatesData = [
  {
    id: 1,
    title: "Networking Essentials",
    issuer: "Cisco Networking Academy",
    category: "Cisco",
    description:
      "Core networking principles, IP addressing, routing, switching, and home/enterprise network configuration.",
  },
  {
    id: 2,
    title: "Linux Operations",
    issuer: "Cisco Networking Academy",
    category: "Cisco",
    description:
      "Command-line navigation, file permissions, process management, and open-source system fundamentals.",
  },
  {
    id: 3,
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    category: "Cisco",
    description:
      "Threat detection, network defense basics, data privacy, and security best practices.",
  },
  {
    id: 4,
    title: "Python Programming",
    issuer: "Cisco Networking Academy",
    category: "Cisco",
    description:
      "Data structures, control flow, modular scripting, and foundational programming concepts in Python.",
  },
  {
    id: 5,
    title: "CS101: Introduction to Computer Science",
    issuer: "Saylor Academy",
    category: "Saylor",
    description:
      "Object-oriented programming, algorithms, and software design principles.",
  },
  {
    id: 6,
    title: "Discrete Structures",
    issuer: "Saylor Academy",
    category: "Saylor",
    description:
      "Logic, set theory, combinatorics, graph theory, and mathematical foundations for computing.",
  },
  {
    id: 7,
    title: "Professional Etiquette",
    issuer: "Saylor Academy",
    category: "Saylor",
    description:
      "Workplace communication, professional conduct, and collaborative team etiquette.",
  },
];

const filters = ["All", "Cisco", "Saylor"];

function Certifications() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredCerts =
    activeFilter === "All"
      ? certificatesData
      : certificatesData.filter((c) => c.category === activeFilter);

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
              Credentials
            </div>

            <h1 className="text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-7xl">
              Verified{" "}
              <span className="font-serif font-normal italic tracking-normal text-[#9F3F67] dark:text-[#E57BA3]">
                Certifications.
              </span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-[#6B6268] dark:text-zinc-400">
              Completed coursework and technical training across networking,
              cybersecurity, Python, and computer science foundations.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <div className="mt-10 flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-5 py-2 text-sm font-bold transition-all ${
                  activeFilter === filter
                    ? "border-[#2D2530] bg-[#2D2530] text-white dark:border-[#E57BA3] dark:bg-[#E57BA3] dark:text-[#0E0C0F]"
                    : "border-[#EBC9D7] bg-white text-[#6B6268] hover:border-[#9F3F67] dark:border-[#3F3542] dark:bg-[#171419] dark:text-zinc-400"
                }`}
              >
                {filter === "All" ? `All (${certificatesData.length})` : filter}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCerts.map((cert, index) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="flex flex-col justify-between rounded-[1.75rem] border border-[#EBC9D7] bg-white p-6 shadow-sm transition-shadow hover:shadow-lg dark:border-[#2A242D] dark:bg-[#171419]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#FDF0F5] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#9F3F67] dark:bg-[#231B24] dark:text-[#E57BA3]">
                      {cert.category}
                    </span>
                    <FaCheckCircle className="text-sm text-[#C85C88]" />
                  </div>

                  <h2 className="mt-5 text-xl font-black tracking-tight text-[#2D2530] dark:text-white">
                    {cert.title}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-[#9F3F67] dark:text-[#E57BA3]">
                    {cert.issuer}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#6B6268] dark:text-zinc-400">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#EBC9D7]/60 pt-4 text-xs font-semibold text-[#6B6268] dark:border-[#2A242D] dark:text-zinc-400">
                  Certificate Verified
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </main>
    </PageLayout>
  );
}

export default Certifications;