import React from "react";
import { motion } from "framer-motion";
import { disciplines, principles, experience } from "@workspace/content";

export default function About() {
  return (
    <div
      className="min-h-screen relative"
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

      <main className="relative z-10 px-6 md:px-16 lg:px-24 pt-36 pb-32 max-w-6xl mx-auto">

        {/* ── Header ── */}
        <section className="mb-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="inline-block px-4 py-1.5 mb-8 rounded-full text-xs font-semibold tracking-widest uppercase"
              style={{ border: "1px solid rgba(30,30,60,0.18)", color: "hsl(var(--foreground-subtle))" }}
            >
              Senior Product Designer · 6+ Years
            </div>
            <h1
              className="text-5xl lg:text-7xl font-semibold leading-[1.05] tracking-tight mb-10"
              style={{ color: "hsl(var(--foreground))" }}
            >
              Designer who sees<br />
              <span style={{ color: "hsl(var(--primary))" }}>
                through users' eyes.
              </span>
            </h1>
            <div
              className="max-w-2xl space-y-5 text-xl leading-relaxed"
              style={{ color: "hsl(var(--foreground-subtle))" }}
            >
              <p>
                I'm Sachin — a Senior Product Designer with 6+ years building
                end-to-end products that balance user needs with business goals.
                I've worked across integrations, communities, mobile apps, enterprise
                platforms, and AI products.
              </p>
              <p>
                My approach is rooted in systems thinking — understanding the full
                problem space before touching a single pixel. I turn complex,
                ambiguous challenges into experiences people trust, from first
                insight to final ship.
              </p>
            </div>
          </motion.div>
        </section>

        {/* ── Skills ── */}
        <section className="mb-28">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-widest font-semibold mb-8"
            style={{ color: "hsl(var(--muted-foreground))" }}
          >
            Disciplines
          </motion.p>
          <div className="flex flex-wrap gap-3">
            {disciplines.map((skill) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glass-card px-4 py-2 rounded-full text-sm font-medium"
                style={{ color: "hsl(var(--primary))" }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </section>

        {/* ── Principles ── */}
        <section className="mb-28">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-widest font-semibold mb-10"
            style={{ color: "hsl(var(--muted-foreground))" }}
          >
            Operating Principles
          </motion.p>
          <div className="space-y-6">
            {principles.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: i * 0.08 }}
                className="glass-card rounded-3xl p-8 lg:p-10 flex flex-col md:flex-row gap-6 md:gap-16"
              >
                <h3
                  className="text-xl font-semibold md:w-1/3 shrink-0"
                  style={{ color: "hsl(var(--foreground))" }}
                >
                  {p.title}
                </h3>
                <p className="text-lg leading-relaxed" style={{ color: "hsl(var(--foreground-subtle))" }}>
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Experience ── */}
        <section>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-widest font-semibold mb-10"
            style={{ color: "hsl(var(--muted-foreground))" }}
          >
            Experience
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experience.map((job, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: i * 0.08 }}
                className="glass-card rounded-3xl p-8"
              >
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="font-semibold text-lg" style={{ color: "hsl(var(--foreground))" }}>
                    {job.company}
                  </h3>
                  <span
                    className="text-xs font-mono"
                    style={{ color: "hsl(var(--muted-foreground))" }}
                  >
                    {job.year}
                  </span>
                </div>
                <span
                  className="text-sm font-semibold block mb-3"
                  style={{ color: "hsl(var(--primary))" }}
                >
                  {job.role}
                </span>
                <p className="text-sm leading-relaxed" style={{ color: "hsl(var(--foreground-subtle))" }}>
                  {job.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
