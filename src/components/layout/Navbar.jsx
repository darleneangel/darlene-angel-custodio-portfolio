// src/components/layout/Navbar.jsx

import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import portrait from "../../assets/profile/portrait.jpg";
import {
  HiMenuAlt3,
  HiX,
  HiSun,
  HiMoon,
  HiSparkles,
} from "react-icons/hi";
import { HiArrowUpRight } from "react-icons/hi2";
import { useTheme } from "../../context/ThemeContext";

const navigation = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Certifications", path: "/certifications" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  // Track scroll position for subtle UI adjustments
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 transition-all duration-300">
        <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
          <nav
            className={`relative rounded-full border px-4 py-2 transition-all duration-300 ${
              scrolled
                ? "border-[#EBC9D7]/90 bg-white/85 shadow-lg shadow-[#2D2530]/5 backdrop-blur-md dark:border-[#2A242D] dark:bg-[#0E0C0F]/85 dark:shadow-black/40"
                : "border-[#EBC9D7]/60 bg-white/65 backdrop-blur-sm dark:border-[#2A242D]/60 dark:bg-[#0E0C0F]/60"
            }`}
          >
            <div className="flex items-center justify-between">
              {/* Brand / Logo */}
              <NavLink
                to="/"
                className="group relative flex items-center gap-3 pl-1"
              >
                <div className="relative">
                  <img
                    src={portrait}
                    alt="Darlene Angel Custodio"
                    className="h-9 w-9 rounded-full border border-[#EBC9D7] object-cover object-top transition-transform duration-300 group-hover:scale-105 dark:border-[#3F3542]"
                  />
                  {/* Status Indicator Dot */}
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-[#0E0C0F]"></span>
                  </span>
                </div>

                <div className="hidden sm:block">
                  <p className="text-sm font-black tracking-tight text-[#2D2530] dark:text-white">
                    Darlene Custodio
                  </p>
                  <p className="text-[10px] font-semibold text-[#9F3F67] dark:text-[#E57BA3]">
                    BSIT Student
                  </p>
                </div>
              </NavLink>

              {/* Floating Pill Desktop Navigation */}
              <div className="hidden items-center rounded-full border border-[#EBC9D7]/60 bg-[#FDF0F5]/80 p-1 backdrop-blur-md md:flex dark:border-[#2A242D] dark:bg-[#171419]/80">
                {navigation.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `relative rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-200 ${
                        isActive
                          ? "bg-white text-[#9F3F67] shadow-sm dark:bg-[#231B24] dark:text-[#E57BA3]"
                          : "text-[#6B6268] hover:text-[#2D2530] dark:text-zinc-400 dark:hover:text-white"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                {/* Theme Toggle Button */}
                <button
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  className="group relative flex h-9 w-9 items-center justify-center rounded-full border border-[#EBC9D7]/80 bg-white/80 text-[#2D2530] shadow-sm transition-all duration-300 hover:scale-105 hover:bg-[#FDF0F5] dark:border-[#2A242D] dark:bg-[#171419] dark:text-zinc-300 dark:hover:bg-[#231B24]"
                >
                  {theme === "dark" ? (
                    <HiSun className="text-base text-amber-400 transition-transform duration-300 group-hover:rotate-45" />
                  ) : (
                    <HiMoon className="text-base text-[#9F3F67] transition-transform duration-300 group-hover:-rotate-12" />
                  )}
                </button>

                {/* CTA Button */}
                <NavLink
                  to="/contact"
                  className="group hidden items-center gap-1.5 rounded-full bg-[#2D2530] px-4 py-2 text-xs font-bold text-white shadow-sm transition-all duration-300 hover:bg-[#9F3F67] hover:shadow-md sm:flex dark:bg-[#E57BA3] dark:text-[#0E0C0F] dark:hover:bg-white"
                >
                  <span>Let's Talk</span>
                  <HiArrowUpRight className="text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </NavLink>

                {/* Mobile Hamburger Button */}
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  aria-label="Toggle navigation menu"
                  aria-expanded={isOpen}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EBC9D7]/80 bg-white/80 text-[#2D2530] md:hidden dark:border-[#2A242D] dark:bg-[#171419] dark:text-zinc-300"
                >
                  {isOpen ? (
                    <HiX className="text-lg" />
                  ) : (
                    <HiMenuAlt3 className="text-lg" />
                  )}
                </button>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Floating Glass Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300 md:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        {/* Backdrop overlay */}
        <div
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 bg-[#0E0C0F]/45 backdrop-blur-md transition-opacity duration-300"
        />

        {/* Floating Menu Overlay */}
        <div
          className={`absolute inset-x-4 top-20 rounded-3xl border border-[#EBC9D7] bg-white/95 p-5 shadow-2xl backdrop-blur-xl transition-all duration-300 dark:border-[#2A242D] dark:bg-[#171419]/95 ${
            isOpen
              ? "translate-y-0 scale-100 opacity-100"
              : "-translate-y-4 scale-95 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1.5">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-bold transition-all ${
                    isActive
                      ? "bg-[#2D2530] text-white dark:bg-[#E57BA3] dark:text-[#0E0C0F]"
                      : "text-[#6B6268] hover:bg-[#FDF0F5] hover:text-[#2D2530] dark:text-zinc-400 dark:hover:bg-[#231B24] dark:hover:text-white"
                  }`
                }
              >
                <span>{item.name}</span>
                <HiSparkles className="text-xs opacity-50" />
              </NavLink>
            ))}
          </div>

          <div className="mt-5 border-t border-[#EBC9D7]/70 pt-4 dark:border-[#2A242D]">
            <NavLink
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#9F3F67] py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#C85C88] dark:bg-[#E57BA3] dark:text-[#0E0C0F]"
            >
              <span>Let's Talk</span>
              <HiArrowUpRight className="text-base" />
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;