import { useEffect, useRef } from "react";

const projects = [
  {
    title: "AI Medical Report Analyzer",
    year: "2025", type: "College Project",
    desc: "Web application to upload medical reports and generate simplified AI summaries. Converts complex medical data into easy-to-understand notes with a clean slide-style UI.",
    tags: ["React", "AI", "HTML", "CSS"],
    icon: "🏥",
    color: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-500/20",
  },
  {
    title: "AI Network Traffic Analyzer & Phishing Detector",
    year: "2026", type: "College Project",
    desc: "Web-based security tool to analyze URLs/domains with SSL checking, risk scoring, and phishing detection. Displays results using graphical reports.",
    tags: ["JavaScript", "Security", "Node.js", "Charts"],
    icon: "🔐",
    color: "from-purple-500/20 to-pink-500/20",
    border: "border-purple-500/20",
  },
  {
    title: "AI Tool Hub",
    year: "2026", type: "Personal Project",
    desc: "Centralized platform providing multiple AI tools in one place, eliminating the need to visit different websites. Focused on user-friendly interface and seamless navigation.",
    tags: ["React", "Tailwind CSS", "API", "UX"],
    icon: "🤖",
    color: "from-red-500/20 to-orange-500/20",
    border: "border-red-500/20",
  },
];

export default function Projects() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-28 theme-surface relative overflow-hidden">
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-red-500/5 rounded-full blur-3xl -translate-x-1/2" />

      <div ref={ref} className="section-animate max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium mb-4">
            What I've Built
          </div>
          <h2 className="text-4xl font-bold theme-text">
            My <span className="gradient-text">Projects</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((p) => (
            <div key={p.title} className={`glass rounded-3xl p-7 card-3d border ${p.border} hover:border-red-500/40 transition-all duration-400 flex flex-col`}>
              <div className="flex items-center justify-between mb-5">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center text-2xl`}>
                  {p.icon}
                </div>
                <div className="text-right">
                  <div className="text-xs theme-faint">{p.type}</div>
                  <div className="text-sm font-semibold text-red-400">{p.year}</div>
                </div>
              </div>
              <h3 className="theme-text font-bold text-lg mb-3 leading-snug">{p.title}</h3>
              <p className="theme-muted text-sm leading-relaxed flex-1">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mt-5">
                {p.tags.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full glass theme-muted text-xs border-white/10">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
