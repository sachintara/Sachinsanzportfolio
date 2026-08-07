import React from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, ArrowUpRight } from "lucide-react";

const SACHIN_EMAIL = "hello@sachin.design";
const SACHIN_LINKEDIN = "https://linkedin.com/in/sachindesigner";

export default function Contact() {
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

      <div className="relative z-10 w-full min-h-[100dvh] pt-32 pb-24 px-6 md:px-16 lg:px-24 flex items-center">
        <div className="w-full max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Label */}
            <div
              className="inline-block px-4 py-1.5 mb-10 rounded-full text-xs font-semibold tracking-widest uppercase"
              style={{ border: "1px solid rgba(30,30,60,0.18)", color: "hsl(var(--foreground-subtle))" }}
            >
              Get in touch
            </div>

            {/* Headline */}
            <h1
              className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05] mb-8"
              style={{ color: "hsl(var(--foreground))" }}
            >
              Let's build something{" "}
              <span style={{ color: "hsl(var(--primary))" }}>intentional.</span>
            </h1>

            <p className="text-xl mb-16 max-w-xl leading-relaxed" style={{ color: "hsl(var(--foreground-subtle))" }}>
              I'm currently open to select advisory roles and freelance projects.
              If you have a gnarly product problem, I'd love to hear about it.
            </p>

            {/* Glass Contact Cards */}
            <div className="flex flex-col sm:flex-row gap-5 mb-16">
              {/* Email */}
              <motion.a
                href={`mailto:${SACHIN_EMAIL}`}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-5 p-7 rounded-3xl flex-1"
                style={{
                  backdropFilter: "blur(24px)",
                  WebkitBackdropFilter: "blur(24px)",
                  background: "rgba(255, 255, 255, 0.55)",
                  border: "1px solid rgba(255, 255, 255, 0.80)",
                  boxShadow: "0 8px 32px rgba(80, 80, 160, 0.08), 0 2px 8px rgba(0,0,0,0.04)",
                  textDecoration: "none",
                }}
                data-testid="contact-email"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                  style={{
                    background: "hsl(var(--primary) / 0.12)",
                    color: "hsl(var(--primary))",
                  }}
                >
                  <Mail size={22} />
                </div>
                <div>
                  <div
                    className="text-xs uppercase tracking-widest font-semibold mb-1"
                    style={{ color: "hsl(var(--muted-foreground))" }}
                  >
                    Email
                  </div>
                  <div className="text-lg font-semibold" style={{ color: "hsl(var(--foreground))" }}>
                    {SACHIN_EMAIL}
                  </div>
                </div>
                <ArrowUpRight size={20} className="ml-auto" style={{ color: "hsl(var(--border))" }} />
              </motion.a>

              {/* LinkedIn */}
              <motion.a
                href={SACHIN_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-5 p-7 rounded-3xl flex-1"
                style={{
                  backdropFilter: "blur(24px)",
                  WebkitBackdropFilter: "blur(24px)",
                  background: "rgba(255, 255, 255, 0.55)",
                  border: "1px solid rgba(255, 255, 255, 0.80)",
                  boxShadow: "0 8px 32px rgba(80, 80, 160, 0.08), 0 2px 8px rgba(0,0,0,0.04)",
                  textDecoration: "none",
                }}
                data-testid="contact-linkedin"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                  style={{
                    background: "hsl(var(--primary) / 0.12)",
                    color: "hsl(var(--primary))",
                  }}
                >
                  <Linkedin size={22} />
                </div>
                <div>
                  <div
                    className="text-xs uppercase tracking-widest font-semibold mb-1"
                    style={{ color: "hsl(var(--muted-foreground))" }}
                  >
                    LinkedIn
                  </div>
                  <div className="text-lg font-semibold" style={{ color: "hsl(var(--foreground))" }}>
                    Sachin — Product Designer
                  </div>
                </div>
                <ArrowUpRight size={20} className="ml-auto" style={{ color: "hsl(var(--border))" }} />
              </motion.a>
            </div>

            {/* Availability note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex items-center gap-3"
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: "#4ade80", boxShadow: "0 0 8px rgba(74,222,128,0.6)" }}
              />
              <span className="text-sm font-medium" style={{ color: "hsl(var(--foreground-subtle))" }}>
                Available for new projects · Usually responds within 24 hours
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
