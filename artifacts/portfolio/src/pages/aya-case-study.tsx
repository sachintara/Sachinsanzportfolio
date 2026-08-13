import React, { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// ─── Design tokens — CSS-var-aware (portfolio theme adapts; phone screens are product mockups) ───
const blue      = "#0057e6";
const blueLt    = "rgba(0, 87, 230, 0.10)";
const surface   = "hsl(var(--card))";
const surfaceAlt = "hsl(var(--surface-alt))";
const border    = "hsl(var(--border))";
const txt       = "hsl(var(--foreground))";
const txtSub    = "hsl(var(--foreground-subtle))";
const txtMuted  = "hsl(var(--muted-foreground))";
const positiveFg = "#059669";
const positiveBg = "rgba(5, 150, 105, 0.10)";
const positiveBd = "rgba(5, 150, 105, 0.30)";
const criticalFg = "#dc2626";
const criticalBg = "rgba(220, 38, 38, 0.10)";
const cautionFg  = "#d97706";
const cautionBg  = "rgba(217, 119, 6, 0.10)";
const cautionBd  = "rgba(217, 119, 6, 0.35)";
const infoBg    = "rgba(37, 99, 235, 0.10)";
const infoBd    = "rgba(37, 99, 235, 0.30)";
const gradBlue  = "linear-gradient(135deg, #0057e6, #7c3aed)";
const mono      = "'JetBrains Mono', monospace";

// ─── Responsive CSS ────────────────────────────────────────────────────────────
const RESPONSIVE_CSS = `
  .aya-wrapper {
    max-width: 1200px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 320px; gap: 64px;
    padding: 112px 24px 80px;
  }
  .aya-phone-col {
    position: sticky; top: 88px; height: fit-content;
    display: flex; flex-direction: column; align-items: center; gap: 16px;
  }
  .aya-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .aya-grid-3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; }
  .aya-grid-2-dark { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .aya-learn-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .aya-comp-table { width: 100%; border-collapse: collapse; font-size: 13px; }
  .aya-comp-table th {
    font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 500;
    text-transform: uppercase; letter-spacing: 1px; color: hsl(var(--muted-foreground));
    text-align: left; padding: 8px 12px; border-bottom: 2px solid hsl(var(--border));
  }
  .aya-comp-table td {
    padding: 10px 12px; border-bottom: 1px solid hsl(var(--border) / 0.5);
    color: hsl(var(--foreground-subtle)); vertical-align: top;
  }
  .aya-comp-table td:first-child { font-weight: 600; color: hsl(var(--foreground)); white-space: nowrap; }
  .aya-principles-table { width: 100%; border-collapse: collapse; }
  .aya-principles-table td { padding: 12px 16px; border-bottom: 1px solid hsl(var(--border) / 0.5); vertical-align: top; font-size: 13px; }
  .aya-principles-table td:first-child { font-weight: 600; color: hsl(var(--foreground)); width: 36%; }
  .aya-principles-table td:last-child { color: hsl(var(--foreground-subtle)); }
  .aya-state-machine {
    display: flex; flex-wrap: wrap; gap: 4px; align-items: center;
    padding: 14px 16px; background: hsl(var(--card));
    border: 1px solid hsl(var(--border)); border-radius: 8px; margin: 20px 0;
  }
  @media (max-width: 860px) {
    .aya-wrapper { grid-template-columns: 1fr; gap: 0; padding: 100px 16px 64px; }
    .aya-phone-col { position: static; order: -1; margin-bottom: 40px; }
    .aya-grid-2 { grid-template-columns: 1fr; }
    .aya-grid-3 { grid-template-columns: 1fr 1fr; }
    .aya-grid-2-dark { grid-template-columns: 1fr; }
    .aya-learn-grid { grid-template-columns: 1fr; }
    .aya-comp-table th, .aya-comp-table td { font-size: 12px; padding: 8px; }
  }
  @media (max-width: 480px) {
    .aya-grid-3 { grid-template-columns: 1fr; }
  }
`;

// ─── Phone Screens ─────────────────────────────────────────────────────────────
function LoginScreen() {
  return (
    <div style={{ background: "#0d1219", padding: "48px 20px 20px", display: "flex", flexDirection: "column", alignItems: "center", gap: 14, height: "100%" }}>
      <div style={{ width: 44, height: 44, background: gradBlue, borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 20, fontWeight: 700, marginTop: 16 }}>م</div>
      <div style={{ color: "#fff", fontSize: 20, fontWeight: 700, textAlign: "center" }}>Mal · مال</div>
      <div style={{ color: "#9ca3af", fontSize: 11, textAlign: "center", lineHeight: 1.4 }}>Your Shariah-compliant AI banking companion</div>
      <div style={{ background: "#1f2937", color: "#6b7280", fontSize: 10, padding: "4px 10px", borderRadius: 12 }}>🏦 CBUAE Regulated</div>
      <div style={{ width: 60, height: 60, border: "2px solid #2563eb", borderRadius: 15, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 8 }}>
        <div style={{ width: 28, height: 28, border: "2px solid #2563eb", borderRadius: 7 }} />
      </div>
      <div style={{ color: "#6b7280", fontSize: 10 }}>Sign in with Face ID</div>
      <div style={{ color: "#4b5563", fontSize: 10, display: "flex", alignItems: "center", gap: 8, width: "100%" }}>
        <div style={{ flex: 1, height: 1, background: "#1f2937" }} /> OR <div style={{ flex: 1, height: 1, background: "#1f2937" }} />
      </div>
      <div style={{ width: "100%", background: "#1a2035", border: "1px solid #1f2937", borderRadius: 8, padding: "9px 13px", fontSize: 12, color: "#6b7280" }}>demo@mal.ae</div>
      <div style={{ width: "100%", background: "#1a2035", border: "1px solid #1f2937", borderRadius: 8, padding: "9px 13px", fontSize: 12, color: "#6b7280" }}>••••••••</div>
      <div style={{ width: "100%", background: gradBlue, color: "#fff", borderRadius: 11, padding: "11px", fontSize: 13, fontWeight: 600, textAlign: "center" }}>Sign In</div>
    </div>
  );
}

function HomeScreen() {
  return (
    <div style={{ background: "#f8fafc", padding: "48px 14px 80px", height: "100%", position: "relative" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Good morning, Khalid 👋</span>
        <div style={{ width: 26, height: 26, background: gradBlue, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 700 }}>م</div>
      </div>
      <div style={{ background: "#0d1219", borderRadius: 14, padding: 18, marginBottom: 18 }}>
        <div style={{ fontSize: 10, color: "#9ca3af" }}>Current Balance</div>
        <div style={{ fontFamily: mono, fontSize: 22, fontWeight: 600, color: "#fff", margin: "3px 0" }}>AED 12,480.50</div>
        <div style={{ fontSize: 9, color: "#6b7280" }}>CBUAE Regulated · Shariah-Compliant</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 18 }}>
        {[{ icon: "↗", label: "Send" }, { icon: "⚡", label: "Pay Bills" }, { icon: "💳", label: "Cards" }, { icon: "🏦", label: "Accounts" }].map(a => (
          <div key={a.label} style={{ textAlign: "center" }}>
            <div style={{ width: 34, height: 34, background: "rgba(0,87,230,0.10)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 4px", fontSize: 13 }}>{a.icon}</div>
            <div style={{ fontSize: 9, color: "#6b7280" }}>{a.label}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 11, fontWeight: 600, color: "#111827", marginBottom: 8 }}>Recent transactions</div>
      {[{ icon: "🛒", name: "Groceries", amt: "-AED 145", pos: false }, { icon: "🚗", name: "Salik Toll", amt: "-AED 4", pos: false }, { icon: "💰", name: "Salary", amt: "+AED 12,000", pos: true }].map(t => (
        <div key={t.name} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: "1px solid #f3f4f6" }}>
          <div style={{ width: 26, height: 26, background: "#f3f4f6", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11 }}>{t.icon}</div>
          <div style={{ flex: 1, fontSize: 11, fontWeight: 500, color: "#111827" }}>{t.name}</div>
          <span style={{ fontFamily: mono, fontSize: 11, fontWeight: 500, color: t.pos ? "#059669" : "#111827" }}>{t.amt}</span>
        </div>
      ))}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "#fff", borderTop: "1px solid #e5e7eb", display: "flex", justifyContent: "space-around", alignItems: "center", padding: "8px 0 20px" }}>
        {[{ icon: "🏠", label: "Home", active: true }, { icon: "📊", label: "Accounts" }, { icon: null, label: "A", center: true }, { icon: "💳", label: "Cards" }, { icon: "📄", label: "Bills" }].map((n: any, i) =>
          n.center ? (
            <div key={i} style={{ width: 34, height: 34, background: gradBlue, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 700, marginTop: -10, boxShadow: "0 4px 12px rgba(0,87,230,0.3)" }}>A</div>
          ) : (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, fontSize: 9, color: n.active ? blue : "#6b7280" }}>
              <div style={{ fontSize: 13 }}>{n.icon}</div>{n.label}
            </div>
          )
        )}
      </div>
    </div>
  );
}

