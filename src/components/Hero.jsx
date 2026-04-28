import { useEffect, useRef } from "react";
import heroImg from "../assets/Image 1.webp";

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/anand-yadav-0709432a8/",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/ananddyadav270",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:ananddyadav270@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "Phone",
    href: "tel:8692090045",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
];

export default function Hero() {
  const imgRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!imgRef.current) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20;
      const y = (e.clientY / innerHeight - 0.5) * -20;
      imgRef.current.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${y}deg) scale(1.03)`;
    };
    const handleLeave = () => {
      if (imgRef.current)
        imgRef.current.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)";
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden theme-bg">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(239,68,68,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(239,68,68,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-600/8 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center pt-24 pb-12">
        {/* Text */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-red-400 font-medium">
            <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
            Available for opportunities
          </div>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight theme-text">
            Hello, I'm{" "}
            <span className="gradient-text glow-text block mt-1">Anand Yadav</span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold theme-muted">
            Frontend Developer &{" "}
            <span className="text-red-400">UI/UX Enthusiast</span>
          </h2>

          <p className="theme-muted max-w-lg leading-relaxed">
            Motivated Computer Science student passionate about building modern,
            responsive web applications. Specializing in React, Tailwind CSS, and
            delivering client-ready digital solutions at{" "}
            <span className="text-red-400 font-medium">Web Matrix</span>.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a href="/#contact" className="px-7 py-3 rounded-full bg-red-500 text-white font-semibold hover:bg-red-600 hover:scale-105 transition-all duration-300 glow-red">
              Hire Me
            </a>
            <a href="/#projects" className="px-7 py-3 rounded-full glass theme-text font-semibold hover:border-red-500/50 hover:scale-105 transition-all duration-300">
              View Projects
            </a>
          </div>

          <div className="flex gap-4 pt-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="p-3 glass rounded-full theme-muted hover:text-red-400 hover:scale-110 hover:border-red-500/40 transition-all duration-300"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Image with 3D tilt */}
        <div className="flex justify-center items-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full border-2 border-red-500/20 scale-110 animate-tilt" />
            <div className="absolute inset-0 rounded-full border border-red-500/10 scale-125 animate-tilt" style={{ animationDelay: "1s" }} />
            <div ref={imgRef} className="relative transition-transform duration-200 ease-out" style={{ transformStyle: "preserve-3d" }}>
              <img
                src={heroImg}
                alt="Anand Yadav"
                className="w-72 md:w-[380px] rounded-3xl object-cover animate-float"
                style={{ boxShadow: "0 0 40px rgba(239,68,68,0.3), 0 0 80px rgba(239,68,68,0.1)" }}
              />
              <div className="absolute -bottom-4 -left-4 glass px-4 py-2 rounded-2xl text-sm font-semibold theme-text">
                🏆 Gold Medalist
              </div>
              <div className="absolute -top-4 -right-4 glass px-4 py-2 rounded-2xl text-sm font-semibold theme-text">
                ⚡ Frontend Dev
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 theme-faint text-xs animate-bounce">
        <span>Scroll</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
