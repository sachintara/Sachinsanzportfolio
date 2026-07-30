import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { CircleAnnotation, UnderlineAnnotation } from "@/components/ui/annotations";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <div className="w-full min-h-[100dvh] pt-32 pb-20 px-6 md:px-12 flex flex-col items-center">
      
      {/* Hero Section */}
      <section className="w-full max-w-5xl mt-12 md:mt-24 mb-32 md:mb-48 relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tight text-foreground">
            I design products that feel{" "}
            <span className="relative inline-block text-primary italic pr-4">
              inevitable.
              <CircleAnnotation className="-inset-2 md:-inset-4 text-primary opacity-60" delay={0.8} color="currentColor" />
            </span>
          </h1>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl font-sans"
          >
            <p>
              I'm <strong className="text-foreground font-medium">Alex Chen</strong>, a Principal Product Designer obsessed with the space between intention and execution—where <span className="relative inline-block text-foreground">product strategy<UnderlineAnnotation className="-bottom-1 left-0 text-muted-foreground opacity-50" delay={1.2}/></span> meets interaction craft.
            </p>
            <p className="mt-6">
              Previously building tools for designers at Figma and Linear. Currently advising early-stage startups on how to build software people actually want to use.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Selected Work Section */}
      <section className="w-full max-w-7xl mb-32 md:mb-48">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-6">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl md:text-4xl"
          >
            Selected Work
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/work" className="group text-sm font-medium hover:text-primary transition-colors flex items-center gap-2" data-testid="link-view-all-work">
              View all projects
              <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {projects.map((project, i) => (
            <Link key={project.id} href={`/work/${project.slug}`} data-testid={`link-project-${project.slug}`}>
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="group cursor-none flex flex-col"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-muted mb-6 w-full group-hover:shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <motion.img 
                    src={project.heroImage} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-serif text-2xl group-hover:text-primary transition-colors">{project.title}</h3>
                    <span className="text-xs text-muted-foreground font-mono">{project.year}</span>
                  </div>
                  <p className="text-sm text-foreground">{project.role}</p>
                  <p className="text-sm text-muted-foreground mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0 line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Philosophy Strip */}
      <section className="w-full bg-foreground text-background py-24 md:py-32 w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
          >
            <div>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-background">
                Good design is obvious. Great design is transparent.
              </h2>
            </div>
            <div className="flex flex-col gap-8 text-background/80 text-lg">
              <p>
                I believe that software should respect the user's time and attention. The best interfaces don't ask you to admire them; they empower you to accomplish your goals so effortlessly that the tool disappears.
              </p>
              <p>
                Craft is not about adding more features. It's about taking away the right ones until only the essential remains.
              </p>
              <div>
                <Link href="/about" className="inline-flex items-center gap-2 mt-4 pb-1 border-b border-background/30 hover:border-background transition-colors text-background" data-testid="link-read-philosophy">
                  Read full philosophy
                  <span>→</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
