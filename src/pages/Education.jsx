import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const education = [
  {
    degree: "Bachelor of Computer Science",
    institution: "Satish Pradhan Dnyanasadhana College",
    location: "Thane",
    period: "2023 – 2026",
    status: "Pursuing",
    icon: "🎓",
    color: "from-red-500/20 to-orange-500/20",
    border: "border-red-500/30",
    highlights: [
      "Core subjects: Data Structures, Algorithms, DBMS, OS, Web Technologies",
      "Active participant in technical competitions",
      "Gold Medal — Website Development Competition",
      "Hands-on projects in AI and Web Development",
    ],
  },
  {
    degree: "12th HSC",
    institution: "Satish Pradhan Dnyanasadhana College",
    location: "Thane",
    period: "2021 – 2023",
    status: "Completed",
    icon: "📚",
    color: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-500/30",
    highlights: [
      "Science stream with Computer Science",
      "Strong foundation in Mathematics and Physics",
      "Developed early interest in programming and technology",
    ],
  },
  {
    degree: "10th SSC",
    institution: "Gyanodaya B.Ed & D.Ed College",
    location: "Thane",
    period: "2020 – 2021",
    status: "Completed",
    icon: "🏫",
    color: "from-purple-500/20 to-pink-500/20",
    border: "border-purple-500/30",
    highlights: [
      "Completed secondary education with distinction",
      "Participated in school-level science exhibitions",
      "Built foundational academic skills",
    ],
  },
];

export default function Education() {
  const ref = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add("visible"); },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="min-h-screen theme-bg pt-32 pb-24 relative overflow-hidden">
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-500/8 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-600/5 rounded-full blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(239,68,68,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(239,68,68,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div ref={ref} className="section-animate max-w-5xl mx-auto px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm theme-faint mb-10">
          <Link to="/" className="hover:text-red-400 transition-colors">Home</Link>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-red-400">Education</span>
        </div>

        <div className="text-center mb-20">
          <div className="inline-block px-4 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium mb-4">
            Academic Journey
          </div>
          <h1 className="text-5xl font-bold theme-text mb-4">
            My <span className="gradient-text">Education</span>
          </h1>
          <p className="theme-muted max-w-lg mx-auto">
            A strong academic foundation combined with hands-on technical experience and real-world project work.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-red-500 via-red-500/30 to-transparent -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {education.map((edu, i) => (
              <div key={edu.degree} className={`relative flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-center`}>
                <div className="w-full md:w-[calc(50%-2rem)]">
                  <div className={`glass rounded-3xl p-7 card-3d border ${edu.border} hover:border-red-500/50 transition-all duration-500`}>
                    <div className="flex items-start justify-between mb-5">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${edu.color} flex items-center justify-center text-2xl`}>
                        {edu.icon}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${edu.status === "Pursuing" ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-gray-500/10 theme-faint border border-gray-500/20"}`}>
                        {edu.status}
                      </span>
                    </div>

                    <h3 className="theme-text font-bold text-xl mb-1">{edu.degree}</h3>
                    <p className="text-red-400 font-medium text-sm mb-1">{edu.institution}</p>
                    <div className="flex items-center gap-3 theme-faint text-xs mb-5">
                      <span className="flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                        {edu.location}
                      </span>
                      <span>•</span>
                      <span>{edu.period}</span>
                    </div>

                    <div className="space-y-2">
                      {edu.highlights.map((h, j) => (
                        <div key={j} className="flex items-start gap-2 theme-muted text-sm">
                          <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 flex-shrink-0" />
                          {h}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="hidden md:flex w-4 h-4 rounded-full bg-red-500 border-4 border-[var(--bg-base)] z-10 flex-shrink-0 glow-red" />
                <div className="hidden md:block w-[calc(50%-2rem)]" />
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-20">
          <Link to="/" className="inline-flex items-center gap-2 px-7 py-3 rounded-full glass theme-text font-semibold hover:border-red-500/50 hover:scale-105 transition-all duration-300">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
