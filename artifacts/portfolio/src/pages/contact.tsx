import React from "react";
import { motion } from "framer-motion";
import { ArrowAnnotation } from "@/components/ui/annotations";

export default function Contact() {
  return (
    <div className="w-full min-h-[80vh] pt-32 pb-20 px-6 md:px-12 flex flex-col justify-center items-center">
      <main className="w-full max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono mb-8 block">
            Get in touch
          </span>
          
          <h1 className="font-serif text-5xl md:text-7xl mb-8 leading-tight relative inline-block">
            Let's build something intentional.
            <ArrowAnnotation className="-right-12 md:-right-24 top-0 w-16 h-16 text-primary opacity-60" delay={0.6} />
          </h1>
          
          <p className="text-xl text-muted-foreground mb-16 max-w-xl">
            I am currently taking on select advisory roles and freelance projects. If you have a gnarly product problem, I'd love to hear about it.
          </p>

          <div className="flex flex-col md:flex-row gap-12">
            <div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono mb-4 block">Email</span>
              <a 
                href="mailto:hello@alexchen.design" 
                className="font-serif text-3xl hover:text-primary transition-colors inline-block border-b border-transparent hover:border-primary pb-1"
                data-testid="contact-email"
              >
                hello@alexchen.design
              </a>
            </div>

            <div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono mb-4 block">Social</span>
              <div className="flex gap-6">
                {["LinkedIn", "Twitter", "Dribbble"].map((platform) => (
                  <a 
                    key={platform}
                    href={`https://${platform.toLowerCase()}.com`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg hover:text-primary transition-colors"
                  >
                    {platform}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
