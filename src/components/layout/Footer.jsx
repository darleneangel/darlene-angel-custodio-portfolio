// src/components/layout/Footer.jsx

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaArrowUp,
  FaArrowRight,
  FaCheck,
} from "react-icons/fa";

const EMAIL = "angel.lustre2005@gmail.com";

function Footer() {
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

  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#EBC9D7]/80 bg-[#FAF8F9] dark:border-[#2A242D] dark:bg-[#0E0C0F]">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-72 w-72 rounded-full bg-[#C85C88]/10 blur-[100px]" />
        <div className="absolute -bottom-40 right-0 h-80 w-80 rounded-full bg-[#9F3F67]/10 blur-[110px]" />
        <div className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04] [background-image:radial-gradient(#2D2530_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-12 sm:px-8 lg:px-8">
        {/* Top CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2rem] border border-[#2A242D] bg-[#141016] p-7 text-white sm:p-10"
        >
          <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[#9F3F67]/25 blur-3xl" />
          <div className="absolute -bottom-32 right-24 h-72 w-72 rounded-full bg-[#C85C88]/15 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-400">
                Open to opportunities
              </span>
            </div>

            <h2 className="mt-4 text-3xl font-black leading-[0.98] tracking-[-0.03em] sm:text-5xl">
              Have an idea?
              <span className="block font-serif font-normal italic tracking-normal text-[#E57BA3]">
                Let's build it.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400">
              Whether it's a web application, a data-driven solution, or
              something completely experimental, I'd love to hear about it.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-xs font-black text-[#141016] transition hover:-translate-y-0.5 hover:bg-[#FDF0F5]"
              >
                Let's talk
                <FaArrowRight className="text-[10px] transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/projects"
                className="inline-flex items-center rounded-full border border-white/15 px-5 py-2.5 text-xs font-black text-white transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                View my work
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Footer Content Grid */}
        <div className="grid gap-10 py-12 md:grid-cols-[1.4fr_0.8fr_0.8fr_1.1fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block">
              <span className="text-xl font-black tracking-tight text-[#2D2530] dark:text-white">
                Darlene<span className="text-[#9F3F67] dark:text-[#E57BA3]">.</span>
              </span>
            </Link>

            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#6B6268] dark:text-zinc-400">
              BSIT student building digital experiences across web development,
              data, and technology.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#EBC9D7] bg-[#FDF0F5] px-3 py-1.5 dark:border-[#3F3542] dark:bg-[#1A151C]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-bold text-[#9F3F67] dark:text-[#E57BA3]">
                Available for opportunities
              </span>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#6B6268] dark:text-zinc-500">
              Explore
            </h3>

            <nav className="mt-4 flex flex-col items-start gap-2.5">
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/projects">Projects</FooterLink>
              <FooterLink to="/certifications">Certifications</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
            </nav>
          </div>

          {/* Focus */}
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#6B6268] dark:text-zinc-500">
              Focus
            </h3>

            <div className="mt-4 flex flex-col gap-2.5 text-xs font-medium text-[#6B6268] dark:text-zinc-400">
              <span>Web Development</span>
              <span>Business Analysis</span>
              <span>Data Analysis</span>
              <span>System Design</span>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#6B6268] dark:text-zinc-500">
              Connect
            </h3>

            <button
              type="button"
              onClick={copyEmail}
              title="Click to copy email"
              className="group mt-4 flex w-full items-center gap-3 rounded-xl border border-[#EBC9D7] bg-white p-2.5 text-left transition hover:border-[#9F3F67] dark:border-[#2A242D] dark:bg-[#171419] dark:hover:border-[#E57BA3]/50"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FDF0F5] text-xs text-[#9F3F67] dark:bg-[#231B24] dark:text-[#E57BA3]">
                {copied ? <FaCheck className="text-emerald-500" /> : <FaEnvelope />}
              </span>

              <span className="min-w-0">
                <span className="block text-[9px] font-black uppercase tracking-widest text-[#6B6268] dark:text-zinc-400">
                  {copied ? "Copied!" : "Email"}
                </span>
                <span className="mt-0.5 block truncate text-xs font-bold text-[#2D2530] dark:text-zinc-200">
                  {EMAIL}
                </span>
              </span>
            </button>

            <div className="mt-3 flex gap-2">
              <SocialLink href="https://github.com/darleneangel" label="GitHub">
                <FaGithub />
              </SocialLink>

              <SocialLink
                href="https://www.linkedin.com/in/darlene-custodio-13011b320/"
                label="LinkedIn"
              >
                <FaLinkedinIn />
              </SocialLink>

              <a
                href={`mailto:${EMAIL}`}
                aria-label="Send email"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EBC9D7] bg-white text-xs text-[#2D2530] transition hover:-translate-y-0.5 hover:border-[#9F3F67] hover:bg-[#9F3F67] hover:text-white dark:border-[#2A242D] dark:bg-[#171419] dark:text-zinc-300 dark:hover:border-[#E57BA3] dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F]"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col gap-4 border-t border-[#EBC9D7]/70 pt-6 dark:border-[#2A242D] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-bold text-[#2D2530] dark:text-zinc-300">
              © {new Date().getFullYear()} Darlene Angel L. Custodio
            </p>
            <p className="text-[10px] text-[#6B6268] dark:text-zinc-500">
              Designed & built with React.js + Tailwind CSS.
            </p>
          </div>

          <button
            type="button"
            onClick={goToTop}
            className="group flex w-fit items-center gap-2 rounded-full border border-[#EBC9D7] bg-white px-4 py-2 text-[10px] font-black uppercase tracking-widest text-[#6B6268] transition hover:-translate-y-0.5 hover:border-[#9F3F67] hover:text-[#9F3F67] dark:border-[#2A242D] dark:bg-[#171419] dark:text-zinc-400 dark:hover:border-[#E57BA3] dark:hover:text-[#E57BA3]"
          >
            Back to top
            <FaArrowUp className="transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="group flex items-center gap-2 text-xs font-semibold text-[#6B6268] transition hover:text-[#2D2530] dark:text-zinc-400 dark:hover:text-white"
    >
      <span className="h-px w-0 bg-[#9F3F67] transition-all duration-300 group-hover:w-3 dark:bg-[#E57BA3]" />
      {children}
    </Link>
  );
}

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EBC9D7] bg-white text-xs text-[#2D2530] transition hover:-translate-y-0.5 hover:border-[#9F3F67] hover:bg-[#9F3F67] hover:text-white dark:border-[#2A242D] dark:bg-[#171419] dark:text-zinc-300 dark:hover:border-[#E57BA3] dark:hover:bg-[#E57BA3] dark:hover:text-[#0E0C0F]"
    >
      {children}
    </a>
  );
}

export default Footer;