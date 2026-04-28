import { useEffect, useRef } from "react";

const responsibilities = [
  "Developed responsive and dynamic web applications using HTML, CSS, JavaScript, and React",
  "Built reusable UI components and improved overall user experience",
  "Converted design concepts into interactive, user-friendly web interfaces",
  "Collaborated with team members to deliver client projects efficiently",
  "Optimized performance, responsiveness, and cross-browser compatibility",
  "Managed social media presence and improved engagement",
  "Communicated with clients to understand requirements and deliver customized solutions",
  "Demonstrated strong communication and persuasion skills",
];

export default function Experience() {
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
    <section id="experience" className="py-28 theme-bg relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl" />

      <div ref={ref} className="section-animate max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium mb-4">
            Work History
          </div>
          <h2 className="text-4xl font-bold theme-text">
            My <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-red-500 via-red-500/50 to-transparent rounded-full" />

          <div className="ml-8 glass rounded-3xl p-8 md:p-10 hover:border-red-500/30 transition-all duration-500">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center text-red-400 font-bold text-lg">
                  W
                </div>
                <div>
                  <h3 className="text-xl font-bold theme-text">Frontend Developer</h3>
                  <p className="text-red-400 font-medium text-sm">Web Matrix Startup — Thane</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 glass rounded-full text-sm theme-muted self-start md:self-auto">
                <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                2025 – 2026
              </div>
            </div>

            <p className="theme-muted text-sm leading-relaxed mb-8 pl-4 border-l border-red-500/30">
              Web Matrix is a growing startup focused on providing web development and digital solutions.
              It specializes in designing and developing responsive, user-friendly websites using modern
              technologies and delivering customized solutions to clients.
            </p>

            <div>
              <h4 className="theme-text font-semibold mb-4 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center">
                  <span className="w-2 h-2 bg-red-500 rounded-full" />
                </span>
                Responsibilities & Achievements
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {responsibilities.map((r, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-red-500/5 transition-colors duration-200">
                    <svg className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="theme-muted text-sm leading-relaxed">{r}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {["React", "HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Git"].map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
