import React from "react";
import { motion } from "framer-motion";

const principles = [
  {
    title: "Human-centered above all",
    desc: "Every decision starts with the user. Not the stakeholder, not the metric — the person trying to get something done."
  },
  {
    title: "Reduce cognitive load",
    desc: "Every element on screen demands a fraction of the user's attention. Make sure it's earning its place."
  },
  {
    title: "Intuition is earned, not assumed",
    desc: "Something only feels obvious after you've done the research. Intuitive design is the result of understanding, not guessing."
  }
];

const experience = [
  {
    role: "Product Designer",
    company: "AI Banking (Aya Project)",
    year: "2024",
    desc: "Designed an AI companion experience for Islamic banking in the UAE — from brief to working prototype, with Sharia-compliance woven into every interaction."
  },
  {
    role: "Product Designer",
    company: "Kissflow",
    year: "2022 — 2024",
    desc: "Led product design across the App Builder revamp and HRM suite. Shipped to 10,000+ enterprise users across 500+ organizations globally."
  },
  {
    role: "Product Designer",
    company: "Integrations & Communities",
    year: "2019 — 2022",
    desc: "Designed intuitive integration flows and community-facing products, focused on reducing friction for non-technical users."
  },
  {
    role: "UX Designer",
    company: "Mobile & No-Code Products",
    year: "2016 — 2019",
    desc: "Built early career experience on mobile-first, no-code/low-code platforms — developing a deep appreciation for user-centric constraint."
  }
];

const skills = [
  "User Research", "Cross-functional Collaboration", "Human-centered Design",
  "Interaction Design", "Responsive Design", "Design Systems",
  "Prototyping", "No-code / Low-code", "Mobile App Design", "Enterprise UX"
];

export default function About() {
  return (
    <div
      className="min-h-screen relative"
      style={{ background: "hsl(var(--background))", fontFamily: "Inter, sans-serif" }}
    >
      {/* Subtle static gradient backdrop */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full"
          style={{
            top: "-20%", left: "30%", width: "60vw", height: "60vw",
            background: "hsl(var(--orb-primary) / 0.12)",
            filter: "blur(100px)",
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
            <p
              className="text-xs uppercase tracking-widest font-semibold mb-6"
              style={{ color: "hsl(var(--muted-foreground))" }}
            >
              About
            </p>
            <h1
              className="text-5xl lg:text-7xl font-semibold leading-[1.05] tracking-tight mb-10"
              style={{ color: "hsl(var(--foreground))" }}
            >
              Designer who sees<br />
              <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "hsl(var(--primary))" }}>
                through users' eyes.
              </span>
            </h1>
            <div
              className="max-w-2xl space-y-5 text-xl leading-relaxed"
              style={{ color: "hsl(var(--foreground-subtle))" }}
            >
              <p>
                I'm Sachin — a Product Designer with 8 years of experience building
                digital products that feel right to the people who use them. I've worked
                across integrations, communities, mobile apps, enterprise platforms,
                and AI products.
              </p>
              <p>
                My approach is rooted in human-centered design — understanding context
                deeply before touching a single pixel. I believe intuitive design is
                earned through research, not assumed through aesthetics.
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
            {skills.map((skill) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="px-4 py-2 rounded-full text-sm font-medium"
                style={{
                  background: "hsl(var(--primary) / 0.08)",
                  border: "1px solid hsl(var(--primary) / 0.2)",
                  color: "hsl(var(--primary))",
                }}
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
          <div className="space-y-10">
            {principles.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: i * 0.08 }}
                className="flex flex-col md:flex-row gap-6 md:gap-16 pt-8"
                style={{ borderTop: "1px solid hsl(var(--border))" }}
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
            {experience.map((job, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: i * 0.08 }}
              >
                <div
                  className="flex justify-between items-baseline mb-2 pb-2"
                  style={{ borderBottom: "1px solid hsl(var(--border))" }}
                >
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
                  className="text-sm font-semibold block mb-2"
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
