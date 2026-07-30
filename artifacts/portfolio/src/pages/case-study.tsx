import React, { useEffect } from "react";
import { useRoute, Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { projects } from "@/data/projects";
import { ArrowAnnotation, BracketAnnotation } from "@/components/ui/annotations";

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
      <div className="min-h-[100dvh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl mb-4">Project not found</h1>
          <Link href="/work" className="text-primary hover:underline">Return to work</Link>
        </div>
      </div>
    );
  }

  const { narrative } = project;

  return (
    <div className="w-full bg-background min-h-[100dvh]">
      {/* Cinematic Hero */}
      <section className="relative w-full h-[100dvh] overflow-hidden flex items-end">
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
        
        <div className="relative z-10 w-full px-6 md:px-12 pb-24 md:pb-32 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-white mb-6 leading-none">
                {project.title}
              </h1>
              <p className="text-xl md:text-2xl text-white/80 max-w-3xl font-light">
                {project.description}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Metadata Strip */}
      <section className="w-full border-b border-border bg-background relative z-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono">Role</span>
            <span className="text-sm font-medium">{project.role}</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono">Timeline</span>
            <span className="text-sm font-medium">{project.timeline}</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono">Team</span>
            <span className="text-sm font-medium">{project.teamSize}</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono">Year</span>
            <span className="text-sm font-medium">{project.year}</span>
          </div>
        </div>
      </section>

      {/* Essay Content */}
      <main className="max-w-4xl mx-auto px-6 md:px-12 py-24 md:py-32 space-y-32">
        
        {/* Background & Problem */}
        <div className="space-y-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            className="flex flex-col md:flex-row gap-8 md:gap-16"
          >
            <div className="md:w-1/4">
              <span className="font-serif text-4xl text-muted-foreground">01</span>
              <h2 className="text-sm uppercase tracking-widest font-mono mt-4">Context</h2>
            </div>
            <div className="md:w-3/4 prose prose-lg prose-p:text-foreground/80 prose-p:leading-relaxed">
              <p className="text-xl md:text-2xl font-serif text-foreground leading-snug mb-8">
                {narrative.background}
              </p>
              <h3 className="font-serif text-2xl mt-12 mb-4">The Problem</h3>
              <p>{narrative.problem}</p>
            </div>
          </motion.div>
        </div>

        {/* Insights */}
        <div className="space-y-16 relative">
          <BracketAnnotation className="hidden md:block -left-8 top-0 h-full w-4 text-primary/30" delay={0.2} />
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            className="flex flex-col md:flex-row gap-8 md:gap-16"
          >
            <div className="md:w-1/4">
              <span className="font-serif text-4xl text-muted-foreground">02</span>
              <h2 className="text-sm uppercase tracking-widest font-mono mt-4">Insights</h2>
            </div>
            <div className="md:w-3/4">
              <p className="text-lg text-foreground/80 mb-12">{narrative.research}</p>
              
              <div className="flex flex-col gap-6">
                {narrative.insights.map((insight, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-6 bg-muted/50 border border-border flex items-start gap-4"
                  >
                    <span className="text-primary font-mono mt-1">→</span>
                    <span className="text-lg font-medium">{insight}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Principles */}
        <div className="space-y-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            className="flex flex-col md:flex-row gap-8 md:gap-16"
          >
            <div className="md:w-1/4">
              <span className="font-serif text-4xl text-muted-foreground">03</span>
              <h2 className="text-sm uppercase tracking-widest font-mono mt-4 relative inline-block">
                Principles
                <ArrowAnnotation className="-right-12 -top-8 w-10 h-10 text-primary opacity-50" delay={0.5} />
              </h2>
            </div>
            <div className="md:w-3/4 grid gap-8">
              {narrative.principles.map((principle, i) => (
                <div key={i} className="border-b border-border pb-8 last:border-0">
                  <h3 className="font-serif text-2xl mb-3">{principle.title}</h3>
                  <p className="text-foreground/70">{principle.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Exploration Placeholder */}
        <motion.div 
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full aspect-video bg-muted border border-border flex flex-col items-center justify-center p-12 text-center relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="w-16 h-16 border-2 border-dashed border-muted-foreground/30 rounded-full flex items-center justify-center mb-6 relative z-10">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground/50">
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </div>
          <h3 className="font-serif text-2xl mb-2">Interactive Prototype Placeholder</h3>
          <p className="text-sm text-muted-foreground">In a real portfolio, an embedded Figma or Framer prototype goes here.</p>
        </motion.div>

        {/* Business Impact */}
        <div className="space-y-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            className="flex flex-col md:flex-row gap-8 md:gap-16"
          >
            <div className="md:w-1/4">
              <span className="font-serif text-4xl text-muted-foreground">04</span>
              <h2 className="text-sm uppercase tracking-widest font-mono mt-4">Impact</h2>
            </div>
            <div className="md:w-3/4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {narrative.businessImpact.map((stat, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="font-serif text-5xl md:text-6xl text-primary mb-4">{stat.metric}</div>
                    <div className="text-sm text-foreground/80 leading-snug">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Learnings */}
        <div className="space-y-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            className="flex flex-col md:flex-row gap-8 md:gap-16"
          >
            <div className="md:w-1/4">
              <span className="font-serif text-4xl text-muted-foreground">05</span>
              <h2 className="text-sm uppercase tracking-widest font-mono mt-4">Learnings</h2>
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
                    className="flex gap-4 items-start"
                  >
                    <span className="font-mono text-muted-foreground text-sm mt-1">{`0${i+1}`}</span>
                    <span className="text-lg text-foreground/80">{learning}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

      </main>

      {/* Next Project */}
      <section className="w-full border-t border-border bg-muted/30">
        <Link href="/work" className="block max-w-4xl mx-auto px-6 md:px-12 py-24 text-center group cursor-none" data-testid="link-up-next">
          <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono block mb-4">Up Next</span>
          <h2 className="font-serif text-4xl md:text-6xl group-hover:text-primary transition-colors inline-flex items-center gap-6">
            View All Projects
            <motion.span className="inline-block text-4xl" whileHover={{ x: 10 }}>→</motion.span>
          </h2>
        </Link>
      </section>
    </div>
  );
}