function AyaScreen() {
  return (
    <div style={{ background: "#f8fafc", padding: "48px 14px 60px", height: "100%", position: "relative" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
        <span style={{ fontSize: 15, color: "#111827" }}>←</span>
        <div style={{ flex: 1, textAlign: "center" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>Aya</div>
          <div style={{ fontSize: 9, color: "#6b7280" }}>AI Banking Companion</div>
        </div>
      </div>
      <div style={{ width: 30, height: 30, background: gradBlue, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 700, margin: "0 auto 10px" }}>A</div>
      <div style={{ background: "#fff", borderRadius: "14px 14px 14px 4px", padding: "11px 13px", fontSize: 11, color: "#111827", lineHeight: 1.6, boxShadow: "0 1px 4px rgba(0,0,0,0.05)", marginBottom: 10 }}>
        Good morning, Khalid. Your salary arrived yesterday — AED 12,000. Want to see where last month's money went?
      </div>
      <div style={{ textAlign: "right", marginBottom: 10 }}>
        <span style={{ display: "inline-block", background: blue, color: "#fff", fontSize: 11, fontWeight: 500, padding: "7px 12px", borderRadius: "14px 14px 4px 14px" }}>Yes, show me →</span>
      </div>
      <div style={{ background: "#fff", borderRadius: "14px 14px 14px 4px", padding: "11px 13px", fontSize: 11, color: "#111827", lineHeight: 1.6, boxShadow: "0 1px 4px rgba(0,0,0,0.05)", marginBottom: 10 }}>
        June was your best savings month in 3 months. You spent AED 8,200 — AED 800 less than May. Dining was up 20% though.
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {["Tell me more", "What about Zakat?", "How much can I send home?"].map(c => (
          <span key={c} style={{ fontSize: 10, padding: "5px 9px", background: "#fff", border: "1px solid #e5e7eb", borderRadius: 13, color: "#4b5563" }}>{c}</span>
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 28, left: 14, right: 14, background: "#fff", border: "1px solid #e5e7eb", borderRadius: 18, padding: "9px 13px", fontSize: 11, color: "#9ca3af" }}>Ask Aya anything...</div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "#fff", borderTop: "1px solid #e5e7eb", display: "flex", justifyContent: "space-around", alignItems: "center", padding: "8px 0 20px" }}>
        {[{ icon: "🏠", label: "Home" }, { icon: "📊", label: "Accounts" }, { center: true }, { icon: "💳", label: "Cards" }, { icon: "📄", label: "Bills" }].map((n: any, i) =>
          n.center ? (
            <div key={i} style={{ width: 34, height: 34, background: gradBlue, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 700, marginTop: -10, boxShadow: "0 4px 12px rgba(0,87,230,0.3)", outline: "3px solid rgba(0,87,230,0.25)", outlineOffset: 2 }}>A</div>
          ) : (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, fontSize: 9, color: "#6b7280" }}>
              <div style={{ fontSize: 13 }}>{n.icon}</div>{n.label}
            </div>
          )
        )}
      </div>
    </div>
  );
}

function BillsScreen() {
  return (
    <div style={{ background: "#f8fafc", padding: "48px 14px 80px", height: "100%", position: "relative" }}>
      <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 36, textAlign: "center" }}>Pay Bills</div>
      <div style={{ textAlign: "center", padding: "20px 0" }}>
        <div style={{ width: 52, height: 52, background: positiveBg, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px", fontSize: 22 }}>✓</div>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#111827", marginBottom: 3 }}>All bills paid</div>
        <div style={{ fontSize: 11, color: "#6b7280" }}>Nothing due right now</div>
      </div>
      <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 11, padding: 13, marginTop: 20, display: "flex", gap: 9, alignItems: "flex-start" }}>
        <div style={{ width: 22, height: 22, background: gradBlue, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>A</div>
        <div style={{ fontSize: 11, color: "#374151", lineHeight: 1.5 }}>Just say "pay my DEWA bill" in the chat — Aya handles it in seconds.</div>
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "#fff", borderTop: "1px solid #e5e7eb", display: "flex", justifyContent: "space-around", alignItems: "center", padding: "8px 0 20px" }}>
        {[{ icon: "🏠", label: "Home" }, { icon: "📊", label: "Accounts" }, { center: true }, { icon: "💳", label: "Cards" }, { icon: "📄", label: "Bills", active: true }].map((n: any, i) =>
          n.center ? (
            <div key={i} style={{ width: 34, height: 34, background: gradBlue, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 700, marginTop: -10, boxShadow: "0 4px 12px rgba(0,87,230,0.3)" }}>A</div>
          ) : (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, fontSize: 9, color: n.active ? blue : "#6b7280" }}>
              <div style={{ fontSize: 13 }}>{n.icon}</div>{n.label}
            </div>
          )
        )}
      </div>
    </div>
  );
}

