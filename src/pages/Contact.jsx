// src/pages/Contact.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaCopy,
  FaCheck,
  FaArrowRight,
} from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import PageLayout from "../components/layout/PageLayout";

const EMAIL = "angel.lustre2005@gmail.com";
const GMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=Portfolio%20Inquiry`;

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const input = document.createElement("input");
      input.value = EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PageLayout>
      <main className="min-h-screen bg-[#FAF8F9] px-6 pb-24 pt-36 text-[#2D2530] dark:bg-[#0E0C0F] dark:text-[#F7F3F5] sm:pt-40 lg:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#EBC9D7] bg-[#FDF0F5] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#9F3F67] dark:border-[#3F3542] dark:bg-[#1A151C] dark:text-[#E57BA3]">
              <span>✦</span>
              Get in touch
            </div>

            <h1 className="text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-7xl">
              Let's work{" "}
              <span className="font-serif font-normal italic tracking-normal text-[#9F3F67] dark:text-[#E57BA3]">
                together.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#6B6268] dark:text-zinc-400">
              Available for full-time opportunities, freelance builds, and
              collaborations in web development, mobile UI, and data workflows.
            </p>
          </motion.div>

          {/* Direct Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-10 rounded-[2rem] border border-[#EBC9D7] bg-white p-7 shadow-xl shadow-[#2D2530]/5 dark:border-[#2A242D] dark:bg-[#171419] sm:p-10"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Click-to-Copy Email */}
              <button
                type="button"
                onClick={copyEmail}
                title="Click to copy email"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[#EBC9D7] bg-[#FAF8F9] p-4 text-left transition hover:border-[#9F3F67] dark:border-[#3F3542] dark:bg-[#0E0C0F] dark:hover:border-[#E57BA3]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDF0F5] text-[#9F3F67] dark:bg-[#231B24] dark:text-[#E57BA3]">
                    <HiMail className="text-xl" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6268] dark:text-zinc-400">
                      {copied ? "Copied!" : "Email"}
                    </p>
                    <p className="truncate text-sm font-bold text-[#2D2530] dark:text-white">
                      {EMAIL}
                    </p>
                  </div>
                </div>

                {copied ? (
                  <FaCheck className="shrink-0 text-sm text-emerald-500" />
                ) : (
                  <FaCopy className="shrink-0 text-xs text-[#6B6268] transition group-hover:text-[#9F3F67] dark:text-zinc-400" />
                )}
              </button>

              {/* Location */}
              <div className="flex items-center gap-3.5 rounded-2xl border border-[#EBC9D7] bg-[#FAF8F9] p-4 dark:border-[#3F3542] dark:bg-[#0E0C0F]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDF0F5] text-[#9F3F67] dark:bg-[#231B24] dark:text-[#E57BA3]">
                  <FaMapMarkerAlt className="text-lg" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B6268] dark:text-zinc-400">
                    Location
                  </p>
                  <p className="text-sm font-bold text-[#2D2530] dark:text-white">
                    Cavite City, Philippines
                  </p>
                </div>
              </div>
            </div>

            {/* Action Row: Socials + Direct Gmail Button */}
            <div className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-[#EBC9D7]/60 pt-6 dark:border-[#2A242D] sm:flex-row">
              <div className="flex items-center gap-2.5">
                <a
                  href="https://github.com/darleneangel"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-[#EBC9D7] bg-white px-4 text-xs font-bold text-[#2D2530] transition hover:border-[#9F3F67] hover:bg-[#9F3F67] hover:text-white dark:border-[#3F3542] dark:bg-[#0E0C0F] dark:text-white dark:hover:border-[#E57BA3] dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F]"
                >
                  <FaGithub />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/darlene-custodio-13011b320/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-[#EBC9D7] bg-white px-4 text-xs font-bold text-[#2D2530] transition hover:border-[#9F3F67] hover:bg-[#9F3F67] hover:text-white dark:border-[#3F3542] dark:bg-[#0E0C0F] dark:text-white dark:hover:border-[#E57BA3] dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F]"
                >
                  <FaLinkedinIn />
                  LinkedIn
                </a>
              </div>

              <a
                href={GMAIL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#2D2530] px-6 text-xs font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#9F3F67] dark:bg-[#E57BA3] dark:text-[#0E0C0F] dark:hover:bg-white sm:w-auto"
              >
                Send an Email
                <FaArrowRight className="text-[10px] transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>
      </main>
    </PageLayout>
  );
}

export default Contact;