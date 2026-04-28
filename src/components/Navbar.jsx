import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const links = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Education", href: "/education" },
  { label: "Contact", href: "/#contact" },
];

const themeIcons = {
  dark: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" />
    </svg>
  ),
  light: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2a1 1 0 011 1v1a1 1 0 01-2 0V3a1 1 0 011-1zm0 15a1 1 0 011 1v1a1 1 0 01-2 0v-1a1 1 0 011-1zm9-6a1 1 0 010 2h-1a1 1 0 010-2h1zM4 12a1 1 0 010 2H3a1 1 0 010-2h1zm14.95-6.36a1 1 0 010 1.41l-.71.71a1 1 0 01-1.41-1.41l.71-.71a1 1 0 011.41 0zM6.34 17.66a1 1 0 010 1.41l-.71.71a1 1 0 01-1.41-1.41l.71-.71a1 1 0 011.41 0zm12.02 0l.71.71a1 1 0 01-1.41 1.41l-.71-.71a1 1 0 011.41-1.41zM5.64 5.64l.71.71A1 1 0 014.93 7.76l-.71-.71a1 1 0 011.41-1.41zM12 7a5 5 0 110 10A5 5 0 0112 7z" />
    </svg>
  ),
  system: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
};

const themeLabels = { dark: "Dark", light: "Light", system: "Auto" };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, cycle } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass shadow-lg shadow-red-500/10 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-wider">
          <span className="gradient-text">A</span>
          <span className="theme-text">NAND</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 items-center">
          {links.map((l) =>
            l.href.startsWith("/education") ? (
              <Link
                key={l.label}
                to={l.href}
                className={`text-sm font-medium transition-colors duration-300 hover:text-red-400 ${
                  location.pathname === "/education" ? "text-red-400" : "theme-muted"
                }`}
              >
                {l.label}
              </Link>
            ) : (
              <a
                key={l.label}
                href={l.href}
                className="text-sm font-medium theme-muted hover:text-red-400 transition-colors duration-300"
              >
                {l.label}
              </a>
            )
          )}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            onClick={cycle}
            title={`Switch theme (current: ${themeLabels[theme]})`}
            className="flex items-center gap-1.5 px-3 py-2 rounded-full glass theme-muted hover:text-red-400 hover:border-red-500/40 transition-all duration-300 text-xs font-medium"
          >
            {themeIcons[theme]}
            <span>{themeLabels[theme]}</span>
          </button>

          {/* Resume */}
          <a
            href="/resume.pdf"
            download="Anand_Yadav_Resume.pdf"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-red-500 text-white text-sm font-semibold hover:bg-red-600 hover:scale-105 transition-all duration-300 glow-red"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Resume
          </a>
        </div>

        {/* Mobile: theme + hamburger */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={cycle}
            className="p-2 glass rounded-full theme-muted hover:text-red-400 transition-all duration-300"
            aria-label="Toggle theme"
          >
            {themeIcons[theme]}
          </button>
          <button
            className="theme-text"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden glass mt-2 mx-4 rounded-2xl p-6 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="theme-muted hover:text-red-400 transition-colors font-medium"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            download="Anand_Yadav_Resume.pdf"
            className="mt-2 text-center px-5 py-2 rounded-full bg-red-500 text-white font-semibold"
          >
            Resume
          </a>
        </div>
      )}
    </nav>
  );
}
