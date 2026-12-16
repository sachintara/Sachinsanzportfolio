import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Linkedin } from "lucide-react";
import { useFeaturedProjects } from "@/hooks/use-projects";
import { SACHIN_LINKEDIN, HOME_EYEBROW_BADGE, HOME_HERO_BIO, YEARS_OF_EXPERIENCE } from "@workspace/content";

const MULBERRY_STYLES = `
  .mulberry-hero { position:relative; isolation:isolate; overflow:hidden; display:flex; align-items:center; min-height:515px; aspect-ratio:1440/734; container-type:inline-size; color:#fbf6ff; background:#211427; }
  .mulberry-art,.mulberry-dots,.mulberry-grain,.mulberry-shade { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; display:block; }
  .mulberry-art { inset:-4%; width:108%; height:108%; }
  .mulberry-dots { z-index:1; }
  .mulberry-grain { opacity:.17; mix-blend-mode:soft-light; background-size:160px; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath d='M0 0h160v160H0z' filter='url(%23n)'/%3E%3C/svg%3E"); }
  .mulberry-shade { z-index:2; background:linear-gradient(90deg,#0d0a1a57,#0e0a1b30 43%,transparent 72%); }
  .mulberry-copy { position:relative; z-index:3; margin:64px 0 0 6.67%; width:min(54%,765px); padding-block:clamp(28px,3.5cqw,51px); }
  .mulberry-eyebrow { font-size:clamp(9px,.81cqw,12px); letter-spacing:.145em; color:#f3bda8; text-transform:uppercase; font-weight:650; margin:0 0 clamp(14px,2cqw,28px); }
  .mulberry-copy h1 { font:400 clamp(45px,7.2cqw,100px)/1.02 Georgia,serif; letter-spacing:-.055em; margin:0 0 clamp(13px,1.7cqw,25px); white-space:nowrap; }
  .mulberry-copy h1 em { font-weight:400; color:#f0bca5; }
  .mulberry-bio { color:#e6deed; max-width:470px; margin:0 0 clamp(16px,2.25cqw,34px); font-weight:420; font-size:clamp(13px,1.32cqw,18px); line-height:1.6; }
  .mulberry-actions { display:flex; align-items:center; flex-wrap:wrap; gap:10px; }
  .mulberry-actions a { padding:10px 17px; border-radius:28px; min-height:40px; border:1px solid #e9daf543; display:inline-flex; align-items:center; gap:8px; font-weight:650; font-size:clamp(10px,.98cqw,14px); color:#faf4fe; }
  .mulberry-actions a:first-child { background:#eeebf8; color:#292139; border-color:transparent; }
  .mulberry-actions a:first-child:hover { background:#fff; }
  .mulberry-actions a:last-child:hover { background:#fff2; }
  .mulberry-actions a:focus-visible { outline:2px solid #f3bda8; outline-offset:4px; }
  .mulberry-hero .sweep { transform-box:fill-box; transform-origin:center; animation:mulberry-fold 39s ease-in-out infinite alternate; }
  .mulberry-hero .sheen { transform-box:fill-box; transform-origin:50% 65%; animation:mulberry-sheen 33s ease-in-out infinite alternate; }
  .mulberry-hero[data-offscreen="true"] :is(.sweep,.sheen) { animation-play-state:paused; }
  @keyframes mulberry-fold { to { transform:translate(-22px,11px) skewX(-1.2deg); } }
  @keyframes mulberry-sheen { to { transform:translate(-21px,13px) skewX(-1.5deg); } }
  @media (max-width:720px) {
    .mulberry-hero { min-height:562px; aspect-ratio:auto; }
    .mulberry-art { inset:-4% -4% -4% -24%; width:128%; }
    .mulberry-shade { background:linear-gradient(90deg,#130d2299,#1b122786 58%,#1d14283d); }
    .mulberry-copy { width:88%; margin:38px auto 0; padding:22px 0 0; }
    .mulberry-copy h1 { font-size:clamp(43px,11cqw,68px); margin-bottom:17px; white-space:normal; }
    .mulberry-copy h1 em { white-space:nowrap; }
    .mulberry-bio { font-size:14px; }
  }
  @media (prefers-reduced-motion:reduce) { .mulberry-hero :is(.sweep,.sheen) { animation:none; } }
`;

