import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";

export default function Work() {
  return (
    <div className="w-full min-h-[100dvh] pt-32 pb-20 px-6 md:px-12 flex flex-col items-center">
      <section className="w-full max-w-7xl mt-12 mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-24"
        >
          <h1 className="font-serif text-5xl md:text-7xl mb-6">Selected Work</h1>
          <p className="text-xl text-muted-foreground">
            A curation of projects spanning complex B2B platforms, AI integrations, and design systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {projects.map((project, i) => (
            <Link key={project.id} href={`/work/${project.slug}`} data-testid={`link-project-detail-${project.slug}`}>
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="group cursor-none flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted mb-8 w-full group-hover:shadow-xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <motion.img 
                    src={project.heroImage} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
                </div>
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border pb-6 mb-6">
                  <h3 className="font-serif text-3xl group-hover:text-primary transition-colors">{project.title}</h3>
                  <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    <span>{project.role}</span>
                    <span className="w-1 h-1 bg-border rounded-full" />
                    <span>{project.year}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-1">Impact</span>
                    <span className="text-sm font-medium">{project.impact}</span>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-1">Category</span>
                    <span className="text-sm">{project.category}</span>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
