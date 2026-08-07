import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./_precision.css";

const PROJECTS = [
  {
    id: "01",
    title: "Compass",
    year: "2024",
    role: "Lead Design",
    image: "/__mockup/images/precision-hero.jpg",
    span: "col-span-12 md:col-span-8",
    height: "h-[50vh] md:h-[75vh]",
  },
  {
    id: "02",
    title: "Meridian",
    year: "2023",
    role: "Product & System",
    image: "/__mockup/images/meridian.jpg",
    span: "col-span-12 md:col-span-4",
    height: "h-[50vh] md:h-[75vh]",
  },
  {
    id: "03",
    title: "Atlas",
    year: "2022",
    role: "Interaction",
    image: "/__mockup/images/atlas.jpg",
    span: "col-span-12 md:col-span-12",
    height: "h-[50vh] md:h-[65vh]",
  }
];

export default function PrecisionStudio() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const heroText = "I design products that feel inevitable.";
  const words = heroText.split(" ");

  return (
    <div className="precision-theme precision-bg min-h-screen selection:bg-[var(--accent)] selection:text-white pb-0">
      <div className="noise-overlay" />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 p-6 md:p-8 flex justify-between items-center mix-blend-difference z-40 text-xs md:text-sm tracking-widest uppercase">
        <div className="font-medium text-white">Alex Chen</div>
        <div className="hidden md:flex gap-12 text-[#888]">
          <a href="#work" className="hover:text-white transition-colors">Work</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
        <div className="text-[#888]">Available 2025</div>
      </nav>

      {/* Hero */}
      <header className="min-h-[85vh] flex flex-col justify-end px-6 md:px-8 pb-16 pt-32 relative">
        <div className="max-w-[1400px] mx-auto w-full">
          {/* Tagline */}
          <h1 className="font-display text-[12vw] md:text-[8vw] lg:text-[110px] leading-[0.95] tracking-tight mb-16 md:mb-24 flex flex-wrap gap-x-4 gap-y-2 md:gap-x-6 lg:gap-x-8">
            {words.map((word, i) => (
              <div key={i} className="overflow-hidden pb-2">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={mounted ? { y: 0 } : { y: "100%" }}
                  transition={{
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                    delay: i * 0.05 + 0.1,
                  }}
                  className="inline-block text-[var(--text-primary)]"
                >
                  {word}
                </motion.span>
              </div>
            ))}
          </h1>

          {/* Stark horizontal rule */}
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={mounted ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-px bg-[var(--border-color)] origin-left mb-8"
          />

          {/* Name / Role */}
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 text-sm text-[var(--text-secondary)]">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <p className="uppercase tracking-widest text-[var(--text-primary)] mb-2 font-medium">Alex Chen</p>
              <p>Principal Product Designer</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="md:text-right"
            >
              <p className="mb-2">Based in San Francisco</p>
              <p>Working Globally</p>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Work Grid */}
      <section id="work" className="px-6 md:px-8 py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-12 gap-y-16 md:gap-x-8 md:gap-y-24">
            {PROJECTS.map((project, i) => (
              <motion.div 
                key={project.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`${project.span} flex flex-col group`}
              >
                <div className="flex items-baseline gap-4 mb-5 text-xs md:text-sm uppercase tracking-widest font-medium">
                  <span className="text-[var(--accent)]">{project.id}</span>
                  <span className="text-[var(--text-primary)]">{project.title}</span>
                  <div className="h-px bg-[var(--border-color)] flex-grow opacity-50 transition-colors group-hover:bg-[var(--accent)] group-hover:opacity-30"></div>
                  <span className="text-[var(--text-secondary)]">{project.year}</span>
                </div>
                
                <div className={`w-full ${project.height} card-hover-target bg-[#111]`}>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover hover-monochrome"
                  />
                  {/* Overlay text on hover */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 bg-gradient-to-t from-black/90 via-black/20 to-transparent">
                    <p className="font-display text-3xl mb-2 text-white">{project.title}</p>
                    <p className="text-[#aaa] text-sm uppercase tracking-wider">{project.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy / About Strip */}
      <section id="about" className="px-6 md:px-8 py-24 lg:py-40 border-t border-[var(--border-color)] bg-black/30">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
            <div className="md:col-span-3 text-xs md:text-sm uppercase tracking-widest text-[var(--text-secondary)] font-medium">
              Philosophy
            </div>
            <div className="md:col-span-9 lg:col-span-8">
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-[1.1] md:leading-[1.15] mb-16 text-[var(--text-primary)]">
                Great software should feel like a precision instrument. Not a toy, not a canvas, but a tool built with absolute intent.
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 text-[var(--text-secondary)] text-sm md:text-base leading-relaxed">
                <div className="space-y-6">
                  <p>
                    I spent the last decade designing systems for engineering-led organizations. My work focuses on reducing friction, increasing density, and establishing visual hierarchies that scale gracefully across complex applications.
                  </p>
                  <p>
                    I believe in the power of constraint. A limited palette, rigorous typographic scales, and uncompromising grids create experiences that are instantly understood and enduringly useful.
                  </p>
                </div>
                <div>
                  <ul className="space-y-8 border-l border-[var(--border-color)] pl-6 md:pl-8">
                    <li>
                      <span className="block text-[var(--text-primary)] mb-2 font-medium text-xs uppercase tracking-widest">Previous Experience</span>
                      Vercel, Linear, Figma
                    </li>
                    <li>
                      <span className="block text-[var(--text-primary)] mb-2 font-medium text-xs uppercase tracking-widest">Core Competencies</span>
                      Product Strategy, Design Systems, Prototyping
                    </li>
                    <li>
                      <span className="block text-[var(--text-primary)] mb-2 font-medium text-xs uppercase tracking-widest">Contact</span>
                      <a href="mailto:alex@precision.studio" className="hover:text-[var(--accent)] transition-colors underline underline-offset-4 decoration-[var(--border-color)] hover:decoration-[var(--accent)]">
                        alex@precision.studio
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="px-6 md:px-8 py-8 text-xs text-[var(--text-secondary)] uppercase tracking-widest flex flex-col md:flex-row justify-between items-center gap-4 border-t border-[var(--border-color)] bg-black/50">
        <div>© 2025 Precision Studio</div>
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-[var(--accent)]"></div>
            <div className="w-2 h-2 rounded-full bg-[var(--accent)] absolute animate-ping opacity-75"></div>
          </div>
          All systems operational
        </div>
      </footer>
    </div>
  );
}
