import { ExpandableScreenshot } from "@/components/ExpandableScreenshot";
import React, { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

// ─── Design tokens (CSS-var-aware for content; fixed for product UI) ──────────
const purple    = "#6B4EFF";
const purpleLt  = "rgba(107,78,255,0.09)";
const purpleBd  = "rgba(107,78,255,0.28)";
const surface   = "hsl(var(--card))";
const surfaceAlt = "hsl(var(--surface-alt))";
const border    = "hsl(var(--border))";
const txt       = "hsl(var(--foreground))";
const txtSub    = "hsl(var(--foreground-subtle))";
const txtMuted  = "hsl(var(--muted-foreground))";
const amberBg   = "rgba(245,197,66,0.10)";
const amberBd   = "rgba(245,197,66,0.45)";
const amberFg   = "#8A6914";
const mono      = "'JetBrains Mono', monospace";

// ─── Responsive CSS ───────────────────────────────────────────────────────────
const CSS = `
  .oe-wrapper {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 340px;
    gap: 64px;
    padding: 0 24px;
    align-items: start;
  }
  .oe-content-col {
    min-width: 0;
    max-width: 720px;
    padding: 80px 0 120px;
  }
  .oe-proto-col {
    position: sticky;
    top: 88px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    padding-top: 88px;
    height: fit-content;
  }
  .oe-persona-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin: 20px 0 24px;
  }
  .oe-learn-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin: 20px 0;
  }
  .oe-screens-duo {
    display: flex;
    gap: 16px;
    justify-content: center;
    margin: 24px 0;
    flex-wrap: wrap;
  }
  .oe-screens-quad {
    display: flex;
    gap: 10px;
    justify-content: center;
    margin: 24px 0;
    flex-wrap: wrap;
  }
  .oe-screens-trio {
    display: flex;
    gap: 14px;
    justify-content: center;
    margin: 24px 0;
    flex-wrap: wrap;
  }
  .oe-styled-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
    border-radius: 10px;
    overflow: hidden;
    border: 1px solid hsl(var(--border));
    margin: 20px 0 24px;
  }
  .oe-styled-table thead {
    background: #0F0D1A;
  }
  .oe-styled-table th {
    color: #fff;
    font-weight: 600;
    padding: 12px 16px;
    text-align: left;
    font-size: 12px;
    letter-spacing: 0.02em;
  }
  .oe-styled-table td {
    padding: 11px 16px;
    color: hsl(var(--foreground-subtle));
    border-bottom: 1px solid hsl(var(--border));
    font-size: 13px;
  }
  .oe-styled-table tr:nth-child(even) {
    background: hsl(var(--surface-alt));
  }
  .oe-styled-table tr:last-child td {
    border-bottom: none;
  }
  @media (max-width: 960px) {
    .oe-wrapper { grid-template-columns: 1fr; gap: 0; padding: 0 16px; }
    .oe-proto-col { position: static; order: -1; padding-top: 88px; margin-bottom: 40px; }
    .oe-content-col { max-width: 100%; padding-top: 24px; }
    .oe-persona-grid { grid-template-columns: 1fr; }
    .oe-learn-grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 480px) {
    .oe-screens-quad .oe-phone-img { width: calc(50% - 8px) !important; }
    .oe-screens-duo .oe-phone-img { width: 100% !important; max-width: 220px; }
  }
`;

// ─── Interactive Prototype Data ───────────────────────────────────────────────
const BASE = "https://raw.githubusercontent.com/sachintara/Event-register-app/main/";

type ScreenId =
  | "splash" | "sign-in" | "email-empty" | "email-filled"
  | "language" | "location" | "topics-empty" | "topics-selected"
  | "dashboard" | "dashboard-scrolled" | "create-event"
  | "ticket-single" | "ticket-multiple" | "ticket-custom"
  | "success" | "event-detail" | "kpis"
  | "filter-status" | "filter-sort" | "filter-updated"
  | "reports" | "reports-discount" | "reports-marketing"
  | "marketing-detail" | "notifications";

interface Hotspot { top: number; left: number; width: number; height: number; to: ScreenId; }
interface ScreenData { img: string; label: string; hotspots: Hotspot[]; }

const SCREENS: Record<ScreenId, ScreenData> = {
  "splash": {
    img: BASE + "Event_splash.png",
    label: "Splash",
    hotspots: [{ top: 0, left: 0, width: 100, height: 100, to: "sign-in" }],
  },
  "sign-in": {
    img: BASE + "Event_Sign%20In_Google_apple_FB.png",
    label: "Sign In",
    hotspots: [
      { top: 68, left: 5, width: 90, height: 12, to: "email-empty" },
      { top: 38, left: 5, width: 90, height: 22, to: "email-empty" },
    ],
  },
  "email-empty": {
    img: BASE + "Event_Welcome%20back%20sign%20in.png",
    label: "Email Sign In",
    hotspots: [
      { top: 55, left: 5, width: 90, height: 12, to: "email-filled" },
      { top: 63, left: 5, width: 90, height: 12, to: "language" },
    ],
  },
  "email-filled": {
    img: BASE + "Event_Welcome%20back%20sign%20in-1.png",
    label: "Sign In",
    hotspots: [{ top: 63, left: 5, width: 90, height: 12, to: "language" }],
  },
  "language": {
    img: BASE + "Event_Select%20your%20language.png",
    label: "Language",
    hotspots: [{ top: 83, left: 5, width: 90, height: 11, to: "location" }],
  },
  "location": {
    img: BASE + "Event_Select%20your%20language-1.png",
    label: "Location",
    hotspots: [
      { top: 83, left: 5, width: 90, height: 11, to: "topics-empty" },
      { top: 2, left: 2, width: 12, height: 6, to: "language" },
    ],
  },
  "topics-empty": {
    img: BASE + "Event_Select%20your%20language-2.png",
    label: "Topics",
    hotspots: [
      { top: 22, left: 0, width: 100, height: 58, to: "topics-selected" },
      { top: 2, left: 2, width: 12, height: 6, to: "location" },
    ],
  },
  "topics-selected": {
    img: BASE + "Event_Select%20your%20language-3.png",
    label: "Topics Selected",
    hotspots: [
      { top: 83, left: 5, width: 90, height: 11, to: "dashboard" },
      { top: 2, left: 2, width: 12, height: 6, to: "topics-empty" },
    ],
  },
  "dashboard": {
    img: BASE + "Event_Landing_Home%20page.png",
    label: "Dashboard",
    hotspots: [
      { top: 79, left: 76, width: 18, height: 10, to: "create-event" },
      { top: 50, left: 0, width: 100, height: 38, to: "dashboard-scrolled" },
      { top: 89, left: 25, width: 25, height: 11, to: "filter-updated" },
      { top: 89, left: 50, width: 25, height: 11, to: "reports" },
      { top: 89, left: 75, width: 25, height: 11, to: "notifications" },
      { top: 89, left: 0, width: 25, height: 11, to: "dashboard" },
    ],
  },
  "dashboard-scrolled": {
    img: BASE + "Event_Landing_Home%20page-1.png",
    label: "Dashboard",
    hotspots: [
      { top: 79, left: 76, width: 18, height: 10, to: "create-event" },
      { top: 89, left: 0, width: 25, height: 11, to: "dashboard" },
      { top: 89, left: 25, width: 25, height: 11, to: "filter-updated" },
      { top: 89, left: 50, width: 25, height: 11, to: "reports" },
      { top: 89, left: 75, width: 25, height: 11, to: "notifications" },
      { top: 0, left: 0, width: 100, height: 45, to: "dashboard" },
    ],
  },
  "create-event": {
    img: BASE + "Event_create%20new%20event.png",
    label: "Create Event",
    hotspots: [
      { top: 88, left: 5, width: 90, height: 10, to: "ticket-single" },
      { top: 2, left: 3, width: 10, height: 5, to: "dashboard" },
    ],
  },
  "ticket-single": {
    img: BASE + "Event_create%20ticket.png",
    label: "Ticket Pricing",
    hotspots: [
      { top: 58, left: 5, width: 90, height: 10, to: "ticket-multiple" },
      { top: 84, left: 5, width: 90, height: 10, to: "ticket-custom" },
      { top: 3, left: 2, width: 12, height: 6, to: "create-event" },
    ],
  },
  "ticket-multiple": {
    img: BASE + "Event_create%20ticket-1.png",
    label: "Ticket Types",
    hotspots: [
      { top: 85, left: 5, width: 90, height: 10, to: "ticket-custom" },
      { top: 3, left: 2, width: 12, height: 6, to: "ticket-single" },
    ],
  },
  "ticket-custom": {
    img: BASE + "Event_create%20ticket-2.png",
    label: "Customise",
    hotspots: [
      { top: 86, left: 5, width: 90, height: 10, to: "success" },
      { top: 3, left: 2, width: 12, height: 6, to: "ticket-multiple" },
    ],
  },
  "success": {
    img: BASE + "Event_created%20Successfully.png",
    label: "Published!",
    hotspots: [{ top: 65, left: 10, width: 80, height: 12, to: "event-detail" }],
  },
  "event-detail": {
    img: BASE + "Event_created%20Successfully-1.png",
    label: "Event Detail",
    hotspots: [
      { top: 12, left: 82, width: 13, height: 5, to: "dashboard" },
      { top: 0, left: 0, width: 100, height: 12, to: "dashboard" },
      { top: 89, left: 0, width: 25, height: 11, to: "dashboard" },
      { top: 89, left: 25, width: 25, height: 11, to: "filter-updated" },
      { top: 89, left: 50, width: 25, height: 11, to: "reports" },
      { top: 89, left: 75, width: 25, height: 11, to: "notifications" },
    ],
  },
  "kpis": {
    img: BASE + "Event_detail_KPi%27s%20page.png",
    label: "Event KPIs",
    hotspots: [
      { top: 3, left: 2, width: 12, height: 6, to: "filter-updated" },
      { top: 89, left: 0, width: 25, height: 11, to: "dashboard" },
      { top: 89, left: 25, width: 25, height: 11, to: "filter-updated" },
      { top: 89, left: 50, width: 25, height: 11, to: "reports" },
      { top: 89, left: 75, width: 25, height: 11, to: "notifications" },
    ],
  },
  "filter-status": {
    img: BASE + "Event_filter_status.png",
    label: "Filter by Status",
    hotspots: [
      { top: 8, left: 50, width: 50, height: 8, to: "filter-sort" },
      { top: 87, left: 5, width: 90, height: 11, to: "filter-updated" },
      { top: 0, left: 0, width: 100, height: 8, to: "filter-updated" },
    ],
  },
  "filter-sort": {
    img: BASE + "Event_filter_Sort%20by.png",
    label: "Sort By",
    hotspots: [
      { top: 8, left: 0, width: 50, height: 8, to: "filter-status" },
      { top: 87, left: 5, width: 90, height: 11, to: "filter-updated" },
    ],
  },
  "filter-updated": {
    img: BASE + "Event_filter%20updated.png",
    label: "Events",
    hotspots: [
      { top: 15, left: 0, width: 100, height: 62, to: "kpis" },
      { top: 77, left: 75, width: 18, height: 10, to: "create-event" },
      { top: 89, left: 0, width: 25, height: 11, to: "dashboard" },
      { top: 89, left: 50, width: 25, height: 11, to: "reports" },
      { top: 89, left: 75, width: 25, height: 11, to: "notifications" },
      { top: 10, left: 80, width: 15, height: 7, to: "filter-status" },
    ],
  },
  "reports": {
    img: BASE + "Event_Reports.png",
    label: "Reports",
    hotspots: [
      { top: 10, left: 25, width: 25, height: 7, to: "reports-discount" },
      { top: 10, left: 50, width: 25, height: 7, to: "reports-marketing" },
      { top: 89, left: 0, width: 25, height: 11, to: "dashboard" },
      { top: 89, left: 25, width: 25, height: 11, to: "filter-updated" },
      { top: 89, left: 75, width: 25, height: 11, to: "notifications" },
    ],
  },
  "reports-discount": {
    img: BASE + "Event_Reports_Discount.png",
    label: "Discount Report",
    hotspots: [
      { top: 10, left: 0, width: 25, height: 7, to: "reports" },
      { top: 10, left: 50, width: 25, height: 7, to: "reports-marketing" },
      { top: 89, left: 0, width: 25, height: 11, to: "dashboard" },
      { top: 89, left: 75, width: 25, height: 11, to: "notifications" },
    ],
  },
  "reports-marketing": {
    img: BASE + "Event_Reports_Marketing.png",
    label: "Marketing Report",
    hotspots: [
      { top: 19, left: 0, width: 100, height: 72, to: "marketing-detail" },
      { top: 10, left: 0, width: 25, height: 7, to: "reports" },
      { top: 89, left: 0, width: 25, height: 11, to: "dashboard" },
      { top: 89, left: 75, width: 25, height: 11, to: "notifications" },
    ],
  },
  "marketing-detail": {
    img: BASE + "Event_Reports_Marketing_detailed%20view.png",
    label: "Attendee Detail",
    hotspots: [
      { top: 3, left: 2, width: 12, height: 6, to: "reports-marketing" },
      { top: 89, left: 0, width: 25, height: 11, to: "dashboard" },
    ],
  },
  "notifications": {
    img: BASE + "Event_notification.png",
    label: "Notifications",
    hotspots: [
      { top: 89, left: 0, width: 25, height: 11, to: "dashboard" },
      { top: 89, left: 25, width: 25, height: 11, to: "filter-updated" },
      { top: 89, left: 50, width: 25, height: 11, to: "reports" },
    ],
  },
};

// ─── Interactive Prototype Component ─────────────────────────────────────────
function InteractivePrototype() {
  const [current, setCurrent] = useState<ScreenId>("splash");
  const [history, setHistory] = useState<ScreenId[]>([]);
  const [imgSrc, setImgSrc] = useState(SCREENS["splash"].img);
  const [imgOpacity, setImgOpacity] = useState(1);
  const currentRef = useRef<ScreenId>("splash");

  function transitionTo(id: ScreenId) {
    setImgOpacity(0);
    setTimeout(() => {
      currentRef.current = id;
      setCurrent(id);
      setImgSrc(SCREENS[id].img);
    }, 100);
  }

  function navigate(to: ScreenId) {
    setHistory((h) => [...h, currentRef.current]);
    transitionTo(to);
  }

  function goBack() {
    setHistory((h) => {
      if (h.length === 0) return h;
      const prev = h[h.length - 1];
      transitionTo(prev);
      return h.slice(0, -1);
    });
  }

  function reset() {
    setHistory([]);
    transitionTo("splash");
  }

  const screen = SCREENS[current];
  const canGoBack = history.length > 0;

  // phone inner screen: 280 × 620 → matches 390:844 iPhone ratio at this width
  // (280 × 844/390 ≈ 606, cover scales up to fill 620, no vertical clip)
  const PHONE_W = 300;
  const PHONE_H = 648; // outer; inner screen = 628px → covers 390:844 ratio cleanly
  const PADDING  = 10;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      {/* Screen label */}
      <div style={{ fontFamily: mono, fontSize: 10, color: txtMuted, textTransform: "uppercase", letterSpacing: "0.05em", minHeight: 14 }}>
        {screen.label}
      </div>

      {/* Phone frame */}
      <div style={{
        width: PHONE_W, height: PHONE_H,
        background: "#111",
        borderRadius: 48,
        padding: PADDING,
        boxShadow: "0 28px 56px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.06) inset",
        position: "relative",
        flexShrink: 0,
        userSelect: "none",
      }}>
        {/* Dynamic island / notch */}
        <div style={{
          position: "absolute", top: PADDING + 8, left: "50%", transform: "translateX(-50%)",
          width: 90, height: 26, background: "#111", borderRadius: 14, zIndex: 20,
          pointerEvents: "none",
        }} />

        {/* Screen — fills frame, clips cleanly */}
        <div style={{
          width: "100%", height: "100%",
          borderRadius: 40, overflow: "hidden",
          background: "#fff",
          position: "relative",
        }}>
          {/* Image — object-fit cover + top-anchor: fills frame, no bottom clip */}
          <img
            src={imgSrc}
            alt={screen.label}
            loading="lazy"
            draggable={false}
            style={{
              width: "100%", height: "100%",
              objectFit: "cover", objectPosition: "top center",
              display: "block",
              opacity: imgOpacity,
              transition: "opacity 0.18s ease",
              pointerEvents: "none",
            }}
            onLoad={() => setImgOpacity(1)}
            onError={() => setImgOpacity(1)}
          />

          {/* Hotspot overlay — same size as screen */}
          <div style={{ position: "absolute", inset: 0, zIndex: 10 }}>
            {screen.hotspots.map((h, i) => (
              <div
                key={i}
                role="button"
                aria-label={`Go to ${SCREENS[h.to].label}`}
                onClick={() => navigate(h.to)}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(107,78,255,0.07)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "transparent";
                }}
                onMouseDown={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(107,78,255,0.20)";
                }}
                onMouseUp={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(107,78,255,0.07)";
                }}
                onTouchStart={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "rgba(107,78,255,0.20)";
                }}
                onTouchEnd={(e) => {
                  (e.currentTarget as HTMLDivElement).style.background = "transparent";
                  navigate(h.to);
                }}
                style={{
                  position: "absolute",
                  top: `${h.top}%`, left: `${h.left}%`,
                  width: `${h.width}%`, height: `${h.height}%`,
                  cursor: "pointer",
                  borderRadius: 6,
                  background: "transparent",
                  transition: "background 0.1s",
                  WebkitTapHighlightColor: "transparent",
                }}
              />
            ))}
          </div>
        </div>

        {/* Home indicator bar */}
        <div style={{
          position: "absolute", bottom: 7, left: "50%", transform: "translateX(-50%)",
          width: 90, height: 4, background: "rgba(255,255,255,0.35)", borderRadius: 2, zIndex: 20,
          pointerEvents: "none",
        }} />
      </div>

      {/* Controls */}
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 2 }}>
        <button
          onClick={goBack}
          disabled={!canGoBack}
          style={{
            fontFamily: mono, fontSize: 11, fontWeight: 600,
            padding: "7px 16px", borderRadius: 9,
            border: `1.5px solid ${purple}`,
            background: "transparent", cursor: canGoBack ? "pointer" : "not-allowed",
            color: purple, opacity: canGoBack ? 1 : 0.28,
            transition: "opacity 0.15s",
          }}
        >
          ← Back
        </button>
        <button
          onClick={reset}
          style={{
            fontFamily: mono, fontSize: 11, fontWeight: 600,
            padding: "7px 16px", borderRadius: 9,
            border: "1.5px solid hsl(var(--border))",
            background: "hsl(var(--card))", cursor: "pointer",
            color: txt,
          }}
        >
          ↺ Reset
        </button>
      </div>
      <div style={{ fontFamily: mono, fontSize: 10, color: txtMuted, textAlign: "center", letterSpacing: "0.06em", textTransform: "uppercase" }}>
        Tap elements to navigate
      </div>
    </div>
  );
}