function SendScreen() {
  return (
    <div style={{ background: "#f8fafc", padding: "48px 14px 80px", height: "100%", position: "relative" }}>
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 13, color: "#111827", marginBottom: 3 }}>←</div>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>Send Money · Step 1 of 3</div>
      </div>
      <div style={{ display: "flex", gap: 5, marginBottom: 18 }}>
        {[true, false, false].map((a, i) => <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: a ? blue : "#e5e7eb" }} />)}
      </div>
      <div style={{ fontSize: 12, fontWeight: 500, color: "#111827", marginBottom: 8 }}>Who are you sending to?</div>
      <div style={{ background: "#f3f4f6", border: "1px solid #e5e7eb", borderRadius: 9, padding: "9px 13px", fontSize: 11, color: "#9ca3af", marginBottom: 16 }}>Search name, IBAN, or phone</div>
      <div style={{ fontSize: 10, color: "#9ca3af", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 9 }}>Saved Payees</div>
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 11, padding: 13, display: "flex", alignItems: "center", gap: 11, marginBottom: 10 }}>
        <div style={{ width: 34, height: 34, background: "rgba(0,87,230,0.10)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", color: blue, fontWeight: 700, fontSize: 13 }}>F</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: "#111827" }}>Family — India 🇮🇳</div>
          <div style={{ fontSize: 10, color: "#9ca3af" }}>AED 1,500 / month</div>
        </div>
        <div style={{ background: blue, color: "#fff", fontSize: 10, fontWeight: 600, padding: "5px 11px", borderRadius: 7 }}>Transfer</div>
      </div>
      <div style={{ fontSize: 10, color: "#9ca3af", marginBottom: 10 }}>Rate: 1 AED = 22.8 INR · Arrives in 1–2 business days</div>
      <div style={{ borderLeft: `3px solid ${blue}`, padding: "9px 11px", background: "rgba(0,87,230,0.08)", borderRadius: "0 7px 7px 0", fontSize: 11, color: "#374151", lineHeight: 1.5 }}>
        Based on your balance, you can safely send up to <strong>AED 2,100</strong> this month.
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "#fff", borderTop: "1px solid #e5e7eb", display: "flex", justifyContent: "space-around", alignItems: "center", padding: "8px 0 20px" }}>
        {[{ icon: "🏠", label: "Home" }, { icon: "📊", label: "Accounts" }, { center: true }, { icon: "💳", label: "Cards" }, { icon: "📄", label: "Bills" }].map((n: any, i) =>
          n.center ? (
            <div key={i} style={{ width: 34, height: 34, background: gradBlue, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 700, marginTop: -10, boxShadow: "0 4px 12px rgba(0,87,230,0.3)" }}>A</div>
          ) : (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, fontSize: 9, color: "#6b7280" }}>
              <div style={{ fontSize: 13 }}>{n.icon}</div>{n.label}
            </div>
          )
        )}
      </div>
    </div>
  );
}

// ─── Screen routing ─────────────────────────────────────────────────────────────
type ScreenId = "login" | "home" | "aya" | "bills" | "send";

// Maps each data-section-id to the most relevant screen for that narrative beat
const SCREEN_MAP: Record<string, ScreenId> = {
  s01: "login",   // Context — the app's entry point; where every user starts
  s02: "home",    // Problem — the dashboard that banks build but users don't need
  s03: "bills",   // UAE Context — UAE-specific bill payment (DEWA, Etisalat, Du)
  s04: "home",    // Competitive Analysis — the home screen gaps competitors miss
  s05: "send",    // Persona — Khalid's highest-frequency pain point: remittance
  s06: "home",    // Three Approaches — the final architecture puts home at centre
  s07: "aya",     // Conversation Design — Aya's chat interface and patterns
  s08: "aya",     // Principles — the rules governing every Aya response
  s09: "home",    // What Was Built — the complete product, home as its anchor
  s10: "aya",     // Challenges — conversation design is where the hard problems live
  s11: "aya",     // Learnings — reflection on AI and conversation as a discipline
  closing: "login", // Closing CTA — a full circle back to the beginning
};

// ─── Phone Mockup — cross-fade between screens as sections enter the viewport ──
function PhoneMockup({ activeScreen }: { activeScreen: ScreenId }) {
  const allScreens: [ScreenId, React.ReactNode][] = [
    ["login", <LoginScreen />],
    ["home",  <HomeScreen />],
    ["aya",   <AyaScreen />],
    ["bills", <BillsScreen />],
    ["send",  <SendScreen />],
  ];
  return (
    <div style={{ width: 260, height: 540, background: "#111827", borderRadius: 42, padding: 10, boxShadow: "0 28px 56px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.05) inset" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 34, overflow: "hidden", position: "relative", background: "#0d1219" }}>
        {/* Dynamic Island */}
        <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)", width: 80, height: 24, background: "#111827", borderRadius: 12, zIndex: 20 }} />
        {/* Home Indicator */}
        <div style={{ position: "absolute", bottom: 6, left: "50%", transform: "translateX(-50%)", width: 88, height: 3, background: "rgba(255,255,255,0.25)", borderRadius: 2, zIndex: 20 }} />
        {/* All screens stacked — only active is visible; CSS opacity gives the cross-fade */}
        {allScreens.map(([id, node]) => (
          <div
            key={id}
            style={{
              position: "absolute", inset: 0, overflow: "hidden",
              opacity: id === activeScreen ? 1 : 0,
              transition: "opacity 0.55s ease",
              pointerEvents: id === activeScreen ? "auto" : "none",
              zIndex: id === activeScreen ? 2 : 1,
            }}
          >
            {node}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Primitives ────────────────────────────────────────────────────────────────
const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: blue, textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: 6 }}>{children}</div>
);
const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{ fontSize: 22, fontWeight: 700, color: txt, lineHeight: 1.3, marginBottom: 18, letterSpacing: "-0.3px" }}>{children}</h2>
);
const Body = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <p style={{ color: txtSub, marginBottom: 14, lineHeight: 1.75, maxWidth: 640, ...style }}>{children}</p>
);
const Callout = ({ children }: { children: React.ReactNode }) => (
  <div style={{ borderLeft: `3px solid ${blue}`, background: blueLt, padding: "15px 18px", borderRadius: "0 7px 7px 0", margin: "22px 0", fontSize: 14, color: txt, fontWeight: 500, lineHeight: 1.6 }}>{children}</div>
);
const Annotation = ({ items }: { items: [string, string][] }) => (
  <div style={{ background: surfaceAlt, border: `1px solid ${border}`, borderRadius: 8, padding: "14px 18px", margin: "16px 0 22px", fontSize: 12 }}>
    <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px", color: blue, marginBottom: 8 }}>Why / What / How</div>
    <dl style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "4px 12px" }}>
      {items.map(([dt, dd]) => (
        <React.Fragment key={dt}>
          <dt style={{ fontWeight: 600, color: txt, fontSize: 12 }}>{dt}</dt>
          <dd style={{ color: txtSub, fontSize: 12 }}>{dd}</dd>
        </React.Fragment>
      ))}
    </dl>
  </div>
);

// ─── Prototype launcher — popup with new-tab fallback ─────────────────────────
const PROTO_URL = "https://proto-evolve-1.preview.emergentagent.com/home";
function openProto(e: React.MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  const popup = window.open(PROTO_URL, "proto", "width=430,height=900");
  // If the browser blocked the popup, fall back to a normal new tab
  if (!popup || popup.closed || typeof popup.closed === "undefined") {
    window.open(PROTO_URL, "_blank", "noopener,noreferrer");
  }
}

