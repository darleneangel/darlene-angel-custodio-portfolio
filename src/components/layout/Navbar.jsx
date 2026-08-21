import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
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
            className={`relative rounded-full border px-4 py-2.5 transition-all duration-300 ${
              scrolled
                ? "border-zinc-200/80 bg-white/70 shadow-lg shadow-zinc-900/5 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/70 dark:shadow-black/40"
                : "border-zinc-200/50 bg-white/50 backdrop-blur-sm dark:border-zinc-800/50 dark:bg-zinc-950/50"
            }`}
          >
            <div className="flex items-center justify-between">
              {/* Brand / Logo */}
              <NavLink
                to="/"
                className="group relative flex items-center gap-3.5 pl-1"
              >
                <div className="relative">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-zinc-900 via-zinc-800 to-zinc-700 text-xs font-black tracking-wider text-white shadow-md transition-all duration-300 group-hover:scale-105 group-hover:shadow-indigo-500/20 dark:from-white dark:via-zinc-100 dark:to-zinc-300 dark:text-zinc-950">
                    DC
                  </div>
                  {/* Status Indicator Dot */}
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-zinc-950"></span>
                  </span>
                </div>

                <div className="hidden sm:block">
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-bold tracking-tight text-zinc-900 dark:text-white">
                      Darlene Custodio
                    </p>
                  </div>
                  <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    IT Graduate
                  </p>
                </div>
              </NavLink>

              {/* Floating Pill Desktop Navigation */}
              <div className="hidden items-center rounded-full border border-zinc-200/60 bg-zinc-100/60 p-1 backdrop-blur-md md:flex dark:border-zinc-800/60 dark:bg-zinc-900/60">
                {navigation.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `relative rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white"
                          : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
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
                  className="group relative flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200/80 bg-white/80 text-zinc-700 shadow-sm transition-all duration-300 hover:scale-105 hover:bg-zinc-100 dark:border-zinc-800/80 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  {theme === "dark" ? (
                    <HiSun className="text-base text-amber-400 transition-transform duration-300 group-hover:rotate-45" />
                  ) : (
                    <HiMoon className="text-base text-indigo-600 transition-transform duration-300 group-hover:-rotate-12" />
                  )}
                </button>

                {/* CTA Call to Action */}
                <NavLink
                  to="/contact"
                  className="group hidden items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white shadow-md transition-all duration-300 hover:bg-zinc-800 hover:shadow-lg sm:flex dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  <span>Let's Talk</span>
                  <HiArrowUpRight className="text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </NavLink>

                {/* Mobile Hamburger Button */}
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  aria-label="Toggle navigation menu"
                  aria-expanded={isOpen}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200/80 bg-white/80 text-zinc-700 md:hidden dark:border-zinc-800/80 dark:bg-zinc-900/80 dark:text-zinc-300"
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
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {/* Backdrop overlay */}
        <div
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 bg-zinc-950/40 backdrop-blur-md transition-opacity duration-300"
        />

        {/* Floating Menu Overlay */}
        <div
          className={`absolute inset-x-4 top-20 rounded-3xl border border-zinc-200/80 bg-white/95 p-6 shadow-2xl backdrop-blur-xl transition-all duration-300 dark:border-zinc-800/80 dark:bg-zinc-950/95 ${
            isOpen ? "translate-y-0 scale-100 opacity-100" : "-translate-y-4 scale-95 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1.5">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                      : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
                  }`
                }
              >
                <span>{item.name}</span>
                <HiSparkles className="text-xs opacity-40" />
              </NavLink>
            ))}
          </div>

          <div className="mt-6 border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
            <NavLink
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 rounded-2xl bg-zinc-950 py-3.5 text-sm font-semibold text-white shadow-lg dark:bg-white dark:text-zinc-950"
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