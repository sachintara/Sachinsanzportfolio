import React from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/hooks/use-theme";

function ThemeToggle({ isDark, onToggle, light }: { isDark: boolean; onToggle: () => void; light?: boolean }) {
  return (
    <button
      onClick={onToggle}
      data-testid="theme-toggle"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative flex items-center justify-center w-8 h-8 rounded-full transition-colors focus:outline-none"
      style={{ color: light ? "rgba(255,255,255,0.85)" : "hsl(var(--foreground))" }}
    >
      {isDark ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}

/** Minimal home mark — four-square grid that evokes a design system / app grid */
function HomeMark({ light }: { light?: boolean }) {
  const color = light ? "rgba(255,255,255,0.90)" : "hsl(var(--foreground))";
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      {/* 2 × 2 grid of rounded squares */}
      <rect x="2"  y="2"  width="7" height="7" rx="1.5" fill={color} opacity="1"   />
      <rect x="11" y="2"  width="7" height="7" rx="1.5" fill={color} opacity="0.5" />
      <rect x="2"  y="11" width="7" height="7" rx="1.5" fill={color} opacity="0.5" />
      <rect x="11" y="11" width="7" height="7" rx="1.5" fill={color} opacity="0.25"/>
    </svg>
  );
}

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const { isDark, toggleTheme } = useTheme();

  // Always use standard foreground — glass background is always present now
  const light = false;

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/work",    label: "Work"    },
    { href: "/about",   label: "About"   },
    { href: "/contact", label: "Contact" },
    { href: "/resume",  label: "Resume"  },
  ];

  /** A link is active if location starts with its href, or for Work — also case study pages */
  const isActive = (href: string) => {
    if (href === "/work") return location === "/work" || location.startsWith("/work/");
    return location.startsWith(href);
  };

  const linkColor = (href: string) => {
    if (isActive(href)) {
      return light ? "rgba(255,255,255,1)" : "hsl(var(--primary))";
    }
    return light ? "rgba(255,255,255,0.70)" : "hsl(var(--foreground))";
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-16 lg:px-24 py-5"
        style={{
          // Light: pure white — clearly distinct from the lavender-gray page bg
          // Dark:  elevated dark — slightly lighter than the near-black page bg
          background: isDark
            ? "hsl(240 22% 11% / 0.96)"
            : "rgba(255, 255, 255, 0.97)",
          backdropFilter: "blur(20px) saturate(1.4)",
          WebkitBackdropFilter: "blur(20px) saturate(1.4)",
          borderBottom: isDark
            ? "1px solid hsl(240 18% 22% / 0.7)"
            : "1px solid hsl(240 20% 88% / 0.8)",
          transition: "background 0.35s ease",
        }}
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Home mark — links back to landing page */}
        <Link href="/" className="flex items-center gap-2 group" data-testid="nav-logo" aria-label="Home">
          <HomeMark light={light} />
          <span
            className="text-xs font-semibold tracking-[0.14em] uppercase transition-opacity group-hover:opacity-60"
            style={{
              color: light ? "rgba(255,255,255,0.80)" : "hsl(var(--foreground))",
              fontFamily: "Inter, sans-serif",
              letterSpacing: "0.14em",
            }}
          >
            Home
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-opacity hover:opacity-60"
              style={{ color: linkColor(link.href), fontFamily: "Inter, sans-serif" }}
              data-testid={`nav-link-${link.label.toLowerCase()}`}
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} light={light} />
        </nav>

        {/* Mobile Nav Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} light={light} />
          <button
            className="transition-opacity hover:opacity-60 focus:outline-none p-2"
            style={{ color: light ? "rgba(255,255,255,0.85)" : "hsl(var(--foreground))" }}
            onClick={() => setMobileMenuOpen(true)}
            data-testid="nav-mobile-toggle"
            aria-label="Open menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 7h16M4 17h16" />
            </svg>
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[200] bg-background/96 backdrop-blur-xl flex flex-col justify-center items-center"
          >
            <button
              className="absolute top-8 right-8 text-foreground hover:opacity-60 transition-opacity focus:outline-none p-2"
              onClick={() => setMobileMenuOpen(false)}
              data-testid="nav-mobile-close"
              aria-label="Close menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <nav className="flex flex-col items-center gap-10">
              {/* Home link in mobile menu */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-4xl tracking-wide hover:opacity-60 transition-opacity"
                  style={{ color: location === "/" ? "hsl(var(--primary))" : "hsl(var(--foreground))" }}
                >
                  Home
                </Link>
              </motion.div>
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08 * (i + 1), duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif text-4xl tracking-wide hover:opacity-60 transition-opacity"
                    style={{ color: isActive(link.href) ? "hsl(var(--primary))" : "hsl(var(--foreground))" }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
