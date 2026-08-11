import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Linkedin, Twitter } from "lucide-react";
import { projects } from "@/data/projects";
import { SACHIN_LINKEDIN, SACHIN_TWITTER, HOME_EYEBROW_BADGE } from "@workspace/content";

// ─── Video hero background ────────────────────────────────────────────────────
function PremiumHeroBg() {
  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 0, background: "#160810" }}
    >
      {/* Base layer — Luma Dot video, hue-shifted to midnight rose */}
      <video
        autoPlay muted loop playsInline
        style={{
          position: "absolute", inset: 0,
          width: "100%", height: "100%",
          objectFit: "cover",
          filter: "hue-rotate(128deg) saturate(0.88) brightness(0.72)",
        }}
      >
        <source src="/hero-bg-luma.mp4" type="video/mp4" />
      </video>

      {/* Depth layer — 16:9 video screen-blended for warmth */}
      <video
        autoPlay muted loop playsInline
        style={{
          position: "absolute", inset: 0,
          width: "100%", height: "100%",
          objectFit: "cover",
          opacity: 0.38,
          mixBlendMode: "screen",
          filter: "hue-rotate(128deg) saturate(0.75) brightness(0.65)",
        }}
      >
        <source src="/hero-bg-16-9.mp4" type="video/mp4" />
      </video>

      {/* Rose colour wash — suppresses embedded video text, unifies the tone */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "linear-gradient(145deg, rgba(60,8,32,0.52) 0%, rgba(90,12,45,0.38) 45%, rgba(40,4,22,0.55) 100%)",
      }} />

      {/* Top vignette — keeps nav legible */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "linear-gradient(180deg, rgba(22,6,14,0.35) 0%, transparent 28%, rgba(22,6,14,0.20) 100%)",
      }} />
    </div>
  );
}