function MulberryHero() {
  const host = React.useRef<HTMLElement | null>(null);
  const canvas = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const root = host.current;
    const output = canvas.current;
    const ctx = output?.getContext("2d");
    if (!root || !output || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    let w = 0, h = 0, px = 0, py = 0, tx = 0, ty = 0;
    let visible = false, frame = 0, last = 0, time = 0;

    const ease = (low: number, high: number, value: number) => {
      const t = Math.max(0, Math.min(1, (value - low) / (high - low)));
      return t * t * (3 - 2 * t);
    };
    const draw = (move: boolean) => {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      if (move) { px += (tx - px) * .085; py += (ty - py) * .085; }
      if (reduced.matches) { px = 0; py = 0; }
      const step = Math.max(5, Math.min(8, w / 125));
      ctx.fillStyle = "#ffd3bc";
      for (let y = 0; y < h; y += step) {
        const v = y / h;
        for (let x = step * .5; x < w; x += step) {
          const u = x / w;
          const mask = (.11 + .89 * ease(.38, .9, u)) * ease(.09, .21, v) * (1 - ease(.71, .95, v));
          if (mask < .045) continue;
          const wave = Math.sin(u * 9 + v * 7 - time * .37) + .47 * Math.sin(u * 16 - v * 6 + time * .24);
          const depth = .75 + .25 * Math.cos(v * 6 - u * 2.8);
          const size = (.29 + .42 * mask) * depth * 1.75;
          ctx.globalAlpha = (.06 + .44 * mask) * depth;
          ctx.fillRect(
            x + px * (3 + 6 * mask) + Math.sin(v * 6 - time * .19) * 1.5 * mask,
            y + wave * (w > 650 ? 13 : 8) * mask + py * (3 + 4 * u) * mask,
            size, size,
          );
        }
      }
      ctx.globalAlpha = 1;
    };
    const resize = () => {
      const bounds = root.getBoundingClientRect();
      w = bounds.width;
      h = bounds.height;
      if (!(w && h)) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.4);
      output.width = Math.round(w * ratio);
      output.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(false);
    };
    const tick = (now: number) => {
      if (reduced.matches || document.hidden || !visible) { frame = 0; return; }
      if (now - last > 30) {
        time += last ? Math.min((now - last) / 1000, .065) : .035;
        last = now;
        draw(true);
      }
      frame = window.requestAnimationFrame(tick);
    };
    const update = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      root.dataset.offscreen = String(!visible || document.hidden);
      if (visible && !document.hidden && !reduced.matches) frame = window.requestAnimationFrame(tick);
      else draw(false);
    };
    const pointer = (event: PointerEvent) => {
      if (!fine.matches || reduced.matches || event.pointerType === "touch") return;
      const bounds = root.getBoundingClientRect();
      tx = (event.clientX - bounds.left) / bounds.width * 2 - 1;
      ty = (event.clientY - bounds.top) / bounds.height * 2 - 1;
    };
    const leave = () => { tx = 0; ty = 0; };
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    const size = new ResizeObserver(resize);
    intersection.observe(root);
    size.observe(root);
    resize();
    reduced.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    root.addEventListener("pointermove", pointer, { passive: true });
    root.addEventListener("pointerleave", leave, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      intersection.disconnect();
      size.disconnect();
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      root.removeEventListener("pointermove", pointer);
      root.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section className="mulberry-hero" ref={host} data-testid="mulberry-editorial-hero" aria-labelledby="mulberry-heading">
      <style>{MULBERRY_STYLES}</style>
      <svg className="mulberry-art" viewBox="0 0 1440 850" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs><linearGradient id="mulberry-base" x1="0" y1=".2" x2="1" y2=".84"><stop stopColor="#160e24"/><stop offset=".63" stopColor="#29182f"/><stop offset="1" stopColor="#411f38"/></linearGradient><linearGradient id="mulberry-fold" x1=".11" y1=".34" x2=".79" y2=".65"><stop stopColor="#21142d"/><stop offset=".27" stopColor="#462742"/><stop offset=".47" stopColor="#863e53"/><stop offset=".63" stopColor="#ca6c65"/><stop offset=".72" stopColor="#ddb08d"/><stop offset=".79" stopColor="#b26566"/><stop offset=".93" stopColor="#75445f"/><stop offset="1" stopColor="#43213f"/></linearGradient><linearGradient id="mulberry-shadow" x1=".11" y1=".31" x2=".9" y2=".52"><stop stopColor="#2c1934"/><stop offset=".43" stopColor="#5e2c4d"/><stop offset=".67" stopColor="#a35467"/><stop offset="1" stopColor="#37203d"/></linearGradient><linearGradient id="mulberry-thread" x1=".1" y1=".55" x2=".83" y2=".35"><stop stopColor="#893b64" stopOpacity="0"/><stop offset=".58" stopColor="#e7a790" stopOpacity=".55"/><stop offset="1" stopColor="#e3ab8e" stopOpacity=".03"/></linearGradient><filter id="mulberry-fblur"><feGaussianBlur stdDeviation="30"/></filter><filter id="mulberry-sblur"><feGaussianBlur stdDeviation="11"/></filter><clipPath id="mulberry-cl"><path d="M1079-73C1146 137 824 324 987 510C1102 640 1291 650 1330 933H1530V-73Z"/></clipPath></defs><path fill="url(#mulberry-base)" d="M0 0H1440V850H0z"/><g className="sweep"><path fill="#a94965" opacity=".4" filter="url(#mulberry-fblur)" d="M1244-88C1251 201 950 234 947 411C944 560 1131 647 1424 937H1539V-90Z"/><path fill="url(#mulberry-shadow)" d="M1079-73C1146 137 824 324 987 510C1102 640 1291 650 1330 933H1530V-73Z"/><path fill="url(#mulberry-fold)" d="M1336-90C1309 91 1235 199 1117 295C1022 371 947 447 1078 552C1141 603 1311 680 1402 956H1541V-90Z"/><path fill="url(#mulberry-shadow)" opacity=".79" d="M1490-45C1444 218 1193 321 1180 466C1166 601 1330 674 1465 920H1550V-45Z"/><path fill="none" stroke="url(#mulberry-thread)" strokeWidth="2" d="M1335-75C1316 91 1235 199 1117 295C1022 371 947 447 1078 552C1141 603 1311 680 1402 956"/><path fill="none" stroke="#e2ab91" strokeOpacity=".19" strokeWidth="2" d="M1560 35C1515 231 1331 350 1324 465C1318 561 1389 645 1491 729"/><g clipPath="url(#mulberry-cl)"><path className="sheen" fill="none" stroke="#ffdec0" strokeWidth="29" strokeOpacity=".19" filter="url(#mulberry-sblur)" d="M1315-36C1343 160 952 395 1103 516C1214 611 1385 715 1424 891"/></g></g></svg>
      <div className="mulberry-grain" aria-hidden="true" />
      <canvas className="mulberry-dots" ref={canvas} aria-hidden="true" />
      <div className="mulberry-shade" aria-hidden="true" />
      <div className="mulberry-copy">
        <p className="mulberry-eyebrow">{HOME_EYEBROW_BADGE}</p>
        <h1 id="mulberry-heading">Hi, I&apos;m <em>Sachin.</em></h1>
        <p className="mulberry-bio">{HOME_HERO_BIO}</p>
        <div className="mulberry-actions">
          <Link href="/work" data-testid="hero-cta-work">View My Work <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link href="/contact" data-testid="hero-cta-contact">Let&apos;s Connect</Link>
        </div>
      </div>
    </section>
  );
}

