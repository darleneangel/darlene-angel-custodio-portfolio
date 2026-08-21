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

function Footer() {
  const [copied, setCopied] = useState(false);

  const email = "angel.lustre2005@gmail.com";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy email:", error);
    }
  };

  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">

      {/* =====================================================
          DECORATIVE BACKGROUND
      ====================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Violet glow */}

        <div className="absolute -left-32 -top-32 h-72 w-72 rounded-full bg-violet-500/10 blur-[100px]" />

        {/* Fuchsia glow */}

        <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-[120px]" />

        {/* Cyan glow */}

        <div className="absolute left-[45%] top-[35%] h-40 w-40 rounded-full bg-cyan-400/5 blur-[90px]" />

        {/* Grid */}

        <div
          className="
            absolute
            inset-0
            opacity-[0.025]
            dark:opacity-[0.04]
            [background-image:radial-gradient(#000_1px,transparent_1px)]
            [background-size:24px_24px]
          "
        />

      </div>

      {/* =====================================================
          MAIN FOOTER
      ====================================================== */}

      <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8 lg:px-12">

        {/* =================================================
            TOP CTA
        ================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="
            relative
            overflow-hidden
            rounded-[2rem]
            bg-zinc-950
            p-7
            text-white
            sm:p-10
            lg:p-12
          "
        >

          {/* decorative gradient */}

          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="absolute -bottom-40 right-32 h-80 w-80 rounded-full bg-fuchsia-500/15 blur-3xl" />

          {/* decorative ring */}

          <div className="absolute -right-20 top-1/2 hidden h-72 w-72 -translate-y-1/2 rounded-full border border-white/5 sm:block" />

          <div className="absolute -right-10 top-1/2 hidden h-52 w-52 -translate-y-1/2 rounded-full border border-white/5 sm:block" />

          <div className="relative z-10 max-w-3xl">

            <div className="flex items-center gap-3">

              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />

              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-400">
                Open to opportunities
              </span>

            </div>

            <h2 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.04em] sm:text-5xl lg:text-6xl">

              Have an idea?

              <span className="block text-zinc-500">
                Let's build it.
              </span>

            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400">
              Whether it's a web application, a data-driven
              solution, or something completely experimental,
              I'd love to hear about it.
            </p>

            {/* CTA */}

            <div className="mt-7 flex flex-wrap gap-3">

              <Link
                to="/contact"
                className="
                  group
                  inline-flex
                  items-center
                  gap-3
                  rounded-full
                  bg-white
                  px-5
                  py-3
                  text-xs
                  font-black
                  text-zinc-950
                  transition
                  hover:-translate-y-1
                  hover:shadow-xl
                "
              >
                Let's talk

                <span className="transition-transform group-hover:translate-x-1">
                  <FaArrowRight />
                </span>

              </Link>

              <Link
                to="/projects"
                className="
                  inline-flex
                  items-center
                  rounded-full
                  border
                  border-white/15
                  px-5
                  py-3
                  text-xs
                  font-black
                  text-white
                  transition
                  hover:-translate-y-1
                  hover:bg-white/10
                "
              >
                View my work
              </Link>

            </div>

          </div>

          {/* huge background character */}

          <div className="pointer-events-none absolute -bottom-16 right-5 hidden select-none text-[12rem] font-black leading-none text-white/[0.025] lg:block">
            →
          </div>

        </motion.div>

        {/* =================================================
            FOOTER CONTENT
        ================================================== */}

        <div className="grid gap-12 py-14 md:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">

          {/* BRAND */}

          <div>

            <Link
              to="/"
              className="inline-block"
            >
              <span className="text-xl font-black tracking-tight">
                Darlene<span className="text-violet-500">.</span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-zinc-500">
              BSIT graduate building digital experiences
              across web development, data, and technology.
            </p>

            {/* availability */}

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900">

              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

              <span className="text-[9px] font-bold text-zinc-500">
                Available for opportunities
              </span>

            </div>

          </div>

          {/* NAVIGATION */}

          <div>

            <h3 className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-400">
              Explore
            </h3>

            <nav className="mt-5 flex flex-col items-start gap-3">

              <FooterLink to="/">
                Home
              </FooterLink>

              <FooterLink to="/about">
                About
              </FooterLink>

              <FooterLink to="/projects">
                Projects
              </FooterLink>

              <FooterLink to="/certifications">
                Certifications
              </FooterLink>

              <FooterLink to="/contact">
                Contact
              </FooterLink>

            </nav>

          </div>

          {/* FOCUS */}

          <div>

            <h3 className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-400">
              Focus
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-zinc-500">

              <span>
                Web Development
              </span>

              <span>
                Business Analysis
              </span>

              <span>
                Data Analysis
              </span>

              <span>
                System Design
              </span>

            </div>

          </div>

          {/* CONTACT */}

          <div>

            <h3 className="text-[9px] font-black uppercase tracking-[0.25em] text-zinc-400">
              Connect
            </h3>

            {/* Email */}

            <button
              onClick={copyEmail}
              className="
                group
                mt-5
                flex
                w-full
                items-center
                gap-3
                rounded-xl
                border
                border-slate-200
                bg-slate-50
                p-3
                text-left
                transition
                hover:border-violet-300
                hover:bg-violet-50
                dark:border-zinc-800
                dark:bg-zinc-900
                dark:hover:border-violet-500/40
                dark:hover:bg-violet-500/5
              "
            >

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-zinc-500 shadow-sm dark:bg-zinc-800">

                {copied ? (
                  <FaCheck className="text-emerald-500" />
                ) : (
                  <FaEnvelope />
                )}

              </span>

              <span className="min-w-0">

                <span className="block text-[9px] font-black uppercase tracking-widest text-zinc-400">
                  {copied ? "Copied!" : "Email"}
                </span>

                <span className="mt-0.5 block truncate text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  {email}
                </span>

              </span>

            </button>

            {/* Socials */}

            <div className="mt-4 flex gap-2">

              <SocialLink
                href="https://github.com/darleneangel"
                label="GitHub"
              >
                <FaGithub />
              </SocialLink>

              <SocialLink
                href="https://www.linkedin.com/in/darlene-custodio-13011b320/"
                label="LinkedIn"
              >
                <FaLinkedinIn />
              </SocialLink>

              <button
                onClick={copyEmail}
                aria-label="Copy email"
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-slate-200
                  text-zinc-500
                  transition
                  hover:-translate-y-1
                  hover:border-violet-400
                  hover:bg-violet-500
                  hover:text-white
                  dark:border-zinc-800
                "
              >
                <FaEnvelope className="text-xs" />
              </button>

            </div>

          </div>

        </div>

        {/* =================================================
            BOTTOM BAR
        ================================================== */}

        <div className="flex flex-col gap-5 border-t border-slate-200 pt-6 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex flex-col gap-1">

            <p className="text-[10px] font-bold text-zinc-400">
              © {new Date().getFullYear()} Darlene Angel L. Custodio
            </p>

            <p className="text-[9px] text-zinc-500">
              Designed & built with React + Tailwind CSS.
            </p>

          </div>

          {/* back to top */}

          <button
            onClick={goToTop}
            className="
              group
              flex
              w-fit
              items-center
              gap-3
              rounded-full
              border
              border-slate-200
              px-4
              py-2.5
              text-[9px]
              font-black
              uppercase
              tracking-widest
              text-zinc-500
              transition
              hover:-translate-y-1
              hover:border-violet-400
              hover:text-violet-500
              dark:border-zinc-800
            "
          >

            Back to top

            <span className="transition-transform group-hover:-translate-y-1">
              <FaArrowUp />
            </span>

          </button>

        </div>

      </div>

    </footer>
  );
}

/* =========================================================
   SMALL COMPONENTS
========================================================= */

function FooterLink({
  to,
  children,
}) {
  return (
    <Link
      to={to}
      className="
        group
        flex
        items-center
        gap-2
        text-sm
        font-semibold
        text-zinc-500
        transition
        hover:text-zinc-950
        dark:hover:text-white
      "
    >

      <span className="h-px w-0 bg-violet-500 transition-all duration-300 group-hover:w-3" />

      {children}

    </Link>
  );
}

function SocialLink({
  href,
  label,
  children,
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-xl
        border
        border-slate-200
        text-zinc-500
        transition
        hover:-translate-y-1
        hover:border-violet-400
        hover:bg-violet-500
        hover:text-white
        dark:border-zinc-800
      "
    >
      {children}
    </a>
  );
}

export default Footer;