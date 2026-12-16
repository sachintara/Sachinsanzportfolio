import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useFeaturedProjects } from "@/hooks/use-projects";

// Per-project visual identity — mirrors home.tsx so the pages feel like one system
const projectVisuals: Record<string, { gradient: string; accent: string; thumbnail?: string }> = {
  shift: { gradient: "linear-gradient(130deg, #231b31, #553d72)", accent: "#d4c5ed", thumbnail: "/images/shift/shift-cover.svg" },
  aya:                    { gradient: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)", accent: "#a0a0ff", thumbnail: "/images/aya-thumbnail.png" },
  "kissflow-ai-workflow":  { gradient: "linear-gradient(135deg, #001a4d 0%, #0057e6 60%, #003a9e 100%)", accent: "#60a5fa", thumbnail: "/images/kissflow-ai-workflow-thumbnail.png" },
  "orgaease":              { gradient: "linear-gradient(135deg, #3d1f8a 0%, #6B4EFF 60%, #4c2dba 100%)", accent: "#8B73FF", thumbnail: "/images/orgaease-thumbnail.png" },
  "kissflow-app-builder": { gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", accent: "#6b9fff", thumbnail: "/images/kissflow-app-builder-thumbnail.png" },
  "superops-runbooks":    { gradient: "linear-gradient(135deg, #0c1e3c 0%, #0057e6 60%, #1a3a6e 100%)", accent: "#60a5fa", thumbnail: "/images/superops-thumbnail.png" },
};

export default function Work() {
  const projects = useFeaturedProjects();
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
      </div>

      <div className="relative z-10 w-full pt-32 pb-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-7xl mx-auto">

          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-20"
          >
            <p
              className="text-xs uppercase tracking-[0.25em] font-semibold mb-3"
              style={{ color: "hsl(var(--muted-foreground))" }}
            >
              Selected Work
            </p>
            <h1
              className="leading-none tracking-tight mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                fontSize: "clamp(3.5rem, 7vw, 6rem)",
                color: "hsl(var(--foreground))",
                letterSpacing: "-0.03em",
              }}
            >
              Work.
            </h1>
            <p className="text-lg max-w-xl" style={{ color: "hsl(var(--foreground-subtle))" }}>
              A curation of projects spanning complex B2B platforms, AI integrations, and design systems.
            </p>
          </motion.div>

          {/* 2-column project card grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {projects.map((project, i) => {
              const vis = projectVisuals[project.id] ?? {
                gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
                accent: "#a0a0ff",
              };
              return (
                <Link
                  key={project.id}
                  href={`/work/${project.slug}`}
                  data-testid={`link-project-detail-${project.slug}`}
                  style={{ display: "block", height: "100%" }}
                >
                  <motion.article
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.65, delay: i * 0.08 }}
                    whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
                    className="group cursor-pointer flex flex-col h-full overflow-hidden"
                    style={{
                      borderRadius: "20px",
                      background: "hsl(var(--card))",
                      boxShadow: "0 4px 28px rgba(80,80,160,0.06), 0 1px 4px rgba(0,0,0,0.04)",
                      border: "1px solid hsl(var(--border) / 0.5)",
                    }}
                  >
                    {/* Thumbnail */}
                    <div
                      className="relative overflow-hidden"
                      style={{ aspectRatio: "16/9", background: vis.gradient }}
                    >
                      {/* Real thumbnail — shown when provided */}
                      {vis.thumbnail && (
                        <img
                          src={vis.thumbnail}
                          alt={project.title}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      )}
                      {/* Grid texture — gradient placeholder only */}
                      {!vis.thumbnail && (
                        <div
                          className="absolute inset-0 opacity-10"
                          style={{
                            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.5) 40px, rgba(255,255,255,0.5) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.5) 40px, rgba(255,255,255,0.5) 41px)`,
                          }}
                        />
                      )}
                      {/* Glow orb — gradient placeholder only */}
                      {!vis.thumbnail && (
                        <div
                          className="absolute rounded-full"
                          style={{
                            width: "60%", height: "60%",
                            top: "20%", left: "30%",
                            background: `radial-gradient(circle, ${vis.accent}33 0%, transparent 70%)`,
                            filter: "blur(30px)",
                          }}
                        />
                      )}
                      {/* Index number */}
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
                      {/* Arrow on hover */}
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
                        <ArrowRight
                          size={12}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{ color: "hsl(var(--primary))" }}
                        />
                      </div>
                    </div>
                  </motion.article>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
