import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";

export default function Work() {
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

      <div className="relative z-10 w-full pt-32 pb-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto">

          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-20"
          >
            <div
              className="inline-block px-4 py-1.5 mb-8 rounded-full text-xs font-semibold tracking-widest uppercase"
              style={{ border: "1px solid rgba(30,30,60,0.18)", color: "hsl(var(--foreground-subtle))" }}
            >
              Portfolio
            </div>
            <h1
              className="text-5xl lg:text-7xl font-semibold tracking-tight leading-[1.05] mb-6"
              style={{ color: "hsl(var(--foreground))" }}
            >
              Selected Work
            </h1>
            <p className="text-xl max-w-2xl" style={{ color: "hsl(var(--foreground-subtle))" }}>
              A curation of projects spanning complex B2B platforms, AI integrations, and design systems.
            </p>
          </motion.div>

          {/* Project Cards */}
          <div className="flex flex-col gap-6">
            {projects.map((project, i) => (
              <Link key={project.id} href={`/work/${project.slug}`} data-testid={`link-project-detail-${project.slug}`}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  whileHover="hover"
                  className="rounded-3xl overflow-hidden flex flex-col group cursor-pointer"
                  style={{
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    background: "rgba(255, 255, 255, 0.55)",
                    border: "1px solid rgba(255, 255, 255, 0.75)",
                    boxShadow: "0 4px 32px rgba(80, 80, 160, 0.07), 0 1px 6px rgba(0,0,0,0.03)",
                  }}
                >
                  {/* Thumbnail */}
                  <div className="relative w-full overflow-hidden" style={{ aspectRatio: "16 / 7" }}>
                    <motion.img
                      src={project.heroImage}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      variants={{ hover: { scale: 1.04 } }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    />
                    {/* Subtle gradient overlay at the bottom of the image */}
                    <div
                      className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
                      style={{
                        background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.18))",
                      }}
                    />
                    {/* Index number badge */}
                    <div
                      className="absolute top-4 left-4 font-mono text-sm font-semibold px-2.5 py-1 rounded-full"
                      style={{
                        background: "rgba(255,255,255,0.75)",
                        backdropFilter: "blur(8px)",
                        color: "hsl(var(--foreground-subtle))",
                        border: "1px solid rgba(255,255,255,0.9)",
                      }}
                    >
                      0{i + 1}
                    </div>
                  </div>

                  {/* Card content */}
                  <div className="p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3
                          className="text-2xl md:text-3xl font-semibold"
                          style={{ color: "hsl(var(--foreground))" }}
                        >
                          {project.title}
                        </h3>
                        <span
                          className="text-xs px-2 py-1 rounded font-medium"
                          style={{
                            background: "hsl(var(--primary) / 0.10)",
                            color: "hsl(var(--foreground-subtle))",
                            border: "1px solid hsl(var(--primary) / 0.18)",
                          }}
                        >
                          {project.year}
                        </span>
                      </div>
                      <p className="text-lg mb-1.5" style={{ color: "hsl(var(--foreground-faint))" }}>{project.description}</p>
                      <p className="text-sm font-semibold" style={{ color: "hsl(var(--primary))" }}>
                        {project.impact}
                      </p>
                    </div>
                    <motion.div
                      variants={{ hover: { x: 8, color: "hsl(var(--primary))" } }}
                      transition={{ duration: 0.2 }}
                      className="shrink-0"
                      style={{ color: "hsl(var(--border))" }}
                    >
                      <ArrowRight size={36} strokeWidth={1.5} />
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
