import { useEffect, useRef } from "react";
import aboutImg from "../assets/Image 2.jpg";

const stats = [
  { value: "3+", label: "Projects Built" },
  { value: "1+", label: "Years Experience" },
  { value: "🥇", label: "Gold Medal" },
  { value: "CS", label: "B.Sc Student" },
];

const tags = ["Frontend Dev", "React", "Node.js", "Problem Solving", "UI/UX"];

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add("visible"); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-28 theme-bg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl" />

      <div ref={ref} className="section-animate max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="flex justify-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-br from-red-500 to-orange-500 rounded-3xl blur opacity-30 group-hover:opacity-60 transition duration-500" />
            <img
              src={aboutImg}
              alt="Anand Yadav"
              className="relative w-72 md:w-[320px] rounded-3xl object-cover card-3d"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="inline-block px-4 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium">
            Who I Am
          </div>
          <h2 className="text-4xl font-bold theme-text">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="theme-muted leading-relaxed">
            I'm <span className="theme-text font-semibold">Anand Dilip Yadav</span>, a Computer Science
            student at Satish Pradhan Dnyanasadhana College, Thane. I'm passionate about building
            modern, responsive web applications and delivering real-world digital solutions.
          </p>
          <p className="theme-muted leading-relaxed">
            Currently working as a <span className="text-red-400 font-medium">Frontend Developer</span> at{" "}
            <span className="theme-text font-medium">Web Matrix</span> — a growing startup focused on
            web development and digital solutions.
          </p>

          <div className="flex flex-wrap gap-3">
            {tags.map((t) => (
              <span key={t} className="px-4 py-2 glass rounded-full text-sm theme-muted hover:text-red-400 hover:border-red-500/40 transition-all duration-300 cursor-default">
                {t}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-4 gap-4 pt-4">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4 text-center hover:border-red-500/30 transition-all duration-300">
                <div className="text-2xl font-bold gradient-text">{s.value}</div>
                <div className="text-xs theme-faint mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="flex gap-4 pt-2">
            <a href="/resume.pdf" download="Anand_Yadav_Resume.pdf" className="px-6 py-3 rounded-full bg-red-500 text-white font-semibold hover:bg-red-600 hover:scale-105 transition-all duration-300 text-sm">
              Download CV
            </a>
            <a href="/#contact" className="px-6 py-3 rounded-full glass theme-text font-semibold hover:border-red-500/50 transition-all duration-300 text-sm">
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