// ─── Section Primitives ───────────────────────────────────────────────────────
function SNum({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 600, color: purple, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>
        Section {n}
      </div>
      <h2 style={{ fontSize: 26, fontWeight: 700, color: txt, letterSpacing: "-0.01em", lineHeight: 1.25, marginBottom: 16 }}>
        {children}
      </h2>
    </div>
  );
}

function Body({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <p style={{ color: txtSub, marginBottom: 14, lineHeight: 1.75, ...style }}>
      {children}
    </p>
  );
}

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      background: purpleLt, borderLeft: `3px solid ${purple}`,
      borderRadius: "0 10px 10px 0",
      padding: "16px 20px", margin: "20px 0 24px",
      fontSize: 14, color: txt, lineHeight: 1.65,
    }}>
      {children}
    </div>
  );
}

function PhoneImg({ src, alt, width = 220 }: { src: string; alt: string; width?: number }) {
  return (
    <div
      className="oe-phone-img"
      style={{
        display: "inline-block",
        width, borderRadius: 28, overflow: "hidden",
        boxShadow: "0 6px 24px rgba(0,0,0,0.10), 0 0 0 1px rgba(0,0,0,0.06)",
        verticalAlign: "top", flexShrink: 0,
      }}
    >
      <ExpandableScreenshot src={src} alt={alt} loading="lazy" decoding="async" style={{ width: "100%", display: "block" }} />
    </div>
  );
}

