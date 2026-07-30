import { motion } from "framer-motion";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="w-full py-16 md:py-24 px-6 md:px-12 border-t border-border mt-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <div className="max-w-md">
          <h3 className="font-serif text-2xl md:text-3xl mb-4">Let's build something inevitable.</h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            Currently advising early-stage startups and taking on select freelance projects.
          </p>
          <a
            href="mailto:hello@alexchen.design"
            className="group inline-flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
            data-testid="footer-email-link"
          >
            hello@alexchen.design
            <motion.span
              className="inline-block"
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              →
            </motion.span>
          </a>
        </div>
        
        <div className="flex gap-8 text-sm">
          <div className="flex flex-col gap-3">
            <span className="text-muted-foreground mb-1">Elsewhere</span>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">LinkedIn</a>
            <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Dribbble</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Twitter</a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-muted-foreground mb-1">Navigation</span>
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <Link href="/work" className="hover:text-primary transition-colors">Work</Link>
            <Link href="/about" className="hover:text-primary transition-colors">About</Link>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Alex Chen. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Typeset in Playfair Display & DM Sans</p>
      </div>
    </footer>
  );
}
