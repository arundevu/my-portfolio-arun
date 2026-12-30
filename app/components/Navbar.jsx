'use client';

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  CloseIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from "./ui";

const navItems = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#services" },
  { label: "Projects", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const Navbar = ({ isDarkMode, setIsDarkMode }) => {
  const [isScroll, setIsScroll] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScroll(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-500 ${
          isScroll
            ? "border-line bg-canvas/88 backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <nav className="container-editorial flex h-[76px] items-center justify-between">
          <a href="#top" className="group flex items-baseline gap-1.5">
            <span className="font-display text-[26px] font-medium tracking-[0.04em] text-ink">
              Arun Devu
            </span>
            <span className="h-1 w-1 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150" />
          </a>

          <ul className="hidden items-center gap-8 lg:flex xl:gap-10">
            {navItems.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="nav-link">
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setIsDarkMode((prev) => !prev)}
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              {isDarkMode ? <SunIcon /> : <MoonIcon />}
            </button>

            <a
              href="#contact"
              className="hidden items-center gap-2 border border-ink px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white md:inline-flex"
            >
              Let&apos;s talk <ArrowUpRight />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center text-ink lg:hidden"
            >
              <MenuIcon />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`fixed inset-0 z-[70] transition-opacity duration-400 lg:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-ink/30 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 flex h-full w-[82%] max-w-sm flex-col bg-canvas px-8 py-7 shadow-2xl transition-transform duration-500 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-2xl tracking-[0.04em]">Arun Devu</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center border border-line text-ink"
            >
              <CloseIcon />
            </button>
          </div>

          <ul className="mt-14 flex flex-col">
            {navItems.map(({ label, href }, index) => (
              <li key={href} className="border-b border-line">
                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline gap-4 py-5 font-display text-3xl font-light text-ink transition-colors hover:text-accent"
                >
                  <span className="font-sans text-[10px] tracking-[0.2em] text-accent">
                    0{index + 1}
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-auto border-t border-line pt-6 text-[11px] uppercase tracking-[0.2em] text-muted">
            Chennai, India · Available for opportunities
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