// Per-project visual identity: gradient + accent used in the card thumbnail
const projectVisuals: Record<string, { gradient: string; accent: string }> = {
  aya:                  { gradient: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)", accent: "#a0a0ff" },
  "kissflow-app-builder": { gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", accent: "#6b9fff" },
  "kissflow-onboarding":  { gradient: "linear-gradient(135deg, #2d1b69 0%, #11998e 100%)", accent: "#7fffd4" },
  "kissflow-hrm":         { gradient: "linear-gradient(135deg, #4b2354 0%, #c94b4b 100%)", accent: "#ffb3b3" },
};

const stats = [
  { value: "6+",  label: "Years of\nExperience" },
  { value: "20+", label: "Products\nDesigned"   },
  { value: "2",   label: "Companies\nWorked At" },
];

export default function Home() {
  return (
    <div
      className="min-h-screen text-gray-900 relative selection:bg-indigo-200 selection:text-indigo-900"
      style={{ background: "hsl(var(--background))", fontFamily: "Inter, sans-serif" }}
    >
      {/* Animated Gradient Orbs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full"
          style={{
            top: "-10%", left: "20%", width: "80vw", height: "80vw",
            background: "hsl(var(--orb-primary) / 0.28)",
            filter: "blur(90px)",
            animation: "glass-drift1 40s ease-in-out infinite alternate",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            top: "5%", right: "-15%", width: "65vw", height: "65vw",
            background: "hsl(var(--orb-pink) / 0.18)",
            filter: "blur(90px)",
            animation: "glass-drift2 55s ease-in-out infinite alternate",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            bottom: "-20%", left: "5%", width: "70vw", height: "70vw",
            background: "hsl(var(--orb-teal) / 0.14)",
            filter: "blur(90px)",
            animation: "glass-drift3 70s ease-in-out infinite alternate",
          }}
        />
      </div>

      <main className="relative z-10">

        {/* ── Hero ── */}
        <section className="relative min-h-[100dvh] flex items-center px-6 md:px-16 lg:px-24 pt-24 overflow-hidden">
          <PremiumHeroBg />

          {/* Gradient fade: hero indigo → white stats strip */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "160px",
              background: "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 55%, rgba(255,255,255,1) 100%)",
              pointerEvents: "none",
              zIndex: 5,
            }}
          />

          <div className="relative z-10 w-full max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="p-10 lg:p-14"
              style={{
                borderRadius: "28px",
                background: "rgba(255,255,255,0.88)",
                backdropFilter: "blur(24px) saturate(1.15)",
                WebkitBackdropFilter: "blur(24px) saturate(1.15)",
                border: "1px solid rgba(255,255,255,0.75)",
                boxShadow: "0 32px 80px -24px rgba(20,40,140,0.45), inset 0 1px 0 rgba(255,255,255,0.7)",
              }}
            >
              <div
                className="inline-block px-4 py-1.5 mb-8 rounded-full text-xs font-semibold tracking-widest uppercase"
                style={{ border: "1px solid rgba(30,30,60,0.18)", color: "hsl(var(--foreground-subtle))" }}
              >
                {HOME_EYEBROW_BADGE}
              </div>

              <h1
                className="text-6xl lg:text-[76px] font-semibold leading-[1.05] tracking-tight mb-6"
                style={{ color: "hsl(var(--foreground))" }}
              >
                Hi, I'm Sachin.
              </h1>

              <p className="text-lg leading-relaxed mb-10 max-w-xl" style={{ color: "hsl(var(--foreground-subtle))" }}>
                A product designer with 6+ years designing end-to-end experiences. These days I work closely with AI — it's part of how I design, prototype, and build. I recently challenged myself to take a finance app from just an idea to a working mobile prototype, designing and building it end-to-end with AI tools. I like working this way. It lets me move from thinking to something real, fast.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/work" data-testid="hero-cta-work">
                  <motion.span
                    whileHover={{ scale: 1.03 }}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm cursor-pointer"
                    style={{
                      background: "hsl(var(--foreground))",
                      color: "#fff",
                      boxShadow: "0 4px 16px rgba(20,20,40,0.2)",
                    }}
                  >
                    View My Work <ArrowRight size={16} />
                  </motion.span>
                </Link>
                <Link href="/contact" data-testid="hero-cta-contact">
                  <motion.span
                    whileHover={{ scale: 1.03 }}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm cursor-pointer"
                    style={{
                      border: "1px solid rgba(20,20,40,0.25)",
                      color: "hsl(var(--foreground))",
                      background: "rgba(255,255,255,0.5)",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    Let's Connect
                  </motion.span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Stats Strip ── */}
        <section className="bg-white py-16 px-6 md:px-16 lg:px-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto flex items-center justify-between"
          >
            {stats.map((stat, i) => (
              <React.Fragment key={stat.value}>
                <div className="flex flex-col items-center text-center flex-1">
                  <span
                    className="text-5xl lg:text-6xl font-semibold leading-none mb-3"
                    style={{ color: "hsl(var(--foreground))", letterSpacing: "-0.02em" }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="text-xs uppercase tracking-widest font-semibold leading-relaxed"
                    style={{ color: "hsl(var(--muted-foreground))", whiteSpace: "pre-line" }}
                  >
                    {stat.label}
                  </span>
                </div>
                {i < stats.length - 1 && (
                  <div
                    className="h-14 w-px mx-4"
                    style={{ background: "hsl(var(--border) / 0.5)" }}
                  />
                )}
              </React.Fragment>
            ))}
          </motion.div>
        </section>

        {/* ── Selected Work ── */}
        <section
          id="work"
          className="py-24 lg:py-36 px-6 md:px-16 lg:px-24"
          style={{ background: "hsl(var(--surface-alt))" }}
        >
          <div className="max-w-7xl mx-auto">

            {/* Editorial heading */}
            <div className="flex items-end justify-between mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6 }}
              >
                <p
                  className="text-xs uppercase tracking-[0.25em] font-semibold mb-3"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                >
                  Selected Work
                </p>
                <h2
                  className="leading-none tracking-tight"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontStyle: "italic",
                    fontSize: "clamp(4rem, 8vw, 7rem)",
                    color: "hsl(var(--foreground))",
                    letterSpacing: "-0.03em",
                  }}
                >
                  Work.
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="hidden md:flex flex-col items-end gap-1 pb-2"
              >
                <Link
                  href="/work"
                  className="flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-60"
                  style={{ color: "hsl(var(--primary))" }}
                  data-testid="link-view-all-work"
                >
                  View all projects <ArrowRight size={14} />
                </Link>
                <span
                  className="text-xs font-mono"
                  style={{ color: "hsl(var(--border))" }}
                >
                  2022 — 2024
                </span>
              </motion.div>
            </div>

            {/* 2 × 2 card grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {projects.slice(0, 4).map((project, i) => {
                const vis = projectVisuals[project.id] ?? {
                  gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
                  accent: "#a0a0ff",
                };
                return (
                  <Link key={project.id} href={`/work/${project.slug}`} data-testid={`link-project-${project.slug}`}>
                    <motion.article
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.65, delay: i * 0.1 }}
                      whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
                      className="group cursor-pointer flex flex-col overflow-hidden bg-white"
                      style={{
                        borderRadius: "20px",
                        boxShadow: "0 4px 28px rgba(80,80,160,0.06), 0 1px 4px rgba(0,0,0,0.04)",
                        border: "1px solid rgba(200,200,230,0.5)",
                      }}
                    >
                      {/* Thumbnail */}
                      <div
                        className="relative overflow-hidden"
                        style={{ aspectRatio: "16/9", background: vis.gradient }}
                      >
                        {/* Decorative grid lines — editorial texture */}
                        <div
                          className="absolute inset-0 opacity-10"
                          style={{
                            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.5) 40px, rgba(255,255,255,0.5) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.5) 40px, rgba(255,255,255,0.5) 41px)`,
                          }}
                        />
                        {/* Glow orb */}
                        <div
                          className="absolute rounded-full"
                          style={{
                            width: "60%", height: "60%",
                            top: "20%", left: "30%",
                            background: `radial-gradient(circle, ${vis.accent}33 0%, transparent 70%)`,
                            filter: "blur(30px)",
                          }}
                        />
                        {/* Project index number */}
                        <div
                          className="absolute top-5 left-6 font-mono text-xs font-medium tracking-widest"
                          style={{ color: "rgba(255,255,255,0.35)" }}
                        >
                          0{i + 1}
                        </div>
                        {/* Category pill */}
                        <div
                          className="absolute bottom-5 left-6 px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase"
                          style={{
                            background: "rgba(255,255,255,0.12)",
                            border: "1px solid rgba(255,255,255,0.25)",
                            color: "rgba(255,255,255,0.8)",
                            backdropFilter: "blur(8px)",
                          }}
                        >
                          {project.category}
                        </div>
                        {/* Year */}
                        <div
                          className="absolute bottom-5 right-6 font-mono text-xs"
                          style={{ color: "rgba(255,255,255,0.4)" }}
                        >
                          {project.year}
                        </div>

                        {/* Arrow reveal on hover */}
                        <motion.div
                          className="absolute top-5 right-6"
                          initial={{ opacity: 0, x: -4 }}
                          whileHover={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center"
                            style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)" }}
                          >
                            <ArrowRight size={14} color="white" />
                          </div>
                        </motion.div>
                      </div>

                      {/* Card body */}
                      <div className="p-7 lg:p-8 flex flex-col flex-1">
                        <h3
                          className="text-xl lg:text-2xl font-semibold mb-2 leading-snug group-hover:text-indigo-600 transition-colors duration-300"
                          style={{ color: "hsl(var(--foreground))" }}
                        >
                          {project.title}
                        </h3>
                        <p
                          className="text-sm leading-relaxed mb-5 flex-1"
                          style={{ color: "hsl(var(--foreground-xfaint))" }}
                        >
                          {project.description}
                        </p>
                        <div className="flex items-center gap-2">
                          <span
                            className="text-xs font-semibold"
                            style={{ color: "hsl(var(--primary))" }}
                          >
                            {project.impact}
                          </span>
                        </div>
                      </div>
                    </motion.article>
                  </Link>
                );
              })}
            </div>

            {/* Mobile view-all link */}
            <div className="mt-10 flex md:hidden justify-center">
              <Link
                href="/work"
                className="flex items-center gap-2 text-sm font-semibold"
                style={{ color: "hsl(var(--primary))" }}
              >
                View all projects <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Let's Connect ── */}
        <section
          id="contact"
          className="py-32 lg:py-44 px-6 md:px-16 lg:px-24 text-center"
          style={{ background: "hsl(var(--surface-dark))" }}
        >
          <div className="max-w-3xl mx-auto flex flex-col items-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7 }}
              className="text-5xl lg:text-7xl font-semibold tracking-tight text-white mb-6"
            >
              Let's work together.
            </motion.h2>
            <p className="text-xl lg:text-2xl mb-16" style={{ color: "hsl(var(--foreground-subtle))" }}>
              Open to senior design roles and select advisory projects.
            </p>
            <Link href="/contact" data-testid="footer-cta-contact">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-lg mb-20 cursor-pointer"
                style={{ background: "#fff", color: "hsl(var(--foreground))" }}
              >
                Send a message <ArrowRight size={20} />
              </motion.span>
            </Link>

            <div className="flex gap-10" style={{ color: "hsl(var(--surface-dark-subtle))" }}>
              <a href={SACHIN_LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white transition-colors">
                <Linkedin size={26} />
              </a>
              <a href={SACHIN_TWITTER} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:text-white transition-colors">
                <Twitter size={26} />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
