import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="theme-bg border-t border-[var(--border-color)] py-10 transition-colors duration-400">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <Link to="/" className="text-xl font-bold">
            <span className="gradient-text">A</span>
            <span className="theme-text">NAND</span>
          </Link>
          <p className="theme-faint text-sm mt-1">Frontend Developer @ Web Matrix</p>
        </div>

        <div className="flex gap-6 text-sm theme-faint">
          <a href="/#about" className="hover:text-red-400 transition-colors">About</a>
          <a href="/#skills" className="hover:text-red-400 transition-colors">Skills</a>
          <a href="/#projects" className="hover:text-red-400 transition-colors">Projects</a>
          <Link to="/education" className="hover:text-red-400 transition-colors">Education</Link>
          <a href="/#contact" className="hover:text-red-400 transition-colors">Contact</a>
        </div>

        <p className="theme-faint text-sm">© 2026 Anand Yadav. All rights reserved.</p>
      </div>
    </footer>
  );
}