function ScreenCap({ children }: { children: React.ReactNode }) {
  return <div style={{ fontSize: 11, color: txtMuted, textAlign: "center", fontStyle: "italic", marginTop: 8 }}>{children}</div>;
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function OrgaEaseCaseStudy() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div style={{ background: "hsl(var(--background))", fontFamily: "Inter, -apple-system, sans-serif" }}>
      <style>{CSS}</style>

      <div className="oe-wrapper">

        {/* ── LEFT COLUMN: Case Study ─────────────────────────────────── */}
        <div className="oe-content-col">

          {/* COVER */}
          <div style={{
            background: "#0F0D1A",
            borderRadius: 16, padding: "56px 48px",
            marginBottom: 40, position: "relative", overflow: "hidden",
          }}>
            {/* Purple gradient orb */}
            <div style={{
              position: "absolute", top: "-50%", right: "-30%",
              width: "80%", height: "200%",
              background: "radial-gradient(ellipse, rgba(107,78,255,0.12) 0%, transparent 70%)",
              pointerEvents: "none",
            }} />
            <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 500, color: "#8B73FF", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>
              Case Study
            </div>
            <h1 style={{ fontSize: 42, fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", lineHeight: 1.1, marginBottom: 12 }}>
              OrgaEase
            </h1>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.70)", lineHeight: 1.6, maxWidth: 540, marginBottom: 28 }}>
              Designing a mobile-first event management experience — an independent design challenge
            </p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.50)", fontWeight: 500, marginBottom: 20 }}>
              Sachin Raj — Senior Product Designer
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["Independent Design Challenge", "Mobile iOS", "Event Management", "SaaS", "2–3 Days"].map((t) => (
                <span key={t} style={{
                  fontFamily: mono, fontSize: 10, fontWeight: 500,
                  color: "rgba(255,255,255,0.60)", background: "rgba(255,255,255,0.08)",
                  padding: "5px 10px", borderRadius: 6, letterSpacing: "0.02em",
                }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* CONTEXT CARD */}
          <div style={{
            background: amberBg, border: `1px solid ${amberBd}`,
            borderRadius: 12, padding: "24px 28px", marginBottom: 40,
          }}>
            <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: amberFg, letterSpacing: "0.10em", textTransform: "uppercase", marginBottom: 12 }}>
              Project Context
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 24px" }}>
              {[
                ["Project type", "Independent design challenge — not a client or shipped product"],
                ["Duration", "2–3 days"],
                ["Role", "End-to-end — Research, Personas, IA, Interaction Design, Visual Design"],
                ["Platform", "Mobile iOS"],
              ].map(([k, v]) => (
                <div key={k} style={{ fontSize: 13, color: txtSub }}>
                  <strong style={{ color: txt, fontWeight: 600 }}>{k}:</strong> {v}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid rgba(245,197,66,0.30)", fontSize: 13, color: purple, fontWeight: 500 }}>
              Use the interactive prototype on the right to experience the full app flow →
            </div>
          </div>

          {/* SECTION 01 */}
          <div style={{ marginBottom: 56 }}>
            <SNum n="01">The Challenge</SNum>
            <Body>A 2–3 day brief. An end-to-end design problem worth taking seriously.</Body>
            <Body>The brief was to design a mobile event management app for a Marketing and PR team of 5,000+ internal users whose existing tools were web-only, fragmented, and frustrating — for creating events, managing registrations, tracking ticket sales, and understanding performance.</Body>
            <Body>The constraint — 2–3 days — meant making fast, opinionated decisions. Every design choice has a reason.</Body>
            <div style={{ textAlign: "center", margin: "28px 0" }}>
              <PhoneImg src={BASE + "Event_splash.png"} alt="OrgaEase Splash Screen" width={220} />
            </div>
          </div>

          {/* SECTION 02 */}
          <div style={{ marginBottom: 56 }}>
            <SNum n="02">Understanding the Problem</SNum>
            <h3 style={{ fontSize: 18, fontWeight: 600, color: txt, marginBottom: 10, marginTop: 28 }}>The team had tools. The tools weren't working.</h3>
            <Body>On day one, I spoke with five people from the Marketing team. The picture that emerged was consistent: the problem wasn't a missing feature — it was accumulated friction across every step.</Body>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, margin: "20px 0 24px" }}>
              {[
                "Complex registration processes with too many steps",
                "No reliable way to track attendee registrations and ticket sales in real time",
                "Poor visibility into event performance metrics — data existed but wasn't actionable",
                "Inconsistent, confusing navigation across existing tools",
                "Manual processes causing delays and data errors",
              ].map((text, i) => (
                <div key={i} style={{
                  background: surface, border: `1px solid ${border}`,
                  borderRadius: 10, padding: "14px 18px",
                  display: "flex", alignItems: "flex-start", gap: 14,
                }}>
                  <div style={{
                    fontFamily: mono, fontSize: 11, fontWeight: 600, color: purple,
                    background: purpleLt, width: 28, height: 28, borderRadius: 8,
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div style={{ fontSize: 14, color: txtSub, lineHeight: 1.5 }}>{text}</div>
                </div>
              ))}
            </div>
            <Callout>
              <strong>The insight that shaped the entire design:</strong> the team needed a system that didn't just store event data — it needed to surface what that data means without them having to dig for it.
            </Callout>
          </div>

          {/* SECTION 03 */}
          <div style={{ marginBottom: 56 }}>
            <SNum n="03">The Users</SNum>
            <Body>Two users. One app. Different needs from the same data.</Body>
            <div className="oe-persona-grid">
              {[
                {
                  name: "Mark Wilson", role: "Event Manager",
                  goals: "Manage multiple events, track registrations, understand performance at a glance.",
                  pain: "Difficulty managing event details, no early warning for struggling events.",
                },
                {
                  name: "Sarah Thompson", role: "Creative Professional / Attendee",
                  goals: "Discover and register for design events quickly.",
                  pain: "Confusing registration, unclear event information.",
                },
              ].map((p) => (
                <div key={p.name} style={{ background: surface, border: `1px solid ${border}`, borderRadius: 12, padding: 20 }}>
                  <h4 style={{ fontSize: 15, fontWeight: 700, color: txt, marginBottom: 4 }}>{p.name}</h4>
                  <div style={{ fontSize: 12, color: txtMuted, marginBottom: 12 }}>{p.role}</div>
                  <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: purple, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>Goals</div>
                  <p style={{ fontSize: 13, color: txtSub, lineHeight: 1.55, marginBottom: 10 }}>{p.goals}</p>
                  <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: purple, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>Pain</div>
                  <p style={{ fontSize: 13, color: txtSub, lineHeight: 1.55, margin: 0 }}>{p.pain}</p>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 13, color: txtMuted, fontStyle: "italic" }}>
              The app is organiser-facing — Mark is the primary user. Sarah's experience shapes what the organiser manages, but this case study focuses on the organiser's journey.
            </p>
          </div>

          {/* SECTION 04 */}
          <div style={{ marginBottom: 56 }}>
            <SNum n="04">Competitive Landscape</SNum>
            <Body>Five tools. All partial solutions.</Body>
            <table className="oe-styled-table">
              <thead>
                <tr><th>Competitor</th><th>Strength</th><th>Gap</th></tr>
              </thead>
              <tbody>
                {[
                  ["Eventbrite", "Simple registration, wide adoption", "Limited customisation, expensive at scale"],
                  ["Cvent", "Advanced analytics, multi-channel", "Complex interface, high learning curve"],
                  ["Meetup", "Easy discovery, community-driven", "No robust ticketing, limited analytics"],
                  ["Hopin", "Virtual + hybrid events", "High cost, overwhelming for internal use"],
                  ["Zoho Backstage", "Integrated suite, email automation", "Basic analytics, limited design flexibility"],
                ].map(([comp, strength, gap]) => (
                  <tr key={comp}>
                    <td><strong>{comp}</strong></td>
                    <td>{strength}</td>
                    <td>{gap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Callout>No existing tool offered a genuinely mobile-first experience with strong real-time analytics and a simple creation flow — all in one place.</Callout>
          </div>

          {/* SECTION 05 */}
          <div style={{ marginBottom: 56 }}>
            <SNum n="05">Assumptions and Constraints</SNum>
            <Body>What I decided, and why, given 2–3 days.</Body>
            <table className="oe-styled-table">
              <thead>
                <tr><th>Assumption</th><th>Reasoning</th></tr>
              </thead>
              <tbody>
                {[
                  ["Mobile-first, iOS — not web-first", "Brief explicitly cited web-only tools as the pain point"],
                  ["Organiser is the primary user", "The app manages events — creation, analytics, reporting are the core"],
                  ["Analytics before creation complexity", "Limited visibility was the most consistently reported pain point"],
                  ["AI as assistance, not automation", "Two contextual touchpoints: description generation and \u201cNeed Attention\u201d alerts"],
                  ["Topic-based personalised onboarding", "Asking organisers what event types they run tailors the experience from day one"],
                ].map(([a, r]) => (
                  <tr key={a}><td>{a}</td><td>{r}</td></tr>
                ))}
              </tbody>
            </table>
            <div style={{ textAlign: "center", margin: "28px 0" }}>
              <PhoneImg src={BASE + "Event_Select%20your%20language-3.png"} alt="Topics Selection Screen" width={200} />
              <ScreenCap>Onboarding: topic selection personalises the dashboard from first launch</ScreenCap>
            </div>
          </div>

          {/* SECTION 06 */}
          <div style={{ marginBottom: 56 }}>
            <SNum n="06">Design Decisions</SNum>
            <Body>Five choices that shaped the product.</Body>

            {/* Decision 01 */}
            <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 12, padding: 24, margin: "20px 0" }}>
              <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: purple, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Decision 01</div>
              <h4 style={{ fontSize: 16, fontWeight: 700, color: txt, marginBottom: 10 }}>AI offered contextually, never forced</h4>
              <Body>The "Create my event faster with AI?" banner sits at the very top of the event creation form. It's optional — skippable if the organiser already knows what they want. A second AI touchpoint appears inside the Overview field: "Generate content using AI" — surfaced when a user faces a blank text box.</Body>
              <Body style={{ marginBottom: 0 }}>Two friction-heavy moments, two targeted AI shortcuts. Nowhere else.</Body>
            </div>

            <div className="oe-screens-duo">
              <PhoneImg src={BASE + "Event_create%20new%20event.png"} alt="Create Event with AI shortcut" />
              <PhoneImg src={BASE + "Event_create%20ticket-1.png"} alt="Ticket types" />
            </div>
            <ScreenCap>Left: AI shortcut at the exact moment it helps most. Right: Standard and VIP tiers appear only when the organiser enables them.</ScreenCap>

            {/* Decision 02 */}
            <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 12, padding: 24, margin: "20px 0" }}>
              <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: purple, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Decision 02</div>
              <h4 style={{ fontSize: 16, fontWeight: 700, color: txt, marginBottom: 10 }}>Progressive disclosure in ticket setup</h4>
              <Body style={{ marginBottom: 0 }}>The ticket pricing screen shows a single price field by default. One toggle — "Enable Multiple Ticket Types" — reveals the full Standard and VIP configuration only when needed. The default state stays clean. The complex state is accessible without being the default.</Body>
            </div>

            {/* Decision 03 */}
            <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 12, padding: 24, margin: "20px 0" }}>
              <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: purple, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Decision 03</div>
              <h4 style={{ fontSize: 16, fontWeight: 700, color: txt, marginBottom: 10 }}>Registration funnel as a first-class dashboard metric</h4>
              <Body style={{ marginBottom: 0 }}>Most dashboards show counts. OrgaEase shows a Registration Funnel — Viewed 54% → Clicked 34% → Completed 22% — per event, directly on the home screen. Below it, a proactive "Ask AI" prompt tied to the completion dip.</Body>
            </div>

            <div className="oe-screens-duo">
              <PhoneImg src={BASE + "Event_Landing_Home%20page.png"} alt="Dashboard above fold" />
              <PhoneImg src={BASE + "Event_Landing_Home%20page-1.png"} alt="Dashboard scrolled" />
            </div>
            <ScreenCap>Left: KPI overview with funnel. Right: "Need Attention" — AI surfaces struggling events with specific questions.</ScreenCap>

            {/* Decision 04 */}
            <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 12, padding: 24, margin: "20px 0" }}>
              <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: purple, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Decision 04</div>
              <h4 style={{ fontSize: 16, fontWeight: 700, color: txt, marginBottom: 10 }}>Proactive intelligence, not reactive data</h4>
              <Body style={{ marginBottom: 0 }}>Instead of showing all events, the dashboard surfaces a "Need Attention" section with AI-framed questions about struggling events. This changes the organiser's first question from "which event needs attention?" to already having the answer on screen.</Body>
            </div>

            {/* Decision 05 */}
            <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 12, padding: 24, margin: "20px 0" }}>
              <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: purple, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Decision 05</div>
              <h4 style={{ fontSize: 16, fontWeight: 700, color: txt, marginBottom: 10 }}>Six event lifecycle states</h4>
              <Body style={{ marginBottom: 0 }}>The filter includes: Published, Draft, Testing, Soldout, Cancelled, Pause. This reflects the real lifecycle of a managed event — not a simplified binary.</Body>
            </div>

            <div className="oe-screens-duo">
              <PhoneImg src={BASE + "Event_filter_status.png"} alt="Filter by status" />
              <PhoneImg src={BASE + "Event_detail_KPi%27s%20page.png"} alt="Per-event KPIs" />
            </div>
            <ScreenCap>Left: Six lifecycle states for precise event filtering. Right: Per-event analytics with Sales Overview, Revenue, and ticket-type breakdown.</ScreenCap>
          </div>

          {/* SECTION 07 */}
          <div style={{ marginBottom: 56 }}>
            <SNum n="07">The Final Experience</SNum>
            <Body>The complete app — end to end.</Body>

            <div className="oe-screens-quad">
              <PhoneImg src={BASE + "Event_splash.png"} alt="Splash" width={145} />
              <PhoneImg src={BASE + "Event_Select%20your%20language-3.png"} alt="Topics" width={145} />
              <PhoneImg src={BASE + "Event_Landing_Home%20page.png"} alt="Dashboard" width={145} />
              <PhoneImg src={BASE + "Event_create%20new%20event.png"} alt="Create Event" width={145} />
            </div>
            <ScreenCap>Splash → Personalised onboarding → Analytics dashboard → Event creation</ScreenCap>

            <div className="oe-screens-quad">
              <PhoneImg src={BASE + "Event_create%20ticket-1.png"} alt="Multi-tier tickets" width={145} />
              <PhoneImg src={BASE + "Event_created%20Successfully.png"} alt="Success" width={145} />
              <PhoneImg src={BASE + "Event_created%20Successfully-1.png"} alt="Event detail" width={145} />
              <PhoneImg src={BASE + "Event_notification.png"} alt="Notifications" width={145} />
            </div>
            <ScreenCap>Multi-tier ticketing → Published event → Event detail → Real-time alerts</ScreenCap>

            <div className="oe-screens-trio">
              <PhoneImg src={BASE + "Event_Reports.png"} alt="Reports" width={175} />
              <PhoneImg src={BASE + "Event_Reports_Marketing.png"} alt="Marketing report" width={175} />
              <PhoneImg src={BASE + "Event_detail_KPi%27s%20page.png"} alt="Per-event KPIs" width={175} />
            </div>
            <ScreenCap>Reports overview → Attendee marketing list → Deep per-event analytics</ScreenCap>
          </div>

          {/* SECTION 08 */}
          <div style={{ marginBottom: 56 }}>
            <SNum n="08">Key Interactions</SNum>
            <Body>Three moments worth highlighting.</Body>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, margin: "20px 0" }}>
              {[
                {
                  title: "01 — Registration funnel changes the first question",
                  body: "Most tools show '78 registrations.' OrgaEase shows Viewed → Clicked → Completed. The shift from a count to a funnel changes the first question from 'how many?' to 'where are people dropping off?' — a question that leads to action.",
                },
                {
                  title: "02 \u2014 \u201cNeed Attention\u201d reframes data as a question",
                  body: "Proactively surfacing underperforming events as specific questions ('why is conversion below 20%?') is the difference between a report and an alert. The organiser doesn't have to hunt for problems.",
                },
                {
                  title: "03 — Confetti acknowledges effort",
                  body: "Event creation is a multi-step process. The celebration screen on publish isn't decoration — it marks a clear transition from 'creating' to 'managing' and respects the effort it took to get there.",
                },
              ].map((c) => (
                <div key={c.title} style={{
                  background: surface, border: `1px solid ${border}`,
                  borderLeft: `3px solid ${purple}`,
                  borderRadius: "0 12px 12px 0", padding: "18px 20px",
                }}>
                  <h4 style={{ fontSize: 14, fontWeight: 700, color: txt, marginBottom: 6 }}>{c.title}</h4>
                  <p style={{ fontSize: 13, color: txtSub, lineHeight: 1.6, margin: 0 }}>{c.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 09 */}
          <div style={{ marginBottom: 56 }}>
            <SNum n="09">What I'd Validate Next</SNum>
            <Body>Four honest open questions.</Body>
            <ul style={{ listStyle: "none", padding: 0, margin: "20px 0" }}>
              {[
                "Does the Registration Funnel actually change behaviour? Does showing drop-off rates cause organisers to take action they otherwise wouldn't?",
                "Is the 3-step creation flow genuinely simple for first-time users? Which fields cause pause? Does the AI shortcut meaningfully reduce time-to-publish?",
                "Do 'Need Attention' AI questions feel helpful or alarming? The framing and frequency needs real-world calibration.",
                "What does the attendee side look like? The complete product requires a companion attendee registration experience that wasn't in scope for this challenge.",
              ].map((item, i) => (
                <li key={i} style={{
                  padding: "12px 0", borderBottom: `1px solid ${border}`,
                  display: "flex", gap: 12, alignItems: "flex-start",
                  fontSize: 14, color: txtSub, lineHeight: 1.6,
                }}>
                  <span style={{ fontFamily: mono, fontSize: 11, fontWeight: 600, color: purple, flexShrink: 0, marginTop: 2 }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* SECTION 10 */}
          <div style={{ marginBottom: 56 }}>
            <SNum n="10">Learnings</SNum>
            <Body>What 2–3 days of focused design sharpened.</Body>
            <div className="oe-learn-grid">
              {[
                { title: "Constraint forces prioritisation", body: "A 2–3 day window meant choosing what not to design. Deciding to focus on the organiser entirely made the rest of the work sharper." },
                { title: "The most useful thing analytics can do is ask a question", body: '"Need Attention" started as a list. It became more useful when framed as a question the organiser would want answered.' },
                { title: "AI fits best where the blank page problem is real", body: "Two AI touchpoints were chosen because they address specific friction moments. AI elsewhere in the app would have felt arbitrary." },
                { title: "Emotional moments are product decisions", body: "The confetti success screen is a signal that a meaningful action has been completed. In tools built for repetitive professional use, those moments build trust over time." },
              ].map((l, i) => (
                <div key={l.title} style={{ background: surface, border: `1px solid ${border}`, borderRadius: 12, padding: 18 }}>
                  <div style={{
                    fontFamily: mono, fontSize: 11, fontWeight: 600, color: purple,
                    background: purpleLt, width: 28, height: 28, borderRadius: 8,
                    display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10,
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h4 style={{ fontSize: 14, fontWeight: 700, color: txt, marginBottom: 6 }}>{l.title}</h4>
                  <p style={{ fontSize: 13, color: txtSub, lineHeight: 1.6, margin: 0 }}>{l.body}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ── RIGHT COLUMN: Interactive Prototype ─────────────────────── */}
        <div className="oe-proto-col">
          <InteractivePrototype />
        </div>

      </div>

      {/* Footer — View All Projects */}
      <section style={{ background: "hsl(var(--surface-dark))" }}>
        <Link
          href="/work"
          style={{ display: "block", maxWidth: 1200, margin: "0 auto", padding: "96px 24px", textAlign: "center", textDecoration: "none" }}
        >
          <span style={{
            fontFamily: mono, fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase",
            color: "hsl(var(--surface-dark-subtle))", display: "block", marginBottom: 16,
          }}>
            Up Next
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 24, fontSize: "clamp(32px,5vw,56px)", fontWeight: 600, letterSpacing: "-0.02em", color: "#fff" }}>
            View All Projects <ArrowRight size={48} strokeWidth={1.5} />
          </span>
        </Link>
      </section>
    </div>
  );
}
