import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  HiMenuAlt3,
  HiX,
  HiSun,
  HiMoon,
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
  const { theme, toggleTheme } = useTheme();

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
          <nav className="rounded-2xl border border-zinc-200/70 bg-white/80 px-4 py-3 shadow-lg shadow-zinc-900/5 backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80 dark:shadow-black/20">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <NavLink
                to="/"
                onClick={closeMenu}
                className="group flex items-center gap-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-950 text-sm font-bold text-white transition-transform duration-300 group-hover:rotate-3 dark:bg-white dark:text-zinc-950">
                  DC
                </div>

                <div className="hidden sm:block">
                  <p className="text-sm font-bold tracking-tight text-zinc-950 dark:text-white">
                    Darlene Custodio
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    IT Graduate
                  </p>
                </div>
              </NavLink>

              {/* Desktop Navigation */}
              <div className="hidden items-center gap-1 md:flex">
                {navigation.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                        isActive
                          ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                          : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}
              </div>

              {/* Right Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                >
                  {theme === "dark" ? (
                    <HiSun className="text-lg" />
                  ) : (
                    <HiMoon className="text-lg" />
                  )}
                </button>

                <NavLink
                  to="/contact"
                  className="hidden items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-zinc-800 sm:flex dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  Let's Talk
                  <HiArrowUpRight />
                </NavLink>

                {/* Mobile Button */}
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  aria-label="Toggle navigation menu"
                  aria-expanded={isOpen}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 text-zinc-700 md:hidden dark:border-zinc-800 dark:text-zinc-300"
                >
                  {isOpen ? (
                    <HiX className="text-xl" />
                  ) : (
                    <HiMenuAlt3 className="text-xl" />
                  )}
                </button>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          onClick={closeMenu}
          className={`absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          className={`absolute right-0 top-0 h-full w-[85%] max-w-sm border-l border-zinc-200 bg-white px-6 pb-8 pt-24 shadow-2xl transition-transform duration-300 dark:border-zinc-800 dark:bg-zinc-950 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col gap-2">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded-2xl px-5 py-4 text-base font-medium transition ${
                    isActive
                      ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                      : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-zinc-800">
            <NavLink
              to="/contact"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-2xl bg-zinc-950 px-5 py-4 font-semibold text-white dark:bg-white dark:text-zinc-950"
            >
              Let's Talk
              <HiArrowUpRight />
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;