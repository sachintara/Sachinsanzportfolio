import React, { useEffect } from "react";
import { useRoute, Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { projects } from "@/data/projects";
import { ArrowRight } from "lucide-react";

export default function CaseStudy() {
  const [, params] = useRoute("/work/:slug");
  const project = projects.find((p) => p.slug === params?.slug);

  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.slug]);

  if (!project) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "hsl(var(--background))", fontFamily: "Inter, sans-serif" }}
      >
        <div className="text-center">
          <h1 className="text-3xl font-semibold mb-4" style={{ color: "hsl(var(--foreground))" }}>Project not found</h1>
          <Link href="/work" className="font-medium transition-opacity hover:opacity-60" style={{ color: "hsl(var(--primary))" }}>
            Return to work
          </Link>
        </div>
      </div>
    );
  }

  const { narrative } = project;

  return (
    <div
      className="w-full min-h-screen relative"
      style={{ background: "hsl(var(--background))", fontFamily: "Inter, sans-serif" }}
    >
      {/* Animated Gradient Orbs — fixed behind everything */}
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

      {/* Cinematic Hero — sits above the orbs */}
      <section className="relative w-full h-[100dvh] overflow-hidden flex items-end" style={{ zIndex: 10 }}>
        <motion.div
          className="absolute inset-0 z-0 bg-black"
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ y }}
        >
          <img
            src={project.heroImage}
            alt={project.title}
            className="w-full h-full object-cover opacity-60"
          />
        </motion.div>

        <div className="relative z-10 w-full px-6 md:px-16 lg:px-24 pb-24 md:pb-32 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <div
                className="inline-block px-3 py-1 mb-6 rounded-full text-xs font-semibold tracking-widest uppercase"
                style={{
                  background: "rgba(255,255,255,0.15)",
                  color: "rgba(255,255,255,0.8)",
                  border: "1px solid rgba(255,255,255,0.3)",
                }}
              >
                {project.category}
              </div>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-semibold tracking-tight text-white mb-6 leading-none">
                {project.title}
              </h1>
              <p className="text-xl md:text-2xl text-white/75 max-w-3xl font-light">
                {project.description}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Metadata Strip — glass card */}
      <section className="relative z-10 w-full">
        <div
          className="max-w-6xl mx-auto mx-6 md:mx-16 lg:mx-24 my-0"
          style={{ margin: "0 auto" }}
        >
          <div
            className="px-6 md:px-16 py-10 grid grid-cols-2 md:grid-cols-4 gap-8"
            style={{
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              background: "rgba(255, 255, 255, 0.60)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.70)",
              borderLeft: "1px solid rgba(255, 255, 255, 0.70)",
              borderRight: "1px solid rgba(255, 255, 255, 0.70)",
            }}
          >
            {[
              { label: "Role", value: project.role },
              { label: "Timeline", value: project.timeline },
              { label: "Team", value: project.teamSize },
              { label: "Year", value: project.year },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-1.5">
                <span
                  className="text-xs uppercase tracking-widest font-semibold"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                >
                  {label}
                </span>
                <span className="text-sm font-medium" style={{ color: "hsl(var(--foreground))" }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Essay Content */}
      <main className="relative z-10 max-w-4xl mx-auto px-6 md:px-16 py-24 md:py-32 space-y-32">

        {/* 01 — Context */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          className="flex flex-col md:flex-row gap-8 md:gap-16"
        >
          <div className="md:w-1/4 shrink-0">
            <span className="text-5xl font-semibold" style={{ color: "hsl(var(--primary) / 0.25)" }}>01</span>
            <h2
              className="text-xs uppercase tracking-widest font-semibold mt-4"
              style={{ color: "hsl(var(--muted-foreground))" }}
            >
              Context
            </h2>
          </div>
          <div className="md:w-3/4">
            <p
              className="text-2xl md:text-3xl font-medium leading-snug mb-8"
              style={{ color: "hsl(var(--foreground))" }}
            >
              {narrative.background}
            </p>
            <h3 className="text-lg font-semibold mb-3" style={{ color: "hsl(var(--foreground))" }}>The Problem</h3>
            <p className="text-lg leading-relaxed" style={{ color: "hsl(var(--foreground-subtle))" }}>{narrative.problem}</p>
          </div>
        </motion.div>

        {/* 02 — Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          className="flex flex-col md:flex-row gap-8 md:gap-16"
        >
          <div className="md:w-1/4 shrink-0">
            <span className="text-5xl font-semibold" style={{ color: "hsl(var(--primary) / 0.25)" }}>02</span>
            <h2
              className="text-xs uppercase tracking-widest font-semibold mt-4"
              style={{ color: "hsl(var(--muted-foreground))" }}
            >
              Insights
            </h2>
          </div>
          <div className="md:w-3/4">
            <p className="text-lg leading-relaxed mb-10" style={{ color: "hsl(var(--foreground-subtle))" }}>{narrative.research}</p>
            <div className="flex flex-col gap-4">
              {narrative.insights.map((insight, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl flex items-start gap-4"
                  style={{
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    background: "rgba(255, 255, 255, 0.55)",
                    border: "1px solid rgba(255, 255, 255, 0.75)",
                    boxShadow: "0 4px 20px rgba(80, 80, 160, 0.06)",
                  }}
                >
                  <span className="font-mono text-sm mt-0.5" style={{ color: "hsl(var(--primary))" }}>→</span>
                  <span className="text-base font-medium leading-relaxed" style={{ color: "hsl(var(--foreground))" }}>{insight}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 03 — Principles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          className="flex flex-col md:flex-row gap-8 md:gap-16"
        >
          <div className="md:w-1/4 shrink-0">
            <span className="text-5xl font-semibold" style={{ color: "hsl(var(--primary) / 0.25)" }}>03</span>
            <h2
              className="text-xs uppercase tracking-widest font-semibold mt-4"
              style={{ color: "hsl(var(--muted-foreground))" }}
            >
              Principles
            </h2>
          </div>
          <div className="md:w-3/4 grid gap-8">
            {narrative.principles.map((principle, i) => (
              <div
                key={i}
                className="pb-8 last:pb-0"
                style={{
                  borderBottom:
                    i < narrative.principles.length - 1
                      ? "1px solid hsl(var(--primary) / 0.15)"
                      : "none",
                }}
              >
                <h3 className="text-xl font-semibold mb-2" style={{ color: "hsl(var(--foreground))" }}>{principle.title}</h3>
                <p className="text-base leading-relaxed" style={{ color: "hsl(var(--foreground-subtle))" }}>{principle.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Prototype Placeholder */}
        <motion.div
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full aspect-video rounded-3xl flex flex-col items-center justify-center p-12 text-center relative overflow-hidden"
          style={{
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            background: "rgba(255, 255, 255, 0.50)",
            border: "1px solid rgba(255, 255, 255, 0.75)",
            boxShadow: "0 8px 40px rgba(80, 80, 160, 0.08)",
          }}
        >
          <div
            className="w-16 h-16 border-2 border-dashed rounded-full flex items-center justify-center mb-6"
            style={{ borderColor: "hsl(var(--primary) / 0.30)" }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "hsl(var(--primary) / 0.45)" }}>
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold mb-2" style={{ color: "hsl(var(--foreground))" }}>Interactive Prototype Placeholder</h3>
          <p className="text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>In a real portfolio, an embedded Figma or Framer prototype goes here.</p>
        </motion.div>

        {/* 04 — Impact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          className="flex flex-col md:flex-row gap-8 md:gap-16"
        >
          <div className="md:w-1/4 shrink-0">
            <span className="text-5xl font-semibold" style={{ color: "hsl(var(--primary) / 0.25)" }}>04</span>
            <h2
              className="text-xs uppercase tracking-widest font-semibold mt-4"
              style={{ color: "hsl(var(--muted-foreground))" }}
            >
              Impact
            </h2>
          </div>
          <div className="md:w-3/4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {narrative.businessImpact.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl"
                  style={{
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    background: "rgba(255, 255, 255, 0.55)",
                    border: "1px solid rgba(255, 255, 255, 0.75)",
                    boxShadow: "0 4px 20px rgba(80, 80, 160, 0.06)",
                  }}
                >
                  <div className="text-4xl md:text-5xl font-semibold mb-3" style={{ color: "hsl(var(--primary))" }}>
                    {stat.metric}
                  </div>
                  <div className="text-sm leading-snug" style={{ color: "hsl(var(--foreground-subtle))" }}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 05 — Learnings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          className="flex flex-col md:flex-row gap-8 md:gap-16"
        >
          <div className="md:w-1/4 shrink-0">
            <span className="text-5xl font-semibold" style={{ color: "hsl(var(--primary) / 0.25)" }}>05</span>
            <h2
              className="text-xs uppercase tracking-widest font-semibold mt-4"
              style={{ color: "hsl(var(--muted-foreground))" }}
            >
              Learnings
            </h2>
          </div>
          <div className="md:w-3/4">
            <ul className="space-y-6">
              {narrative.learnings.map((learning, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-5 items-start"
                >
                  <span className="font-mono text-sm font-semibold mt-0.5" style={{ color: "hsl(var(--border))" }}>
                    {`0${i + 1}`}
                  </span>
                  <span className="text-lg leading-relaxed" style={{ color: "hsl(var(--foreground-subtle))" }}>{learning}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

      </main>

      {/* Back to Work — dark footer */}
      <section className="relative z-10" style={{ background: "hsl(var(--surface-dark))" }}>
        <Link
          href="/work"
          className="block max-w-6xl mx-auto px-6 md:px-16 lg:px-24 py-24 text-center group"
          data-testid="link-up-next"
        >
          <span
            className="text-xs uppercase tracking-widest font-semibold block mb-4"
            style={{ color: "hsl(var(--surface-dark-subtle))" }}
          >
            Up Next
          </span>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white inline-flex items-center gap-6 transition-opacity group-hover:opacity-70">
            View All Projects
            <motion.span className="inline-block" whileHover={{ x: 10 }}>
              <ArrowRight size={48} strokeWidth={1.5} />
            </motion.span>
          </h2>
        </Link>
      </section>
    </div>
  );
}
