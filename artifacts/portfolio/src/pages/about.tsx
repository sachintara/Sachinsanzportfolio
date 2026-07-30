import React from "react";
import { motion } from "framer-motion";
import { UnderlineAnnotation, CircleAnnotation } from "@/components/ui/annotations";

export default function About() {
  return (
    <div className="w-full min-h-[100dvh] pt-32 pb-20 px-6 md:px-12 flex flex-col items-center">
      <main className="w-full max-w-5xl mt-12">
        
        {/* Header Section */}
        <section className="flex flex-col md:flex-row gap-12 md:gap-24 mb-32 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="md:w-1/2"
          >
            <h1 className="font-serif text-5xl md:text-7xl mb-8 leading-tight">
              Design is how it <span className="italic relative inline-block text-primary">works.<UnderlineAnnotation className="-bottom-2 left-0 text-primary opacity-60" delay={0.6}/></span>
            </h1>
            <div className="prose prose-lg prose-p:text-muted-foreground prose-p:leading-relaxed font-sans">
              <p>
                For the past decade, I've been designing complex digital products for teams at scale. My approach is rooted in the belief that software should feel like a natural extension of the human mind—not a barrier to overcome.
              </p>
              <p>
                I thrive in ambiguity. Whether it's mapping out a messy legacy architecture, establishing a new design token system, or figuring out how AI can actually be useful instead of a gimmick, I build clarity out of chaos.
              </p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:w-1/2 w-full"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-muted">
              <img 
                src="/images/portrait.jpg" 
                alt="Alex Chen Portrait" 
                className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-1000"
              />
            </div>
          </motion.div>
        </section>

        {/* Philosophy Strip */}
        <section className="mb-32 max-w-3xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            className="text-xs uppercase tracking-widest text-muted-foreground font-mono mb-8"
          >
            Operating Principles
          </motion.h2>
          
          <div className="space-y-12">
            {[
              { title: "Reduce cognitive load", desc: "Every pixel on the screen asks for a fraction of the user's attention. Make sure it's earning its keep." },
              { title: "Systems over pages", desc: "I don't design screens; I design components, rules, and constraints that can generate infinite screens." },
              { title: "Words are design", desc: "If the interface needs a tooltip to explain what a button does, the design has failed. The copy is the UI." }
            ].map((principle, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: i * 0.1 }}
                className="border-t border-border pt-6"
              >
                <h3 className="font-serif text-2xl mb-3 relative inline-block">
                  {principle.title}
                  {i === 1 && <CircleAnnotation className="-inset-2 text-muted-foreground/30" delay={0.5} />}
                </h3>
                <p className="text-muted-foreground text-lg">{principle.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience Grid */}
        <section className="mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            className="text-xs uppercase tracking-widest text-muted-foreground font-mono mb-8"
          >
            Experience
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {[
              { role: "Independent Advisor", company: "Various Startups", year: "2023 — Present", desc: "Advising seed to Series B companies on product strategy, design hiring, and establishing initial design systems." },
              { role: "Principal Designer", company: "Figma", year: "2020 — 2023", desc: "Led the core editor experience team. Focused on interaction paradigms and performance at scale." },
              { role: "Senior Product Designer", company: "Linear", year: "2018 — 2020", desc: "Designed the initial issue tracking models and command palette architecture." },
              { role: "Product Designer", company: "Stripe", year: "2015 — 2018", desc: "Worked on merchant dashboard analytics and the initial version of Stripe Terminal." }
            ].map((job, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col"
              >
                <div className="flex justify-between items-baseline mb-2 border-b border-border pb-2">
                  <h3 className="font-serif text-xl">{job.company}</h3>
                  <span className="font-mono text-xs text-muted-foreground">{job.year}</span>
                </div>
                <span className="text-sm font-medium mb-3">{job.role}</span>
                <p className="text-sm text-muted-foreground">{job.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
