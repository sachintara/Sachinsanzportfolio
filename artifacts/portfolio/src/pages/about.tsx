import { motion } from "framer-motion";
import { Link } from "wouter";
import { ABOUT_BIO_1, ABOUT_BIO_2, ABOUT_BIO_3, principles, experience } from "@workspace/content";

const labelClass = "mb-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground";

export default function About() {
  return (
    <div className="relative min-h-screen bg-background" style={{ fontFamily: "Inter, sans-serif" }}>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute rounded-full motion-safe:[animation:glass-drift1_40s_ease-in-out_infinite_alternate]"
          style={{ top: "-10%", left: "20%", width: "80vw", height: "80vw", background: "hsl(var(--orb-primary) / 0.28)", filter: "blur(90px)" }} />
        <div className="absolute rounded-full motion-safe:[animation:glass-drift2_55s_ease-in-out_infinite_alternate]"
          style={{ top: "5%", right: "-15%", width: "65vw", height: "65vw", background: "hsl(var(--orb-pink) / 0.18)", filter: "blur(90px)" }} />
        <div className="absolute rounded-full motion-safe:[animation:glass-drift3_70s_ease-in-out_infinite_alternate]"
          style={{ bottom: "-20%", left: "5%", width: "70vw", height: "70vw", background: "hsl(var(--orb-teal) / 0.14)", filter: "blur(90px)" }} />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-8 pt-28 md:px-16 md:pt-36 lg:px-24">
        <motion.header initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}
          className="mb-16 md:mb-24">
          <p className={labelClass}>About</p>
          <h1 className="mb-6 text-5xl font-semibold leading-tight tracking-tight text-foreground lg:text-7xl">
            I’m <span className="text-primary">Sachin Raj.</span>
          </h1>
          <div className="max-w-2xl space-y-4 text-base leading-relaxed md:text-xl"
            style={{ color: "hsl(var(--foreground-subtle))" }}>
            <p>{ABOUT_BIO_1}</p>
            <p>{ABOUT_BIO_2}</p>
            <p>{ABOUT_BIO_3}</p>
          </div>
          <Link href="/resume" className="mt-6 inline-block font-medium text-primary underline underline-offset-4">
            View my résumé
          </Link>
        </motion.header>

        <section aria-labelledby="about-experience" className="mb-16 md:mb-24">
          <h2 id="about-experience" className={labelClass}>Experience</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {experience.map((job) => (
              <article key={job.company} className="glass-card rounded-3xl p-6 md:p-7">
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold text-foreground">{job.company}</h3>
                  <p className="text-xs font-medium text-muted-foreground">{job.year}</p>
                </div>
                <p className="mb-2 text-sm font-semibold text-primary">{job.role}</p>
                <p className="text-sm leading-relaxed" style={{ color: "hsl(var(--foreground-subtle))" }}>{job.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="about-approach" className="max-w-3xl">
          <h2 id="about-approach" className={labelClass}>How I work</h2>
          <div className="divide-y divide-border border-y border-border">
            {principles.map((principle) => (
              <div key={principle.title} className="grid gap-2 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-8">
                <h3 className="text-base font-semibold text-foreground">{principle.title}</h3>
                <p className="text-base leading-relaxed" style={{ color: "hsl(var(--foreground-subtle))" }}>{principle.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-base leading-relaxed" style={{ color: "hsl(var(--foreground-subtle))" }}>
            I also make things on my own. <Link href="/work/aya" className="font-medium text-primary underline underline-offset-4">AYA</Link> is
            an independent banking prototype where I explored how a conversation could help someone understand their spending.
          </p>
        </section>
      </div>
    </div>
  );
}