// Per-project visual identity: gradient + accent used in the card thumbnail
const projectVisuals: Record<string, { gradient: string; accent: string; thumbnail?: string }> = {
  shift: { gradient: "linear-gradient(130deg, #231b31, #553d72)", accent: "#d4c5ed", thumbnail: "/images/shift/shift-cover.svg" },
  aya:                    { gradient: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)", accent: "#a0a0ff", thumbnail: "/images/aya-thumbnail.png" },
  "kissflow-ai-workflow":  { gradient: "linear-gradient(135deg, #001a4d 0%, #0057e6 60%, #003a9e 100%)", accent: "#60a5fa", thumbnail: "/images/kissflow-ai-workflow-thumbnail.png" },
  "orgaease":              { gradient: "linear-gradient(135deg, #3d1f8a 0%, #6B4EFF 60%, #4c2dba 100%)", accent: "#8B73FF", thumbnail: "/images/orgaease-thumbnail.png" },
  "kissflow-app-builder": { gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", accent: "#6b9fff", thumbnail: "/images/kissflow-app-builder-thumbnail.png" },
  "superops-runbooks":    { gradient: "linear-gradient(135deg, #0c1e3c 0%, #0057e6 60%, #1a3a6e 100%)", accent: "#60a5fa", thumbnail: "/images/superops-thumbnail.png" },
};

const stats = [
  { value: YEARS_OF_EXPERIENCE, label: "Years of\nExperience" },
  { value: "20+", label: "Products\nDesigned"   },
  { value: "4",   label: "Companies\nWorked At" },
];

export default function Home() {
  const projects = useFeaturedProjects();
  return (
    <div
      className="min-h-screen relative"
      style={{ background: "hsl(var(--background))", fontFamily: "Inter, sans-serif" }}
    >
      <main className="relative z-10">

        <MulberryHero />

        {/* ── Stats Strip ── */}
        <section className="py-16 px-6 md:px-16 lg:px-24" data-testid="homepage-stats" style={{ background: "#fff" }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto flex items-center justify-between"
          >
            {stats.map((stat, i) => (
              <React.Fragment key={stat.value}>
                <div className="flex flex-col items-center text-center flex-1">
                  <span
                    className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-none mb-3"
                    style={{ color: "#222139", letterSpacing: "-0.02em" }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="text-xs uppercase tracking-widest font-semibold leading-relaxed"
                    style={{ color: "#626075", whiteSpace: "pre-line" }}
                  >
                    {stat.label}
                  </span>
                </div>
                {i < stats.length - 1 && (
                  <div
                    className="h-14 w-px mx-2 sm:mx-4"
                    style={{ background: "#ded9e7" }}
                  />
                )}
              </React.Fragment>
            ))}
          </motion.div>
        </section>

        {/* ── Selected Work ── */}
        <section
          id="work"
          className="py-24 lg:py-36 px-6 md:px-16 lg:px-24"
          style={{ background: "hsl(var(--surface-alt))" }}
        >
          <div className="max-w-7xl mx-auto">

            {/* Editorial heading */}
            <div className="flex items-end justify-between mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6 }}
              >
                <p
                  className="text-xs uppercase tracking-[0.25em] font-semibold mb-3"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                >
                  Selected Work
                </p>
                <h2
                  className="leading-none tracking-tight"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontStyle: "italic",
                    fontSize: "clamp(4rem, 8vw, 7rem)",
                    color: "hsl(var(--foreground))",
                    letterSpacing: "-0.03em",
                  }}
                >
                  Work.
                </h2>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="hidden md:flex flex-col items-end gap-1 pb-2"
              >
                <Link
                  href="/work"
                  className="flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-60"
                  style={{ color: "hsl(var(--primary))" }}
                  data-testid="link-view-all-work"
                >
                  View all projects <ArrowRight size={14} />
                </Link>
              </motion.div>
            </div>

            {/* 2-column card grid — 5 projects, last row has 1 card */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {projects.map((project, i) => {
                const vis = projectVisuals[project.id] ?? {
                  gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
                  accent: "#a0a0ff",
                };
                return (
                  <Link key={project.id} href={`/work/${project.slug}`} data-testid={`link-project-${project.slug}`} style={{ display: "block", height: "100%" }}>
                    <motion.article
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.65, delay: i * 0.1 }}
                      whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
                      className="group cursor-pointer flex flex-col h-full overflow-hidden"
                      style={{
                        borderRadius: "20px",
                        background: "hsl(var(--card))",
                        boxShadow: "0 4px 28px rgba(80,80,160,0.06), 0 1px 4px rgba(0,0,0,0.04)",
                        border: "1px solid hsl(var(--border) / 0.5)",
                      }}
                    >
                      {/* Thumbnail */}
                      <div
                        className="relative overflow-hidden"
                        style={{ aspectRatio: "16/9", background: vis.gradient }}
                      >
                        {/* Real thumbnail — shown when provided */}
                        {vis.thumbnail && (
                          <img
                            src={vis.thumbnail}
                            alt={project.title}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                        )}
                        {/* Decorative grid lines — gradient placeholder only */}
                        {!vis.thumbnail && (
                          <div
                            className="absolute inset-0 opacity-10"
                            style={{
                              backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,0.5) 40px, rgba(255,255,255,0.5) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.5) 40px, rgba(255,255,255,0.5) 41px)`,
                            }}
                          />
                        )}
                        {/* Glow orb — gradient placeholder only */}
                        {!vis.thumbnail && (
                          <div
                            className="absolute rounded-full"
                            style={{
                              width: "60%", height: "60%",
                              top: "20%", left: "30%",
                              background: `radial-gradient(circle, ${vis.accent}33 0%, transparent 70%)`,
                              filter: "blur(30px)",
                            }}
                          />
                        )}
                        {/* Project index number */}
                        <div
                          className="absolute top-5 left-6 font-mono text-xs font-medium tracking-widest"
                          style={{ color: "rgba(255,255,255,0.35)" }}
                        >
                          0{i + 1}
                        </div>
                        {/* Category pill */}
                        <div
                          className="absolute bottom-5 left-6 px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase"
                          style={{
                            background: "rgba(255,255,255,0.12)",
                            border: "1px solid rgba(255,255,255,0.25)",
                            color: "rgba(255,255,255,0.8)",
                            backdropFilter: "blur(8px)",
                          }}
                        >
                          {project.category}
                        </div>
                        {/* Year */}
                        <div
                          className="absolute bottom-5 right-6 font-mono text-xs"
                          style={{ color: "rgba(255,255,255,0.4)" }}
                        >
                          {project.year}
                        </div>

                        {/* Arrow reveal on hover */}
                        <motion.div
                          className="absolute top-5 right-6"
                          initial={{ opacity: 0, x: -4 }}
                          whileHover={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center"
                            style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)" }}
                          >
                            <ArrowRight size={14} color="white" />
                          </div>
                        </motion.div>
                      </div>

                      {/* Card body */}
                      <div className="p-7 lg:p-8 flex flex-col flex-1">
                        <h3
                          className="text-xl lg:text-2xl font-semibold mb-2 leading-snug group-hover:text-indigo-600 transition-colors duration-300"
                          style={{ color: "hsl(var(--foreground))" }}
                        >
                          {project.title}
                        </h3>
                        <p
                          className="text-sm leading-relaxed mb-5 flex-1"
                          style={{ color: "hsl(var(--foreground-xfaint))" }}
                        >
                          {project.description}
                        </p>
                        <div className="flex items-center gap-2">
                          <span
                            className="text-xs font-semibold"
                            style={{ color: "hsl(var(--primary))" }}
                          >
                            {project.impact}
                          </span>
                        </div>
                      </div>
                    </motion.article>
                  </Link>
                );
              })}
            </div>

            {/* Mobile view-all link */}
            <div className="mt-10 flex md:hidden justify-center">
              <Link
                href="/work"
                className="flex items-center gap-2 text-sm font-semibold"
                style={{ color: "hsl(var(--primary))" }}
              >
                View all projects <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Let's Connect ── */}
        <section
          id="contact"
          className="py-32 lg:py-44 px-6 md:px-16 lg:px-24 text-center"
          style={{ background: "hsl(var(--surface-dark))" }}
        >
          <div className="max-w-3xl mx-auto flex flex-col items-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7 }}
              className="text-5xl lg:text-7xl font-semibold tracking-tight text-white mb-6"
            >
              Let's work together.
            </motion.h2>
            <p className="text-xl lg:text-2xl mb-16" style={{ color: "hsl(var(--foreground-subtle))" }}>
              Open to senior design roles and select advisory projects.
            </p>
            <Link href="/contact" data-testid="footer-cta-contact">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-lg mb-20 cursor-pointer"
                style={{ background: "#fff", color: "hsl(238 29% 8%)" }}
              >
                Send a message <ArrowRight size={20} />
              </motion.span>
            </Link>

            <div className="flex gap-10" style={{ color: "hsl(var(--surface-dark-subtle))" }}>
              <a href={SACHIN_LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white transition-colors">
                <Linkedin size={26} />
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
