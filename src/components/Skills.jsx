import { useEffect, useRef } from "react";

const skillGroups = [
  { category: "Languages", icon: "💻", skills: ["JavaScript", "Python", "HTML5", "CSS3"] },
  { category: "Frameworks & Libraries", icon: "⚛️", skills: ["React", "Tailwind CSS", "Node.js", "Express.js"] },
  { category: "Database & Tools", icon: "🛠️", skills: ["MongoDB", "Git & GitHub", "Figma", "Canva"] },
  { category: "Platforms", icon: "🚀", skills: ["VS Code", "Chrome DevTools", "Netlify", "Vercel"] },
];

export default function Skills() {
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
    <section id="skills" className="py-28 theme-surface relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-500/5 rounded-full blur-3xl" />

      <div ref={ref} className="section-animate max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium mb-4">
            What I Know
          </div>
          <h2 className="text-4xl font-bold theme-text">
            My <span className="gradient-text">Skills</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group) => (
            <div key={group.category} className="glass rounded-2xl p-6 card-3d hover:border-red-500/30 transition-all duration-300">
              <div className="text-3xl mb-3">{group.icon}</div>
              <h3 className="theme-text font-semibold mb-4 text-sm">{group.category}</h3>
              <div className="space-y-2">
                {group.skills.map((skill) => (
                  <div key={skill} className="flex items-center gap-2 theme-muted text-sm hover:text-red-400 transition-colors duration-200">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 glass rounded-2xl p-6 border border-yellow-500/20 bg-yellow-500/5 flex flex-col md:flex-row items-center gap-4">
          <div className="text-4xl">🏆</div>
          <div>
            <h3 className="theme-text font-bold text-lg">Gold Medal — Website Development Competition</h3>
            <p className="theme-muted text-sm mt-1">
              Awarded for designing and developing a fully functional college website. Recognized for strong UI/UX design, creativity, and technical implementation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
