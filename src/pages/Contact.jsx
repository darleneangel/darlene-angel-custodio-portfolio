// src/pages/Contact.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaPaperPlane, FaMapMarkerAlt } from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import PageLayout from "../components/layout/PageLayout";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:angel.lustre2005@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <PageLayout>
      <main className="min-h-screen bg-[#FAF8F9] px-6 pb-24 pt-36 text-[#2D2530] dark:bg-[#0E0C0F] dark:text-[#F7F3F5] sm:pt-40 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Info Column */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#EBC9D7] bg-[#FDF0F5] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#9F3F67] dark:border-[#3F3542] dark:bg-[#1A151C] dark:text-[#E57BA3]">
                <span>✦</span>
                Get in touch
              </div>

              <h1 className="text-5xl font-black leading-[0.95] tracking-[-0.04em] sm:text-6xl">
                Let's work{" "}
                <span className="block font-serif font-normal italic tracking-normal text-[#9F3F67] dark:text-[#E57BA3]">
                  together.
                </span>
              </h1>

              <p className="mt-6 text-base leading-7 text-[#6B6268] dark:text-zinc-400">
                Available for full-time opportunities, freelance builds, and
                collaborations in web development, mobile UI, and data
                workflows.
              </p>

              <div className="mt-10 space-y-4">
                <a
                  href="mailto:angel.lustre2005@gmail.com"
                  className="flex items-center gap-4 rounded-2xl border border-[#EBC9D7] bg-white p-4 transition hover:border-[#9F3F67] dark:border-[#2A242D] dark:bg-[#171419]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDF0F5] text-[#9F3F67] dark:bg-[#231B24] dark:text-[#E57BA3]">
                    <HiMail className="text-xl" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#6B6268] dark:text-zinc-400">
                      Email
                    </p>
                    <p className="text-sm font-bold">
                      angel.lustre2005@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-[#EBC9D7] bg-white p-4 dark:border-[#2A242D] dark:bg-[#171419]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDF0F5] text-[#9F3F67] dark:bg-[#231B24] dark:text-[#E57BA3]">
                    <FaMapMarkerAlt className="text-lg" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#6B6268] dark:text-zinc-400">
                      Location
                    </p>
                    <p className="text-sm font-bold">Cavite City, Philippines</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <a
                  href="https://github.com/darleneangel"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EBC9D7] bg-white text-[#2D2530] transition hover:border-[#9F3F67] hover:bg-[#9F3F67] hover:text-white dark:border-[#3F3542] dark:bg-[#171419] dark:text-white"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#EBC9D7] bg-white text-[#2D2530] transition hover:border-[#9F3F67] hover:bg-[#9F3F67] hover:text-white dark:border-[#3F3542] dark:bg-[#171419] dark:text-white"
                >
                  <FaLinkedinIn />
                </a>
              </div>
            </motion.div>

            {/* Right Form Column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-7"
            >
              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-[2rem] border border-[#EBC9D7] bg-white p-7 shadow-xl shadow-[#2D2530]/5 dark:border-[#2A242D] dark:bg-[#171419] sm:p-10"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#6B6268] dark:text-zinc-400"
                    >
                      Your Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Jane Doe"
                      className="w-full rounded-xl border border-[#EBC9D7] bg-[#FAF8F9] px-4 py-3 text-sm outline-none transition focus:border-[#9F3F67] dark:border-[#3F3542] dark:bg-[#0E0C0F]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#6B6268] dark:text-zinc-400"
                    >
                      Your Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="jane@example.com"
                      className="w-full rounded-xl border border-[#EBC9D7] bg-[#FAF8F9] px-4 py-3 text-sm outline-none transition focus:border-[#9F3F67] dark:border-[#3F3542] dark:bg-[#0E0C0F]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#6B6268] dark:text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full rounded-xl border border-[#EBC9D7] bg-[#FAF8F9] px-4 py-3 text-sm outline-none transition focus:border-[#9F3F67] dark:border-[#3F3542] dark:bg-[#0E0C0F]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#2D2530] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#9F3F67] dark:bg-[#E57BA3] dark:text-[#0E0C0F] dark:hover:bg-white sm:w-auto"
                >
                  Send Message
                  <FaPaperPlane className="text-xs" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </main>
    </PageLayout>
  );
}

export default Contact;