// ─── Main component ────────────────────────────────────────────────────────────
export default function AyaCaseStudy() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>("login");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Switch the phone screen as each case-study section scrolls into view
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-section-id]");
    const obs = new IntersectionObserver(
      (entries) => {
        // Pick the entry that is most centred in the viewport
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => Math.abs(0.5 - a.intersectionRatio) - Math.abs(0.5 - b.intersectionRatio));
        if (visible.length > 0) {
          const id = (visible[0].target as HTMLElement).dataset.sectionId;
          if (id && SCREEN_MAP[id]) setActiveScreen(SCREEN_MAP[id]);
        }
      },
      // rootMargin clips top nav + keeps the trigger zone in the upper-middle viewport
      { threshold: [0.15, 0.35, 0.5], rootMargin: "-80px 0px -40% 0px" }
    );
    sections.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div style={{ background: "hsl(var(--background))", fontFamily: "Inter, -apple-system, sans-serif" }}>
      <style>{RESPONSIVE_CSS}</style>

      <div className="aya-wrapper">

        {/* ─── LEFT: Content column ─────────────────────────────────────────── */}
        <div style={{ minWidth: 0 }}>

          {/* Header */}
          <div data-section-id="s01" style={{ marginBottom: 40 }}>
            <h1 style={{ fontSize: "clamp(40px, 6vw, 56px)", fontWeight: 800, letterSpacing: "-2px", color: txt, marginBottom: 10, lineHeight: 1.05 }}>AYA</h1>
            <p style={{ fontSize: 17, color: txtSub, lineHeight: 1.6, marginBottom: 10 }}>An AI-first banking experience for the UAE — an independent product exploration</p>
            <p style={{ fontSize: 13, color: txtMuted, marginBottom: 14 }}>Sachin Raj — Product Designer</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 18 }}>
              {["Self-initiated", "Mobile iOS", "UAE", "AI product design", "Conversational UI", "0→1"].map(t => (
                <span key={t} style={{ fontFamily: mono, fontSize: 10, fontWeight: 500, background: surfaceAlt, border: `1px solid ${border}`, color: txtMuted, padding: "3px 9px", borderRadius: 20 }}>{t}</span>
              ))}
            </div>
            <div style={{ background: cautionBg, border: `1px solid ${cautionBd}`, borderRadius: 7, padding: "11px 15px", fontSize: 12, color: cautionFg, lineHeight: 1.5, marginBottom: 32 }}>
              Self-initiated product exploration. Not a client project. Not affiliated with any financial institution. All financial data in the prototype is simulated.
            </div>

            {/* Stats */}
            <div className="aya-grid-2" style={{ gap: 10, marginBottom: 52 }}>
              {[{ n: "42", l: "screens" }, { n: "19", l: "conversation flows" }, { n: "15", l: "conversation patterns" }, { n: "3", l: "architectural approaches" }].map(s => (
                <div key={s.n} style={{ textAlign: "center", padding: "18px 10px", background: surface, border: `1px solid ${border}`, borderRadius: 8 }}>
                  <span style={{ fontFamily: mono, fontSize: 26, fontWeight: 600, color: blue, display: "block" }}>{s.n}</span>
                  <span style={{ fontSize: 11, color: txtMuted, marginTop: 3, display: "block" }}>{s.l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ─── Live Prototype CTA ─────────────────────────────────────────────── */}
          <div style={{
            margin: "0 0 56px",
            borderRadius: 14,
            overflow: "hidden",
            position: "relative",
            background: "linear-gradient(160deg, #0a1628 0%, #0d1b38 60%, #0f1e2e 100%)",
            border: "1px solid rgba(0,87,230,0.25)",
            boxShadow: "0 0 0 1px rgba(255,255,255,0.04) inset, 0 24px 48px rgba(0,0,0,0.25)",
          }}>
            {/* Ambient glow */}
            <div style={{ position: "absolute", top: -60, left: "50%", transform: "translateX(-50%)", width: 300, height: 180, background: "rgba(0,87,230,0.12)", borderRadius: "50%", filter: "blur(40px)", pointerEvents: "none" }} />

            <div style={{ padding: "36px 36px 32px", position: "relative", zIndex: 1 }}>
              {/* Top row */}
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <div style={{ width: 36, height: 36, background: gradBlue, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 18, fontWeight: 700, flexShrink: 0 }}>م</div>
                <div>
                  <div style={{ color: "#fff", fontSize: 14, fontWeight: 600, lineHeight: 1.2 }}>Mal · مال</div>
                  <div style={{ fontFamily: mono, fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: "0.5px", textTransform: "uppercase" }}>AI Banking Companion · Interactive Prototype</div>
                </div>
                <span style={{ marginLeft: "auto", fontFamily: mono, fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px", background: positiveBg, border: `1px solid ${positiveBd}`, color: positiveFg, padding: "4px 10px", borderRadius: 20, flexShrink: 0 }}>Live ↗</span>
              </div>

              {/* Headline */}
              <h2 style={{ fontSize: "clamp(20px, 3vw, 26px)", fontWeight: 700, color: "#fff", margin: "0 0 10px", letterSpacing: "-0.3px", lineHeight: 1.2 }}>
                Experience AYA before reading about it.
              </h2>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.65, margin: "0 0 24px", maxWidth: 500 }}>
                This is a fully interactive, high-fidelity prototype — not a slide deck or a mockup image. Tap the Aya tab, ask about spending, request a remittance. Every flow is connected. Every response is intentional.
              </p>

              {/* Stats row */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginBottom: 26 }}>
                {[
                  { n: "42", l: "screens" },
                  { n: "19", l: "conversation flows" },
                  { n: "15", l: "patterns" },
                ].map(s => (
                  <div key={s.n} style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span style={{ fontFamily: mono, fontSize: 22, fontWeight: 600, color: "#fff" }}>{s.n}</span>
                    <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{s.l}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
                <a
                  href={PROTO_URL}
                  onClick={openProto}
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex", alignItems: "center", gap: 10,
                    background: gradBlue, color: "#fff",
                    fontSize: 15, fontWeight: 600, textDecoration: "none",
                    padding: "13px 32px", borderRadius: 10,
                    boxShadow: "0 4px 20px rgba(0,87,230,0.45)",
                    transition: "opacity 0.2s, transform 0.15s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.opacity = "0.88"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  Launch Live Prototype <ArrowRight size={16} />
                </a>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", lineHeight: 1.5 }}>
                  Opens in a phone-sized window · No sign-up · Simulated data
                </span>
              </div>
            </div>
          </div>

          {/* §01 — Context */}
          <section data-section-id="s02" style={{ marginBottom: 56, paddingBottom: 56, borderBottom: `1px solid ${border}` }}>
            <SectionLabel>Section 01 — Context</SectionLabel>
            <H2>I wasn't looking for a brief. I was looking for a hard problem.</H2>
            <Body>A LinkedIn post about an AI Banking Assistant for an Abu Dhabi government bank caught my attention — not because of the brief, but because the underlying question was genuinely interesting: what would a banking experience actually look like if you designed it around AI from the beginning?</Body>
            <Body>Most AI banking products are disappointing — not because of the technology, but because of the conversation design. They answer questions without understanding context. They forget what was said three turns ago. Every interaction is treated as isolated, when the reality of someone's financial life is deeply continuous.</Body>
            <Body>I decided to treat it as a problem worth genuinely understanding — not an assignment to complete. No client. No deadline. Just questions, followed wherever the thinking led.</Body>
            <Callout>"This is not a client project. This is what happens when a designer gets genuinely curious about a problem and refuses to stop at the surface."</Callout>
          </section>

          {/* §02 — Problem */}
          <section data-section-id="s03" style={{ marginBottom: 56, paddingBottom: 56, borderBottom: `1px solid ${border}` }}>
            <SectionLabel>Section 02 — Problem</SectionLabel>
            <H2>Banking apps are built for the bank, not the person.</H2>
            <Body>Most banking applications are ledgers with a navigation menu. They tell you what happened — they rarely help you understand what it means. Organised around the bank's product categories, not around how people actually think about their money.</Body>
            <Body>Adding AI to that structure produces a chatbot grafted onto an existing interface. It can answer things, sometimes correctly, but it has no context about the user's financial life and can't carry a conversation across sessions.</Body>

            <div className="aya-grid-2" style={{ margin: "22px 0" }}>
              <div style={{ padding: 18, borderRadius: 8, border: `1px solid ${border}`, background: surfaceAlt }}>
                <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 7, color: txt }}>The standard approach</h4>
                <p style={{ fontSize: 13, color: txtSub, margin: 0, lineHeight: 1.65 }}>AI as a floating button in the corner. A secondary feature positioned after the main dashboard. Users build habits around the dashboard. The AI becomes the thing they never tapped by week three.</p>
              </div>
              <div style={{ padding: 18, borderRadius: 8, border: `1px solid rgba(0,87,230,0.35)`, background: blueLt }}>
                <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 7, color: txt }}>The question worth answering</h4>
                <p style={{ fontSize: 13, color: txtSub, margin: 0, lineHeight: 1.65 }}>What if AI were the product — and the banking features existed in service of it? Not where do we put the AI. But what is the AI's relationship to everything else?</p>
              </div>
            </div>

            <Callout>"The opportunity wasn't a feature — it was an architecture problem. Not 'where do we put the AI?' but 'what if the AI was the product?'"</Callout>
            <Annotation items={[
              ["Why this framing:", "Most AI banking products fail at the architecture level, not the technology level."],
              ["What it revealed:", "The real design challenge is structural — where AI lives in the product hierarchy determines whether users adopt it."],
              ["Design implication:", "The architecture must be designed AI-first, not AI-added."],
            ]} />
          </section>

          {/* §03 — UAE Context */}
          <section data-section-id="s04" style={{ marginBottom: 56, paddingBottom: 56, borderBottom: `1px solid ${border}` }}>
            <SectionLabel>Section 03 — Context</SectionLabel>
            <H2>A specific geography creates specific design problems.</H2>
            <Body>The UAE's financial context creates five conditions that don't appear in most banking product discussions — and each represents a real design problem that existing products haven't solved.</Body>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, margin: "22px 0" }}>
              {[
                { n: "01", h: "~90% of UAE residents are expatriates", p: "People with financial lives spanning countries, currencies, and families abroad. Remittance isn't an edge case — it's one of the highest-frequency banking actions in the country." },
                { n: "02", h: "Shariah compliance is mandatory", p: "No interest — profit-sharing structures instead. The language throughout a Shariah-compliant product isn't a feature label. It's infrastructure." },
                { n: "03", h: "Zakat is a financial obligation", p: "The Islamic annual wealth tax, calculated from real account balances. No UAE bank handles this natively — every one either ignores it or links to an external calculator." },
                { n: "04", h: "Ramadan creates a predictable spending shift", p: "30–40% increase every year, on a known date. No bank proactively helps users prepare for it." },
                { n: "05", h: "Remittance is buried everywhere", p: "One of the most frequent actions for UAE expats takes 4–6 screens in most apps — and never tells the user how much is actually safe to send." },
              ].map(c => (
                <div key={c.n} style={{ display: "grid", gridTemplateColumns: "32px 1fr", gap: 12, padding: 15, background: surface, border: `1px solid ${border}`, borderRadius: 8 }}>
                  <span style={{ fontFamily: mono, fontSize: 12, fontWeight: 600, color: blue, paddingTop: 2 }}>{c.n}</span>
                  <div>
                    <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 4, color: txt }}>{c.h}</h4>
                    <p style={{ fontSize: 13, color: txtSub, margin: 0, lineHeight: 1.65 }}>{c.p}</p>
                  </div>
                </div>
              ))}
            </div>

            <Annotation items={[
              ["Why the UAE specifically:", "These five constraints create a genuinely unique design problem that no existing product has solved comprehensively."],
              ["What it means for design:", "Cultural context isn't a localisation layer — it's a structural requirement that shapes every flow."],
              ["How it shaped the product:", "Zakat, Ramadan, and remittance became first-class features, not afterthoughts."],
            ]} />
          </section>

          {/* §04 — Competitive Analysis */}
          <section data-section-id="s05" style={{ marginBottom: 56, paddingBottom: 56, borderBottom: `1px solid ${border}` }}>
            <SectionLabel>Section 04 — Research</SectionLabel>
            <H2>What no competitor has solved.</H2>
            <Body>Six products were analysed across UAE and global markets. The research identified a consistent pattern: every product solves part of the problem, but none combine all of it.</Body>

            <div style={{ overflowX: "auto", margin: "22px 0" }}>
              <table className="aya-comp-table">
                <thead>
                  <tr><th>Competitor</th><th>Strength</th><th>Gap</th></tr>
                </thead>
                <tbody>
                  {[
                    ["Emirates NBD EVA", "Scale, Arabic support, human handoff", "Customer-support tool — not a financial insight assistant"],
                    ["Mashreq NEO", "Spending categorisation, monthly comparisons", "AI and spending features separated — never integrated"],
                    ["ADIB Money Tracker", "Closest Islamic banking competitor, cash-flow tracking", "Missing Zakat, Ramadan intelligence, AI integration"],
                    ["Cleo", "Strongest chat-first experience, proactive insights, memory", "Not a bank, not UAE-focused, no Islamic financial context"],
                    ["Bank of America Erica", "Extremely mature, proactive alerts, refund tracking", "Layer over traditional dashboard — feels generic at scale"],
                    ["Revolut AIR", "Contextual AI, strong privacy messaging", "Dashboard-adjacent, reactive, no UAE or Islamic localisation"],
                  ].map(([c, s, g]) => (
                    <tr key={c}><td>{c}</td><td>{s}</td><td>{g}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ background: positiveBg, border: `1px solid ${positiveBd}`, borderRadius: 7, padding: "14px 18px", margin: "22px 0", fontSize: 13, fontWeight: 500, color: positiveFg, lineHeight: 1.6 }}>
              No competitor combines chat-native financial insight, full banking capabilities, UAE cultural context, and Islamic financial intelligence. That combination is Mal's opening.
            </div>

            <p style={{ fontWeight: 600, marginBottom: 10, color: txt, fontSize: 13 }}>Top underserved needs:</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 9, margin: "0 0 8px" }}>
              {[
                '"How much can I safely send home this month?"',
                '"Where did my salary actually go?"',
                '"Am I on track to reach month-end without touching savings?"',
                '"When is Ramadan and how much should I set aside?"',
                '"What do I owe in Zakat this year?"',
                '"Does this bank understand Islamic finance or just say it does?"',
              ].map(q => (
                <span key={q} style={{ background: surface, border: `1px solid ${border}`, borderRadius: 20, padding: "7px 14px", fontSize: 12, color: txtSub, fontStyle: "italic" }}>{q}</span>
              ))}
            </div>
          </section>

          {/* §05 — Persona */}
          <section data-section-id="s06" style={{ marginBottom: 56, paddingBottom: 56, borderBottom: `1px solid ${border}` }}>
            <SectionLabel>Section 05 — Persona</SectionLabel>
            <H2>Designing for one person, so you can design for many.</H2>
            <Body>Rather than working with abstract segments, one specific person was defined and held in mind throughout every decision — not as a limitation, but as a precision tool.</Body>

            <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 11, padding: 22, margin: "22px 0" }}>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 3, color: txt }}>Khalid Al-Mansoori</h3>
              <p style={{ fontSize: 12, color: txtMuted, marginBottom: 14 }}>Operations Manager · Emirates Group · Abu Dhabi, UAE</p>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {[
                  "AED 12,000/month salary, direct deposit",
                  "Sends AED 1,500 home to family in India monthly",
                  "Pays DEWA, Etisalat, Du — all manually",
                  "Shariah-compliant banking, no credit interest",
                  "Calculates Zakat annually, often uncertain of the exact amount",
                ].map(li => (
                  <li key={li} style={{ fontSize: 13, color: txtSub, padding: "4px 0", paddingLeft: 16, position: "relative" }}>
                    <span style={{ position: "absolute", left: 0, color: blue, fontWeight: 700 }}>·</span>{li}
                  </li>
                ))}
              </ul>
            </div>

            <p style={{ fontWeight: 600, marginBottom: 8, color: txt, fontSize: 13 }}>His real frustrations:</p>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 18px" }}>
              {[
                "He doesn't know how much he can safely send home this month.",
                "Spending feels high, but he can't see why.",
                "Ramadan always catches him financially unprepared.",
                "His bank app takes 4 taps to do what he does every single month.",
                "Nobody tells him if his savings habits are actually working.",
              ].map(f => (
                <li key={f} style={{ fontSize: 13, color: txtSub, padding: "5px 0 5px 18px", position: "relative", listStyle: "none" }}>
                  <span style={{ position: "absolute", left: 0, color: criticalFg, fontWeight: 700 }}>×</span>{f}
                </li>
              ))}
            </ul>

            <div style={{ fontSize: 12, color: txtMuted, fontStyle: "italic", margin: "16px 0", paddingLeft: 12, borderLeft: `2px solid ${border}` }}>
              Every design decision was tested against Khalid's life — "Would this actually help him? Would he understand it? Would he trust it?"
            </div>
            <Annotation items={[
              ["Why a single persona:", "Precision beats breadth — designing for one specific person produces sharper decisions than designing for 'expats.'"],
              ["What it enabled:", "Every flow could be validated against a concrete life — remittance frequency, salary timing, Zakat uncertainty."],
              ["How it shaped the product:", "Khalid's highest-frequency actions (remittance, bills, balance check) became the product's most accessible flows."],
            ]} />
          </section>

          {/* §06 — Approaches */}
          <section data-section-id="s07" style={{ marginBottom: 56, paddingBottom: 56, borderBottom: `1px solid ${border}` }}>
            <SectionLabel>Section 06 — Approach</SectionLabel>
            <H2>Three attempts. Two that taught me more than the one that worked.</H2>
            <Body>Understanding exactly why something breaks is more valuable than getting it right by instinct. Three distinct architectures were explored. The two that didn't work were the most useful thinking done on the project.</Body>

            {[
              {
                status: "rejected" as const,
                badge: "Rejected",
                title: "Approach 01 — Pure conversational interface",
                rows: [
                  ["What it was", "Chat-only. No balance visible. Just a clean conversation interface — ask Aya anything."],
                  ["Why it felt right", "Felt pure. Matched the vision of AI as the primary interaction model."],
                  ["Why it failed", "Nobody trusted it. The single most important thing a banking app communicates isn't AI capability — it's your balance. Removing the balance removed the anchor of trust. An AI that didn't show your balance wasn't a companion. It was a black box."],
                ],
                annotation: [
                  ["Why this was tested:", "Trust in an AI-only interface needed validation — not assumption."] as [string, string],
                  ["What it revealed:", "Balance visibility isn't a UI preference — it's a trust prerequisite in banking."] as [string, string],
                  ["Design implication:", "Any AI-first architecture must preserve financial anchors, not remove them."] as [string, string],
                ],
              },
              {
                status: "rejected" as const,
                badge: "Rejected",
                title: "Approach 02 — Standard dashboard + AI assistant",
                rows: [
                  ["What it was", "Conventional home screen with balance, traditional navigation, AI floating action button in the corner."],
                  ["Why it felt right", "Familiar. Safe. Matched user expectations for a banking app."],
                  ["Why it failed", "The AI was used once and forgotten. When AI is positioned as secondary, it behaves like secondary. Users built dashboard habits. The AI button became the thing they'd never tapped by week three."],
                ],
                annotation: [
                  ["Why this was tested:", "Familiarity reduces friction — a valid hypothesis to explore."] as [string, string],
                  ["What it revealed:", "Position signals priority. Secondary placement produces secondary behaviour."] as [string, string],
                  ["Design implication:", "You cannot make AI the product experience with a floating button."] as [string, string],
                ],
              },
              {
                status: "final" as const,
                badge: "Final approach",
                title: "Approach 03 — AI-first architecture: Aya at the centre",
                rows: [
                  ["What it is", "Balance visible on the home tab (restoring trust). Aya occupies the structurally central tab — elevated above the others in the navigation. Banking features exist as tools. Aya is the relationship."],
                  ["Why it works", "Both problems solved simultaneously. The balance is always accessible. Aya's central position in the navigation makes her the primary feature — not because of a button, but because of her position in the architecture itself."],
                ],
                annotation: [
                  ["Why this approach:", "Central navigation position creates habit — users build their banking behaviour around the central tab."] as [string, string],
                  ["Problem solved:", "Resolves both trust collapse (balance visible) and AI abandonment (structural priority)."] as [string, string],
                  ["UX improvement:", "Aya becomes the entry point users open instinctively — not an option they consider occasionally."] as [string, string],
                ],
              },
            ].map((a) => {
              const isRejected = a.status === "rejected";
              return (
                <React.Fragment key={a.title}>
                  <div style={{
                    borderRadius: 11, padding: 22, margin: "18px 0", border: `1px solid ${border}`,
                    background: surface, borderLeft: `4px solid ${isRejected ? criticalFg : positiveFg}`,
                  }}>
                    <span style={{
                      display: "inline-block", fontFamily: mono, fontSize: 10, fontWeight: 600,
                      textTransform: "uppercase", letterSpacing: "1px", padding: "3px 8px", borderRadius: 4, marginBottom: 11,
                      background: isRejected ? criticalBg : positiveBg,
                      color: isRejected ? criticalFg : positiveFg,
                    }}>{a.badge}</span>
                    <h4 style={{ fontSize: 15, fontWeight: 600, marginBottom: 14, color: txt }}>{a.title}</h4>
                    {a.rows.map(([label, text]) => (
                      <React.Fragment key={label}>
                        <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 500, color: txtMuted, textTransform: "uppercase", letterSpacing: "0.5px", marginTop: 10, marginBottom: 4 }}>{label}</div>
                        <p style={{ fontSize: 13, color: txtSub, margin: 0, lineHeight: 1.65 }}>{text}</p>
                      </React.Fragment>
                    ))}
                  </div>
                  <Annotation items={a.annotation} />
                </React.Fragment>
              );
            })}

            <Callout>"The question 'where do we put the AI?' was the wrong question. The right question was: 'what is the AI's relationship to everything else?' Once I answered that — the AI is a companion, the banking screens are tools she can help you use — the architecture became clear."</Callout>
          </section>

          {/* §07 — Conversation Design */}
          <section data-section-id="s08" style={{ marginBottom: 56, paddingBottom: 56, borderBottom: `1px solid ${border}` }}>
            <SectionLabel>Section 07 — Design</SectionLabel>
            <H2>Designing conversation is completely different from designing screens.</H2>
            <Body>Screen design has conventions — layouts, components, flows, states. Conversation doesn't work like that. A conversation is correct or wrong based on context that accumulated before it, on what the person was feeling, on what they expected the AI to know.</Body>
            <Body>The shift: stop designing screens and start designing patterns — every meaningful type of conversation that could happen between a person and a banking AI, including not just happy paths but the ways conversations actually fail.</Body>

            <div className="aya-grid-3" style={{ margin: "22px 0" }}>
              {[
                "01 Linear single-turn", "02 Multi-turn exploratory", "03 Context switch mid-conversation",
                "04 Clarification loop", "05 Progressive refinement", "06 Correction and recovery",
                "07 Ambiguous intent resolution", "08 Multi-intent single message", "09 Emotional reframe",
                "10 Interrupted and resumed", "11 Out-of-scope handling", "12 Confirmation resistance",
                "13 Proactive interruption", "14 Memory-triggered continuation", "15 Escalation to human",
              ].map(p => (
                <div key={p} style={{ fontFamily: mono, fontSize: 10, padding: "8px 10px", background: surface, border: `1px solid ${border}`, borderRadius: 6, color: txtSub }}>
                  <span style={{ color: blue, fontWeight: 600 }}>{p.slice(0, 2)}</span>{p.slice(2)}
                </div>
              ))}
            </div>

            <p style={{ fontWeight: 600, marginBottom: 8, color: txt, fontSize: 13 }}>Conversation State Machine:</p>
            <div className="aya-state-machine">
              {["IDLE", "GREETING", "EXPLORING", "RESOLVING", "CONFIRMING", "EXECUTING", "RECOVERING", "INTERRUPTED", "ESCALATING", "CLOSING"].map((s, i, arr) => (
                <React.Fragment key={s}>
                  <span style={{ fontFamily: mono, fontSize: 10, fontWeight: 500, padding: "4px 10px", background: blueLt, color: blue, borderRadius: 12 }}>{s}</span>
                  {i < arr.length - 1 && <span style={{ color: txtMuted, fontSize: 11 }}>→</span>}
                </React.Fragment>
              ))}
            </div>

            <div style={{ fontSize: 12, color: txtMuted, fontStyle: "italic", margin: "16px 0 22px", paddingLeft: 12, borderLeft: `2px solid ${border}` }}>
              The most common failure in AI conversation design is treating every turn as if it happens in isolation. The state the conversation is in completely changes what a response should do.
            </div>

            <p style={{ fontWeight: 600, marginBottom: 8, color: txt, fontSize: 13 }}>Three Memory Tiers:</p>
            <div className="aya-grid-3" style={{ margin: "0 0 22px" }}>
              {[
                { title: "Tier 1 — Within-session", text: "What Aya remembers during a single conversation.", critical: false },
                { title: "Tier 2 — Cross-session", text: "What persists across sessions as preference and context.", critical: false },
                { title: "Tier 3 — Never stored", text: "What should never be stored. An AI that remembers the emotional language you used in a stressful moment and references it later doesn't feel helpful. It feels like surveillance.", critical: true },
              ].map(t => (
                <div key={t.title} style={{ padding: 14, borderRadius: 8, border: `1px solid ${t.critical ? "rgba(220,38,38,0.30)" : border}`, background: t.critical ? criticalBg : surface }}>
                  <h5 style={{ fontSize: 12, fontWeight: 600, marginBottom: 5, color: txt }}>{t.title}</h5>
                  <p style={{ fontSize: 12, color: txtSub, margin: 0, lineHeight: 1.55 }}>{t.text}</p>
                </div>
              ))}
            </div>

            <Annotation items={[
              ["Why conversation architecture:", "Conversation design without structure produces AI that feels inconsistent and untrustworthy."],
              ["Problem it solves:", "AI that forgets context, fails on non-linear inputs, and handles emotion poorly loses user trust permanently in financial services."],
              ["Design improvement:", "Every response is evaluated against both the current turn AND the conversation state — not just 'what should Aya say?' but 'what does this conversation need right now?'"],
            ]} />
          </section>

          {/* §08 — Principles */}
          <section data-section-id="s09" style={{ marginBottom: 56, paddingBottom: 56, borderBottom: `1px solid ${border}` }}>
            <SectionLabel>Section 08 — Principles</SectionLabel>
            <H2>The rules I gave myself before touching any screen.</H2>
            <Body>Principles are only useful if they actually cut off options. Every principle here ruled something out.</Body>

            <div style={{ overflowX: "auto" }}>
              <table className="aya-principles-table">
                <tbody>
                  {[
                    ["Verdict before data", "Aya leads with the conclusion, not the numbers. 'June was your best month in three' before the breakdown. People need meaning before they can process data."],
                    ["One insight per response", "An AI that surfaces three things at once surfaces nothing. Every response has one point. More is available on request."],
                    ["One clarifying question", "When Aya needs more information, it asks one question — the most important one. Never two."],
                    ["Assume intent, confirm action", "Aya doesn't ask permission to show information. It does ask confirmation before moving money."],
                    ["Emotion first, data second", "When a user is stressed, Aya acknowledges the feeling before showing a chart."],
                    ["Shariah language is infrastructure", "Aya never says 'interest.' It says 'profit.' The language of Islamic finance is woven throughout — not a feature label."],
                    ["Financial data is never generated", "Aya only surfaces real numbers. It never estimates or approximates. A plausible-sounding wrong number is worse than no number."],
                    ["Proactivity earns its place", "Aya surfaces one proactive insight per session maximum, only when it genuinely adds value."],
                  ].map(([k, v]) => (
                    <tr key={k}><td>{k}</td><td>{v}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* §09 — What was built */}
          <section data-section-id="s10" style={{ marginBottom: 56, paddingBottom: 56, borderBottom: `1px solid ${border}` }}>
            <SectionLabel>Section 09 — Output</SectionLabel>
            <H2>A complete product, not a concept.</H2>

            <div className="aya-grid-2-dark" style={{ margin: "22px 0" }}>
              {[{ n: "42", l: "screens — all navigable and interactive" }, { n: "19", l: "conversation flows — domain + pattern flows" }].map(s => (
                <div key={s.n} style={{ textAlign: "center", padding: 22, background: "hsl(var(--surface-dark))", borderRadius: 11, color: "#fff" }}>
                  <span style={{ fontFamily: mono, fontSize: 34, fontWeight: 600, display: "block" }}>{s.n}</span>
                  <span style={{ fontSize: 12, color: "#9ca3af", marginTop: 4, display: "block" }}>{s.l}</span>
                </div>
              ))}
            </div>

            {[
              {
                title: "Banking Flows — The tools",
                text: "Login with biometric auth · Home dashboard (balance, quick actions, recent activity) · Send money (3-step: recipient → amount with safe-to-send calculation → Face ID → success) · Pay bills (DEWA, Etisalat, Du) · Cards (credit limit, payment, freeze, spend limits, travel notification) · Accounts (current and savings, IBAN, profit rates, transaction history) · Full transaction history (7 types: groceries, toll, dining, bills, transport, salary, remittance) · Profile (Zakat tracker, savings goals, spending limits, language selection)",
              },
              {
                title: "Aya Conversation Flows — The companion",
                text: "Spending analysis (multi-turn: category → merchant drill-down) · Remittance safety calculation ('how much can I safely send?') · Zakat calculation and payment from real balance · Ramadan budget planning · Bill payment via natural language · Send money with clarification loop · Fraud handling with card blocking · Shariah banking explanation · Travel mode setup · Investment options (Shariah-compliant) · Plus 7 pattern flows: context switch, correction, multi-intent, emotional reframe, interrupted session, confirmation resistance, memory-triggered continuation",
              },
            ].map(f => (
              <div key={f.title} style={{ margin: "18px 0" }}>
                <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, color: txt }}>{f.title}</h4>
                <p style={{ fontSize: 13, color: txtSub, lineHeight: 1.8, margin: 0 }}>{f.text}</p>
              </div>
            ))}

            <Annotation items={[
              ["Why build 42 screens and 19 flows:", "Depth over breadth — every flow that exists feels real. Quality of conversation matters more than quantity of coverage."],
              ["Why build in HTML/JS (not Figma):", "The only way to test whether an AI conversation feels right is to interact with it. A static mockup cannot communicate conversation quality."],
              ["How this improves the portfolio:", "Hiring managers can try the product, not just read about it."],
            ]} />
          </section>

          {/* §10 — Challenges */}
          <section data-section-id="s11" style={{ marginBottom: 56, paddingBottom: 56, borderBottom: `1px solid ${border}` }}>
            <SectionLabel>Section 10 — Challenges</SectionLabel>
            <H2>The problems I didn't know I'd have.</H2>

            <div style={{ display: "flex", flexDirection: "column", gap: 14, margin: "22px 0" }}>
              {[
                { t: "01 — Writing AI responses that feel human without feeling fake", p: "The line between warmth and sycophancy is thin. 'I hear you — that feeling of being out of control with money is stressful' is acknowledgement. 'I totally understand how hard this must be!' is performance. Getting that tone consistent across 19 flows took more iteration than the visual design." },
                { t: "02 — Shariah language as product, not compliance", p: "Most products use Islamic finance language defensively. The goal was for Aya to use terms like 'profit-sharing' and 'Mudarabah' naturally, in context — as a knowledgeable companion would, not because a legal team added them to a word list." },
                { t: "03 — Designing emotional context without a live language model", p: "The emotional reframe pattern — user expresses anxiety, Aya acknowledges before surfacing data — is conceptually clear. Demonstrating emotional sensitivity in a pre-built prototype without actual NLP required building the flow around the most representative, realistic scenario possible." },
                { t: "04 — Navigation architecture at 42 screens", p: "42 screens and 19 multi-turn flows in a single HTML file. Every navigation link, every back button, every flow destination required systematic auditing. Automated checks verified no broken paths before each version was considered final." },
              ].map(c => (
                <div key={c.t} style={{ padding: 18, background: surface, border: `1px solid ${border}`, borderRadius: 8 }}>
                  <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 7, color: txt }}>{c.t}</h4>
                  <p style={{ fontSize: 13, color: txtSub, margin: 0, lineHeight: 1.65 }}>{c.p}</p>
                </div>
              ))}
            </div>
          </section>

          {/* §11 — Learnings */}
          <section style={{ marginBottom: 56, paddingBottom: 56, borderBottom: `1px solid ${border}` }}>
            <SectionLabel>Section 11 — Reflection</SectionLabel>
            <H2>What this project changed how I think.</H2>

            <div className="aya-learn-grid" style={{ margin: "22px 0" }}>
              {[
                { n: "01", t: "Conversation design is a discipline", p: "Went in to design an AI assistant; came out having built a conversation architecture. The 15 patterns, the state machine, the memory tiers — applicable to any AI product in any domain." },
                { n: "02", t: "Cultural context is not optional", p: "The project required genuinely understanding a financial and cultural context I wasn't already embedded in. Designers who make themselves deeply curious about unfamiliar contexts are more valuable than those who stay within familiar ones." },
                { n: "03", t: "The prototype is the argument", p: "No case study fully communicates what an interaction experience feels like. Only the thing itself does. A significant portion of total project time was spent building something people can actually use." },
                { n: "04", t: "Iteration is the product", p: "The final architecture only emerged because the first two approaches failed and I understood exactly why they failed. If I'd landed on the right answer in iteration one, I'd have built it without understanding it." },
              ].map(l => (
                <div key={l.n} style={{ padding: 18, background: surface, border: `1px solid ${border}`, borderRadius: 8 }}>
                  <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: blue, marginBottom: 7 }}>{l.n}</div>
                  <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 7, color: txt }}>{l.t}</h4>
                  <p style={{ fontSize: 13, color: txtSub, margin: 0, lineHeight: 1.65 }}>{l.p}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Closing CTA */}
          <section data-section-id="closing" style={{ marginBottom: 32 }}>
            <div style={{ textAlign: "center", padding: "36px 22px", background: surface, border: `1px solid ${border}`, borderRadius: 11 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 10, color: txt }}>Read enough. Now try it yourself.</h2>
              <p style={{ maxWidth: 480, margin: "0 auto 22px", color: txtSub, fontSize: 14, lineHeight: 1.65 }}>
                The prototype is the argument. Open it, tap the Aya tab, and explore a conversation. Try asking about your spending. Try asking how much you can send home. Every flow is connected. Every response is intentional.
              </p>
              <a
                href={PROTO_URL}
                onClick={openProto}
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 8, background: gradBlue, color: "#fff", textDecoration: "none", fontSize: 15, fontWeight: 600, padding: "14px 44px", borderRadius: 11, boxShadow: "0 4px 16px rgba(0,87,230,0.3)", transition: "opacity 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.opacity = "0.88")}
                onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
              >
                Experience AYA <ArrowRight size={16} />
              </a>
              <p style={{ fontSize: 12, color: txtMuted, marginTop: 14 }}>Opens in a phone-sized window. Best experienced on desktop.</p>
              <p style={{ fontSize: 11, color: txtMuted, marginTop: 8, fontStyle: "italic" }}>A self-initiated product exploration. Not a client project. All financial data is simulated.</p>
            </div>
          </section>

        </div>
        {/* ─── RIGHT: Sticky phone column ─────────────────────────────────────── */}
        <div className="aya-phone-col">
          <PhoneMockup activeScreen={activeScreen} />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, width: "100%" }}>
            <a
              href={PROTO_URL}
              onClick={openProto}
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, background: gradBlue, color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 600, padding: "11px 28px", borderRadius: 10, transition: "opacity 0.2s", boxShadow: "0 4px 14px rgba(0,87,230,0.28)", width: "100%" }}
              onMouseEnter={e => (e.currentTarget.style.opacity = "0.88")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
            >
              Experience AYA <ArrowRight size={14} />
            </a>
            <p style={{ fontSize: 11, color: txtMuted, fontStyle: "italic", textAlign: "center", lineHeight: 1.5, maxWidth: 260 }}>
              High-fidelity concept prototype using simulated financial data · Not a production banking application
            </p>
          </div>
        </div>

      </div>

      {/* Back to Work */}
      <section style={{ background: "hsl(var(--surface-dark))" }}>
        <Link href="/work" className="block" style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px", textAlign: "center", textDecoration: "none" }} data-testid="link-up-next">
          <span style={{ fontFamily: mono, fontSize: 11, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.12em", display: "block", marginBottom: 14, color: "hsl(var(--surface-dark-subtle))" }}>
            Up Next
          </span>
          <motion.h2
            className="inline-flex items-center gap-6"
            style={{ fontSize: "clamp(32px,5vw,56px)", fontWeight: 600, letterSpacing: "-0.02em", color: "#fff", lineHeight: 1 }}
            whileHover={{ opacity: 0.7 }}
          >
            View All Projects
            <motion.span className="inline-block" whileHover={{ x: 10 }}>
              <ArrowRight size={44} strokeWidth={1.5} />
            </motion.span>
          </motion.h2>
        </Link>
      </section>
    </div>
  );
}
