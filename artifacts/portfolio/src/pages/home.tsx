import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Linkedin, Dribbble, Twitter } from "lucide-react";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <div
      className="min-h-screen text-gray-900 relative selection:bg-indigo-200 selection:text-indigo-900"
      style={{ background: "#f7f6fc", fontFamily: "Inter, sans-serif" }}
    >
      {/* Animated Gradient Orbs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full"
          style={{
            top: "-10%", left: "20%", width: "80vw", height: "80vw",
            background: "rgba(107, 107, 219, 0.28)",
            filter: "blur(90px)",
            animation: "glass-drift1 40s ease-in-out infinite alternate",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            top: "5%", right: "-15%", width: "65vw", height: "65vw",
            background: "rgba(212, 160, 192, 0.18)",
            filter: "blur(90px)",
            animation: "glass-drift2 55s ease-in-out infinite alternate",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            bottom: "-20%", left: "5%", width: "70vw", height: "70vw",
            background: "rgba(160, 196, 184, 0.14)",
            filter: "blur(90px)",
            animation: "glass-drift3 70s ease-in-out infinite alternate",
          }}
        />
      </div>

      {/* Main Content */}
      <main className="relative z-10">

        {/* ── Hero ── */}
        <section className="min-h-[100dvh] flex items-center px-6 md:px-16 lg:px-24 pt-24">
          <div className="w-full max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="p-10 lg:p-14"
              style={{
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                background: "rgba(255, 255, 255, 0.50)",
                border: "1px solid rgba(255, 255, 255, 0.75)",
                borderRadius: "28px",
                boxShadow: "0 8px 40px rgba(80, 80, 160, 0.08), 0 2px 8px rgba(0,0,0,0.04)",
              }}
            >
              {/* Role pill */}
              <div
                className="inline-block px-4 py-1.5 mb-8 rounded-full text-xs font-semibold tracking-widest uppercase"
                style={{ border: "1px solid rgba(30,30,60,0.18)", color: "#3a3a6a" }}
              >
                Product Designer · 8 Years
              </div>

              {/* Name */}
              <h1
                className="text-6xl lg:text-[76px] font-semibold leading-[1.05] tracking-tight mb-5"
                style={{ color: "#141420" }}
              >
                Hi, I'm Sachin.
              </h1>

              {/* Tagline */}
              <p
                className="text-2xl lg:text-3xl mb-7 font-medium"
                style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", color: "#4040a0" }}
              >
                "I design products that see the world through users' eyes."
              </p>

              {/* Intro */}
              <p className="text-lg leading-relaxed mb-8 max-w-xl" style={{ color: "#4a4a6a" }}>
                Designer with 8 years of experience in the design industry.
                Experienced in designing intuitive integrations, communities, and mobile apps.
                No-code/low-code development for user-centric solutions.
              </p>

              {/* Philosophy pull-quote */}
              <blockquote
                className="pl-5 mb-10 text-sm font-medium leading-relaxed max-w-md"
                style={{
                  borderLeft: "3px solid rgba(107, 107, 219, 0.4)",
                  color: "#5a5a80",
                }}
              >
                "Great design isn't about making things look good. It's about making things work for the people who use them."
              </blockquote>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4">
                <Link href="/work" data-testid="hero-cta-work">
                  <motion.span
                    whileHover={{ scale: 1.03 }}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm cursor-pointer"
                    style={{
                      background: "#141420",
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
                      color: "#141420",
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

        {/* ── About ── */}
        <section id="about" className="bg-white py-28 lg:py-36 px-6 md:px-16 lg:px-24">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
            <div className="lg:w-1/3">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6 }}
                className="text-5xl lg:text-6xl font-semibold tracking-tight"
                style={{ color: "#141420" }}
              >
                About
              </motion.h2>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7 }}
              className="lg:w-2/3"
            >
              <div className="space-y-6 text-xl leading-relaxed mb-16" style={{ color: "#555570" }}>
                <p>
                  I believe the best tools get out of the way. They empower users to do
                  their best work without friction, almost anticipating their needs before
                  they arise.
                </p>
                <p>
                  My approach is rooted in systems thinking — I look at the macro patterns
                  of how software is built and used, then drill into the micro-interactions
                  that make it feel alive.
                </p>
                <p>
                  Whether defining the core architecture of a new product or refining the
                  haptic feedback on a single mobile interaction, I bring the same rigor to
                  every level of resolution.
                </p>
              </div>
              <div
                className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12"
                style={{ borderTop: "1px solid #e8e8f0" }}
              >
                {[
                  { val: "8+", label: "Years" },
                  { val: "20+", label: "Products" },
                  { val: "3", label: "Companies" },
                  { val: "2", label: "Patents" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-4xl font-semibold mb-2" style={{ color: "#141420" }}>
                      {stat.val}
                    </div>
                    <div
                      className="text-xs uppercase tracking-widest font-semibold"
                      style={{ color: "#9090b0" }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Selected Work ── */}
        <section id="work" className="py-28 lg:py-36 px-6 md:px-16 lg:px-24" style={{ background: "#f9f9fc" }}>
          <div className="max-w-6xl mx-auto">
            <div className="flex items-baseline justify-between mb-20">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6 }}
                className="text-4xl lg:text-5xl font-semibold tracking-tight"
                style={{ color: "#141420" }}
              >
                Selected Work
              </motion.h2>
              <Link
                href="/work"
                className="text-sm font-medium flex items-center gap-2 transition-opacity hover:opacity-60"
                style={{ color: "#6b6bdb" }}
                data-testid="link-view-all-work"
              >
                View all <ArrowRight size={14} />
              </Link>
            </div>

            <div className="flex flex-col gap-6">
              {projects.map((project, i) => (
                <Link key={project.id} href={`/work/${project.slug}`} data-testid={`link-project-${project.slug}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, delay: i * 0.08 }}
                    whileHover="hover"
                    className="bg-white rounded-3xl p-8 lg:p-12 flex flex-col md:flex-row md:items-center justify-between group cursor-pointer"
                    style={{
                      boxShadow: "0 2px 20px rgba(80,80,160,0.04)",
                      border: "1px solid rgba(200,200,230,0.6)",
                    }}
                  >
                    <div className="flex flex-col md:flex-row md:items-center gap-8 lg:gap-14">
                      <span
                        className="font-mono text-xl md:text-2xl"
                        style={{ color: "#c8c8e0" }}
                      >
                        0{i + 1}
                      </span>
                      <div>
                        <div className="flex items-center gap-4 mb-2">
                          <h3
                            className="text-2xl md:text-3xl font-semibold"
                            style={{ color: "#141420" }}
                          >
                            {project.title}
                          </h3>
                          <span
                            className="text-xs px-2 py-1 rounded font-medium"
                            style={{
                              background: "#f0f0f8",
                              color: "#7070a0",
                              border: "1px solid #e0e0f0",
                            }}
                          >
                            {project.year}
                          </span>
                        </div>
                        <p className="text-lg mb-1.5" style={{ color: "#6060808" }}>{project.description}</p>
                        <p className="text-sm font-semibold" style={{ color: "#6b6bdb" }}>
                          {project.impact}
                        </p>
                      </div>
                    </div>
                    <motion.div
                      variants={{ hover: { x: 8, color: "#6b6bdb" } }}
                      transition={{ duration: 0.2 }}
                      className="mt-6 md:mt-0"
                      style={{ color: "#d8d8ec" }}
                    >
                      <ArrowRight size={36} strokeWidth={1.5} />
                    </motion.div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── Let's Connect ── */}
        <section
          id="contact"
          className="py-32 lg:py-44 px-6 md:px-16 lg:px-24 text-center"
          style={{ background: "#0b0c14" }}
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
            <p className="text-xl lg:text-2xl mb-16" style={{ color: "#7070a0" }}>
              Open to senior design roles and select advisory projects.
            </p>
            <Link href="/contact" data-testid="footer-cta-contact">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-lg mb-20 cursor-pointer"
                style={{ background: "#fff", color: "#141420" }}
              >
                Send a message <ArrowRight size={20} />
              </motion.span>
            </Link>

            <div className="flex gap-10" style={{ color: "#4a4a70" }}>
              <a href="#" aria-label="LinkedIn" className="hover:text-white transition-colors">
                <Linkedin size={26} />
              </a>
              <a href="#" aria-label="Dribbble" className="hover:text-white transition-colors">
                <Dribbble size={26} />
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-white transition-colors">
                <Twitter size={26} />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
