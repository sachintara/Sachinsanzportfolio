import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { SACHIN_EMAIL, SACHIN_LINKEDIN } from "@workspace/content";

export function Footer() {
  const [location] = useLocation();
  const isAbout = location.replace(/\/$/, "") === "/about";
  return (
    <footer className="w-full py-16 md:py-24 px-6 md:px-12 border-t border-border mt-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <div className="max-w-md">
          <h3 className="font-serif text-2xl md:text-3xl mb-4">{isAbout ? "Get in touch" : "Let's build something inevitable."}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            {isAbout ? "You can reach me by email or on LinkedIn." : "Currently advising early-stage startups and taking on select freelance projects."}
          </p>
          <a
            href={`mailto:${SACHIN_EMAIL}`}
            className="group inline-flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
            data-testid="footer-email-link"
          >
            {SACHIN_EMAIL}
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
            <a href={SACHIN_LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">LinkedIn</a>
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
        <p>© {new Date().getFullYear()} Sachin. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Typeset in Playfair Display & DM Sans</p>
      </div>
    </footer>
  );
}
