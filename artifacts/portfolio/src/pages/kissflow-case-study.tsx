import { ExpandableScreenshot } from "@/components/ExpandableScreenshot";
import React, { useEffect } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

// ─── Responsive CSS ──────────────────────────────────────────────────────────
const RESPONSIVE_CSS = `
  .kf-2col { display: grid; grid-template-columns: 1fr 1fr; }
  .kf-3col { display: grid; grid-template-columns: 1fr 1fr 1fr; }
  .kf-metrics-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; }
  .kf-scroll-hint { display: none; text-align: center; font-size: 10px; color: #888; padding: 4px 0 8px; font-style: italic; }

  @media (max-width: 639px) {
    .kf-2col { grid-template-columns: 1fr; }
    .kf-3col { grid-template-columns: 1fr; }
    .kf-metrics-grid { grid-template-columns: 1fr 1fr; }
    .kf-scroll-hint { display: block; }
  }
`;

// ─── Shared primitives ───────────────────────────────────────────────────────

const kf = "#0057e6";
const kfLight = "#e8f1fd";
const kfBorder = "#b3d4fc";
const red = "#dc2626";
const green = "#15803d";
const greenBg = "#f0fdf4";
const greenBorder = "#a7e8c3";
const redBg = "#fef2f2";
const redBorder = "#fca5a5";
const slate800 = "#1e293b";
const slate700 = "#374151";
const blue700 = "#1d4ed8";
const blue600 = "#2563eb";
const gray50 = "#f8fafc";
const gray100 = "#f1f5f9";
const gray200 = "#e2e8f0";
const gray400 = "#94a3b8";
const gray500 = "#64748b";
const gray600 = "#555";
const gray700 = "#888";

const Section = ({ num, children }: { num: string; children: React.ReactNode }) => (
  <section style={{ padding: "64px 0", borderBottom: "1px solid #e5e5e5" }}>
    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 500, color: kf, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 12 }}>{num}</div>
    {children}
  </section>
);

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{ fontSize: 24, fontWeight: 600, lineHeight: 1.3, color: "#1a1a1a", marginBottom: 20, letterSpacing: "-0.01em" }}>{children}</h2>
);

const P = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <p style={{ fontSize: 16, color: "#555", marginBottom: 20, lineHeight: 1.7, ...style }}>{children}</p>
);

const Callout = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: kfLight, borderLeft: `4px solid ${kf}`, borderRadius: "0 8px 8px 0", padding: "20px 24px", margin: "28px 0" }}>
    <p style={{ fontSize: 15, fontWeight: 500, color: "#1a1a1a", marginBottom: 0, lineHeight: 1.6, fontStyle: "italic" }}>{children}</p>
  </div>
);

const TradeOff = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: "#fefce8", borderRadius: 8, padding: "16px 20px", margin: "16px 0" }}>
    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 600, color: "#92400e", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>Trade-off</div>
    <p style={{ fontSize: 14, color: "#78350f", marginBottom: 0 }}>{children}</p>
  </div>
);

// ─── Inline UI mockups ────────────────────────────────────────────────────────

function AppBuilderMockup() {
  return (
    <div style={{ margin: "28px 0" }}>
      <div className="kf-scroll-hint">← scroll to see full mockup →</div>
      <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" as any }}>
      <div style={{ border: "1px solid #e5e5e5", borderRadius: 12, overflow: "hidden", fontSize: 13, minWidth: 520 }}>
      {/* Topbar */}
      <div style={{ background: slate800, padding: "9px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: "white" }}>Employee Management</span>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <span style={{ fontSize: 10, color: gray500 }}>Width 1280px · Scale 85%</span>
          <span style={{ background: "#334155", color: "#cbd5e1", padding: "3px 9px", borderRadius: 3, fontSize: 10 }}>Preview</span>
          <span style={{ background: "#334155", color: "#cbd5e1", padding: "3px 9px", borderRadius: 3, fontSize: 10 }}>Save</span>
          <span style={{ background: "#3b82f6", color: "white", padding: "3px 9px", borderRadius: 3, fontSize: 10, fontWeight: 600 }}>Run</span>
        </div>
      </div>
      {/* Tab bar */}
      <div style={{ background: gray100, display: "flex", borderBottom: "1px solid #e2e8f0", fontSize: 10, overflow: "hidden" }}>
        <div style={{ padding: "7px 12px", color: gray600, borderRight: "1px solid #e2e8f0" }}>Home page</div>
        <div style={{ padding: "7px 12px", background: "white", color: kf, fontWeight: 600, borderRight: `1px solid ${kf}`, borderTop: `2px solid ${kf}`, display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#f97316", display: "inline-block", flexShrink: 0 }} />Employee Master ×
        </div>
        <div style={{ padding: "7px 12px", color: gray700, borderRight: "1px solid #e2e8f0" }}>Location Master</div>
        <div style={{ padding: "7px 12px", color: gray700, borderRight: "1px solid #e2e8f0" }}>Leave request</div>
        <div style={{ padding: "7px 12px", color: gray700 }}>Sample Board</div>
      </div>
      {/* Body */}
      <div style={{ display: "flex", background: "white" }}>
        {/* Icon strip */}
        <div style={{ width: 42, background: slate800, display: "flex", flexDirection: "column", alignItems: "center", padding: "10px 0", gap: 10, flexShrink: 0 }}>
          <div style={{ width: 24, height: 24, background: "#3b82f6", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, color: "white", fontWeight: 700 }}>+</div>
          <div style={{ width: 24, height: 24, background: blue700, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700, color: "white" }}>D</div>
          <div style={{ width: 24, height: 24, background: slate700, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "#9ca3af", fontWeight: 600 }}>I</div>
          <div style={{ width: 24, height: 24, background: slate700, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "#9ca3af", fontWeight: 600 }}>L</div>
          <div style={{ width: 24, height: 24, background: slate700, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "#9ca3af", fontWeight: 600 }}>R</div>
          <div style={{ flex: 1 }} />
          <div style={{ width: 24, height: 24, background: slate700, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#9ca3af" }}>⚙</div>
        </div>
        {/* Field palette */}
        <div style={{ width: 176, borderRight: "1px solid #e5e5e5", background: "#fafafa", padding: 12, flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 8 }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: "#1a1a1a" }}>All fields</span>
            <span style={{ fontSize: 9, color: kf, background: kfLight, padding: "2px 6px", borderRadius: 10 }}>AI suggested</span>
          </div>
          <div style={{ border: "1px solid #e5e5e5", borderRadius: 3, padding: "5px 8px", fontSize: 10, color: gray700, background: "white", marginBottom: 9 }}>Search...</div>
          <div style={{ fontSize: 9, fontWeight: 600, color: gray700, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 6 }}>BASIC</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, fontSize: 10, color: gray600 }}>
            {[["A", "Text"], ["≡", "Area"], ["123", "Number"], ["$", "Currency"], ["✉", "Email"], ["📅", "Date"], ["⌄", "Dropdown"], ["☑", "Checkbox"]].map(([icon, label]) => (
              <div key={label} style={{ padding: "4px 5px", display: "flex", alignItems: "center", gap: 3 }}><span style={{ color: kf, fontWeight: 700 }}>{icon}</span> {label}</div>
            ))}
          </div>
        </div>
        {/* Canvas */}
        <div style={{ flex: 1, padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a1a", marginBottom: 16 }}>Employee Details</div>
          {["Employee ID *", "First Name *"].map(f => (
            <div key={f} style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 10, color: gray600, marginBottom: 4 }}>{f}</div>
              <div style={{ border: "1px solid #e5e5e5", borderRadius: 4, padding: "8px 11px", fontSize: 11, color: gray700, background: "#fafafa" }}>EMP-001</div>
            </div>
          ))}
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 10, color: gray600, marginBottom: 4 }}>Last Name <span style={{ color: red }}>*</span></div>
            <div style={{ border: `1.5px solid ${kf}`, borderRadius: 4, padding: "8px 11px", fontSize: 11, color: "#1a1a1a", background: "white", boxShadow: `0 0 0 3px ${kfLight}` }}>Doe ▋</div>
          </div>
          <div style={{ border: "1.5px dashed #e5e5e5", borderRadius: 4, padding: 10, textAlign: "center", fontSize: 11, color: gray700 }}>+ Drag any field here or click to add a field</div>
        </div>
        {/* Properties panel */}
        <div style={{ width: 188, borderLeft: "1px solid #e5e5e5", background: "white", padding: 13, flexShrink: 0 }}>
          <div style={{ display: "flex", marginBottom: 12, border: "1px solid #e5e5e5", borderRadius: 4, overflow: "hidden", fontSize: 10 }}>
            {["Settings", "Visibility", "Styles"].map((t, i) => (
              <div key={t} style={{ flex: 1, textAlign: "center", padding: 5, background: i === 0 ? kf : "white", color: i === 0 ? "white" : gray600, borderLeft: i > 0 ? "1px solid #e5e5e5" : undefined, fontWeight: i === 0 ? 500 : 400 }}>{t}</div>
            ))}
          </div>
          <div style={{ fontSize: 10, fontWeight: 600, color: "#1a1a1a", marginBottom: 10 }}>⌄ Configuration</div>
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 10, color: gray700, marginBottom: 3 }}>Field type</div>
            <div style={{ border: "1px solid #e5e5e5", borderRadius: 3, padding: "5px 8px", fontSize: 10, color: "#1a1a1a", display: "flex", justifyContent: "space-between" }}>Text <span>▾</span></div>
          </div>
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 10, color: gray700, marginBottom: 3 }}>Required?</div>
            <div style={{ fontSize: 10, color: "#1a1a1a", display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 13, height: 13, background: kf, borderRadius: 2, display: "inline-flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 9 }}>✓</span> Yes
            </div>
          </div>
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 10, color: gray700, marginBottom: 3 }}>Help text</div>
            <div style={{ border: "1px solid #e5e5e5", borderRadius: 3, padding: "5px 8px", fontSize: 10, color: gray700 }}>This is help text</div>
          </div>
          <div style={{ fontSize: 10, color: kf, paddingTop: 8, borderTop: "1px solid #e5e5e5" }}>▶ Validation</div>
        </div>
      </div>
      <p style={{ fontSize: 11, color: gray700, textAlign: "center", margin: "8px 0 12px", fontStyle: "italic" }}>The redesigned App Builder — tab model, categorised left strip, AI-assisted field palette, contextual property panel</p>
      </div>
      </div>
    </div>
  );
}

function BeforeAfterTabs() {
  return (
    <div style={{ border: "1px solid #e5e5e5", borderRadius: 12, overflow: "hidden", margin: "24px 0", fontSize: 13 }}>
      <div className="kf-2col">
        {/* Before */}
        <div style={{ borderRight: "1px solid #e5e5e5" }}>
          <div style={{ background: redBg, borderBottom: `1px solid ${redBorder}`, padding: "8px 14px" }}>
            <span style={{ fontSize: 10, fontWeight: 600, color: red, letterSpacing: "0.08em", textTransform: "uppercase" }}>Before — Linear navigation, no context</span>
          </div>
          <div style={{ background: slate800, padding: "8px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 10, color: gray400 }}>Purchase order app</span>
            <div style={{ display: "flex", gap: 4 }}>
              {["Run", "Deploy"].map(t => <span key={t} style={{ background: "#334155", color: "#cbd5e1", padding: "2px 7px", borderRadius: 3, fontSize: 9 }}>{t}</span>)}
            </div>
          </div>
          <div style={{ display: "flex" }}>
            <div style={{ width: 106, background: gray50, borderRight: "1px solid #e2e8f0", fontSize: 10, flexShrink: 0 }}>
              {[["Roles", true], ["Process", false], ["Dataset", false], ["Pages ✦", true, "#dbeafe"], ["Navigation", false], ["Analytics", false], ["Model viewer", false], ["Integration", false]].map(([label, active, bg]) => (
                <div key={label as string} style={{ padding: "7px 10px", color: active ? blue700 : gray600, background: bg as string || (active ? "#eff6ff" : undefined), fontWeight: active ? 600 : 400, borderTop: "1px solid #f1f5f9" }}>{label as string}</div>
              ))}
            </div>
            <div style={{ flex: 1, padding: 12, background: "white" }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: "#1a1a1a", marginBottom: 8 }}>Employee Details</div>
              {["Employee ID *", "First Name *"].map(f => <div key={f} style={{ border: "1px solid #e5e5e5", borderRadius: 3, padding: "6px 8px", fontSize: 10, color: gray700, marginBottom: 5, background: gray50 }}>{f}</div>)}
              <div style={{ background: redBg, border: `1px solid ${redBorder}`, borderRadius: 4, padding: 9, fontSize: 10, color: red, lineHeight: 1.6 }}>⚠ Click "Dataset" to check a field<br />→ Pages closes. Canvas resets.<br />You lose your place every time.</div>
            </div>
          </div>
        </div>
        {/* After */}
        <div>
          <div style={{ background: greenBg, borderBottom: `1px solid ${greenBorder}`, padding: "8px 14px" }}>
            <span style={{ fontSize: 10, fontWeight: 600, color: green, letterSpacing: "0.08em", textTransform: "uppercase" }}>After — Tab model, context always preserved</span>
          </div>
          <div style={{ background: slate800, padding: "8px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 10, color: "white", fontWeight: 500 }}>Employee Management</span>
            <span style={{ background: "#3b82f6", color: "white", padding: "2px 8px", borderRadius: 3, fontSize: 9, fontWeight: 600 }}>Run</span>
          </div>
          <div style={{ background: gray100, display: "flex", borderBottom: "1px solid #e2e8f0", fontSize: 10, overflow: "hidden" }}>
            {["Home page", null, "Leave request", "+ 2 ▾"].map((t, i) =>
              t === null ? (
                <div key={i} style={{ padding: "6px 10px", background: "white", color: kf, fontWeight: 600, borderRight: `1px solid ${kf}`, borderTop: `2px solid ${kf}`, display: "flex", alignItems: "center", gap: 3, whiteSpace: "nowrap" }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#f97316", display: "inline-block" }} />Employee Master ×
                </div>
              ) : (
                <div key={t} style={{ padding: "6px 10px", color: i === 3 ? gray700 : gray600, borderRight: i < 3 ? "1px solid #e2e8f0" : undefined, whiteSpace: "nowrap" }}>{t}</div>
              )
            )}
          </div>
          <div style={{ display: "flex" }}>
            <div style={{ width: 36, background: slate800, display: "flex", flexDirection: "column", alignItems: "center", padding: "10px 0", gap: 9, flexShrink: 0 }}>
              <div style={{ width: 22, height: 22, background: "#3b82f6", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "white", fontWeight: 700 }}>+</div>
              {["D", "I", "L", "R"].map((l, i) => <div key={l} style={{ width: 22, height: 22, background: i === 0 ? blue700 : slate700, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: i === 0 ? 700 : 600, color: i === 0 ? "white" : "#9ca3af" }}>{l}</div>)}
            </div>
            <div style={{ flex: 1, padding: 12, background: "white" }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: "#1a1a1a", marginBottom: 8 }}>Employee Details</div>
              {["Employee ID *", "First Name *"].map(f => <div key={f} style={{ border: "1px solid #e5e5e5", borderRadius: 3, padding: "6px 8px", fontSize: 10, color: gray700, marginBottom: 5, background: gray50 }}>{f}</div>)}
              <div style={{ background: greenBg, border: `1px solid ${greenBorder}`, borderRadius: 4, padding: 9, fontSize: 10, color: green, lineHeight: 1.6 }}>✓ Switch to any tab, come back.<br />Canvas exactly where you left it.<br />Scroll position. Selection. Preserved.</div>
            </div>
          </div>
        </div>
      </div>
      <p style={{ fontSize: 11, color: gray700, textAlign: "center", margin: "8px 0 12px", fontStyle: "italic" }}>● Orange dot = unsaved changes per tab · Tab overflow opens dropdown with recently closed tabs</p>
    </div>
  );
}

function BeforeAfterIA() {
  return (
    <div style={{ border: "1px solid #e5e5e5", borderRadius: 12, overflow: "hidden", margin: "20px 0", fontSize: 13 }}>
      <div className="kf-2col">
        {/* Before */}
        <div style={{ borderRight: "1px solid #e5e5e5" }}>
          <div style={{ background: redBg, borderBottom: `1px solid ${redBorder}`, padding: "8px 14px" }}>
            <span style={{ fontSize: 10, fontWeight: 600, color: red, letterSpacing: "0.08em", textTransform: "uppercase" }}>Before — Feature-based navigation</span>
          </div>
          <div style={{ background: slate800, padding: "8px 12px" }}>
            <span style={{ fontSize: 10, color: gray400 }}>Purchase order for medical health services</span>
          </div>
          <div style={{ fontSize: 10 }}>
            {["Roles", "Process", "Dataset", "Pages", "Navigation", "Analytics", "Model viewer", "Integration", "Share", "Settings"].map((item, i) => (
              <div key={item} style={{ padding: "8px 14px", color: i === 0 ? blue700 : gray600, background: i === 0 ? "#eff6ff" : undefined, fontWeight: i === 0 ? 500 : 400, borderTop: i === 8 ? "2px solid #e2e8f0" : "1px solid #f8fafc" }}>{item}</div>
            ))}
            <div style={{ padding: "10px 14px", background: redBg, borderTop: `1px solid ${redBorder}`, color: red, fontSize: 10, lineHeight: 1.6 }}>⚠ Organised by system architecture.<br />No relation to user intent.<br />Navigation failure rate: ~60%</div>
          </div>
        </div>
        {/* After */}
        <div>
          <div style={{ background: greenBg, borderBottom: `1px solid ${greenBorder}`, padding: "8px 14px" }}>
            <span style={{ fontSize: 10, fontWeight: 600, color: green, letterSpacing: "0.08em", textTransform: "uppercase" }}>After — Intent-based IA, 5 buckets</span>
          </div>
          <div style={{ background: slate800, padding: "8px 12px" }}>
            <span style={{ fontSize: 10, color: "white", fontWeight: 500 }}>Employee Management</span>
          </div>
          <div style={{ display: "flex", minHeight: 280 }}>
            <div style={{ width: 40, background: slate800, display: "flex", flexDirection: "column", alignItems: "center", padding: "10px 0", gap: 9, flexShrink: 0 }}>
              <div style={{ width: 24, height: 24, background: "#3b82f6", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "white", fontWeight: 700 }}>+</div>
              {[["D", blue700, "white", 700], ["I", slate700, "#9ca3af", 600], ["L", slate700, "#9ca3af", 600], ["R", slate700, "#9ca3af", 600]].map(([l, bg, col, fw]) => (
                <div key={l as string} style={{ width: 24, height: 24, background: bg as string, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: col as string, fontWeight: fw as number }}>{l as string}</div>
              ))}
              <div style={{ flex: 1 }} />
              <div style={{ width: 24, height: 24, background: slate700, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#9ca3af" }}>⚙</div>
            </div>
            <div style={{ flex: 1, fontSize: 10 }}>
              <div style={{ background: blue700, padding: "7px 12px", color: "white", fontWeight: 600, letterSpacing: "0.02em" }}>DATA BUCKET</div>
              <div style={{ padding: "7px 12px", color: blue700, background: "#eff6ff", fontWeight: 500, borderBottom: "1px solid #e2e8f0" }}>Dataforms</div>
              {["Boards", "Processes", "Variables"].map(i => <div key={i} style={{ padding: "7px 12px", color: gray600, borderBottom: "1px solid #f8fafc" }}>{i}</div>)}
              <div style={{ background: slate700, padding: "7px 12px", color: "#9ca3af", fontWeight: 600, letterSpacing: "0.02em", marginTop: 2 }}>INTERFACE BUCKET</div>
              {["Pages", "Navigations", "Components"].map(i => <div key={i} style={{ padding: "7px 12px", color: gray600, borderBottom: "1px solid #f8fafc" }}>{i}</div>)}
              <div style={{ background: slate700, padding: "7px 12px", color: "#9ca3af", fontWeight: 600, letterSpacing: "0.02em", marginTop: 2 }}>LOGIC BUCKET</div>
              <div style={{ padding: "7px 12px", color: gray600, borderBottom: "1px solid #f8fafc" }}>Integrations</div>
              <div style={{ padding: "10px 12px", background: greenBg, borderTop: `1px solid ${greenBorder}`, color: green, lineHeight: 1.6, marginTop: 2 }}>✓ Organised by user intent.<br />Failure rate: ~60% → under 10%.</div>
            </div>
          </div>
        </div>
      </div>
      <p style={{ fontSize: 11, color: gray700, textAlign: "center", margin: "8px 0 12px", fontStyle: "italic" }}>The persistent left strip stays visible across all modules — always accessible, never disappearing</p>
    </div>
  );
}

function SolutionMockup() {
  return (
    <div style={{ margin: "28px 0" }}>
      <div className="kf-scroll-hint">← scroll to see full mockup →</div>
      <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" as any }}>
      <div style={{ border: "1px solid #e5e5e5", borderRadius: 12, overflow: "hidden", fontSize: 13, minWidth: 560 }}>
      <div style={{ background: slate800, padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: "white" }}>Employee Management</span>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <span style={{ fontSize: 10, color: gray500 }}>Width 1280px</span>
          {["Preview", "Save"].map(t => <span key={t} style={{ background: "#334155", color: "#cbd5e1", padding: "3px 9px", borderRadius: 3, fontSize: 10 }}>{t}</span>)}
          <span style={{ background: "#3b82f6", color: "white", padding: "3px 9px", borderRadius: 3, fontSize: 10, fontWeight: 600 }}>Run</span>
        </div>
      </div>
      <div style={{ background: gray100, display: "flex", borderBottom: "1px solid #e2e8f0", fontSize: 10, overflow: "hidden" }}>
        <div style={{ padding: "7px 12px", color: gray600, borderRight: "1px solid #e2e8f0" }}>Home page</div>
        <div style={{ padding: "7px 12px", background: "white", color: kf, fontWeight: 600, borderRight: `1px solid ${kf}`, borderTop: `2px solid ${kf}`, display: "flex", alignItems: "center", gap: 3 }}>
          <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#f97316", display: "inline-block" }} />Employee Master ×
        </div>
        {["Location Master", "Leave request", "Sample Board", "+ more ▾"].map(t => <div key={t} style={{ padding: "7px 12px", color: gray700, borderRight: "1px solid #e2e8f0" }}>{t}</div>)}
      </div>
      <div style={{ display: "flex", background: "white", minHeight: 320 }}>
        <div style={{ width: 42, background: slate800, display: "flex", flexDirection: "column", alignItems: "center", padding: "12px 0", gap: 11, flexShrink: 0 }}>
          <div style={{ width: 24, height: 24, background: "#3b82f6", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, color: "white", fontWeight: 700 }}>+</div>
          {[["D", blue700, "white", 700, "Data Bucket"], ["I", slate700, "#9ca3af", 600, "Interface"], ["L", slate700, "#9ca3af", 600, "Logic"], ["R", slate700, "#9ca3af", 600, "App Roles"]].map(([l, bg, col, fw, title]) => (
            <div key={l as string} title={title as string} style={{ width: 24, height: 24, background: bg as string, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: col as string, fontWeight: fw as number }}>{l as string}</div>
          ))}
          <div style={{ flex: 1 }} />
          <div style={{ width: 24, height: 24, background: slate700, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#9ca3af" }}>⚙</div>
        </div>
        <div style={{ width: 174, borderRight: "1px solid #e5e5e5", background: "#fafafa", padding: 12, flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 8 }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: "#1a1a1a" }}>All fields</span>
            <span style={{ fontSize: 9, color: kf, background: kfLight, padding: "2px 6px", borderRadius: 10 }}>AI suggested</span>
          </div>
          <div style={{ border: "1px solid #e5e5e5", borderRadius: 3, padding: "5px 8px", fontSize: 10, color: gray700, background: "white", marginBottom: 9 }}>Search...</div>
          <div style={{ fontSize: 9, fontWeight: 600, color: gray700, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 6 }}>BASIC</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, fontSize: 10, color: gray600 }}>
            {[["A", "Text"], ["≡", "Area"], ["123", "No."], ["$", "Currency"], ["✉", "Email"], ["👤", "User"], ["📅", "Date"], ["⌄", "Dropdown"], ["☑", "Checkbox"], ["👁", "Yes/No"]].map(([i, l]) => (
              <div key={l} style={{ padding: "4px 5px", display: "flex", alignItems: "center", gap: 3 }}><span style={{ color: kf, fontWeight: 700 }}>{i}</span> {l}</div>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, padding: 22 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1a1a", marginBottom: 18 }}>Employee Details</div>
          {[["Employee ID", "EMP-001"], ["First Name", "John"]].map(([label, val]) => (
            <div key={label} style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 10, color: gray600, marginBottom: 4 }}>{label} <span style={{ color: red }}>*</span></div>
              <div style={{ border: "1px solid #e5e5e5", borderRadius: 4, padding: "9px 12px", fontSize: 11, color: gray700, background: "#fafafa" }}>{val}</div>
            </div>
          ))}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 10, color: gray600, marginBottom: 4 }}>Last Name <span style={{ color: red }}>*</span></div>
            <div style={{ border: `1.5px solid ${kf}`, borderRadius: 4, padding: "9px 12px", fontSize: 11, color: "#1a1a1a", background: "white", boxShadow: `0 0 0 3px ${kfLight}` }}>Doe ▋</div>
          </div>
          <div style={{ border: "1.5px dashed #e5e5e5", borderRadius: 4, padding: 11, textAlign: "center", fontSize: 11, color: gray700 }}>+ Drag any field here or click to add a field</div>
          <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
            <div style={{ fontSize: 11, color: kf, padding: "6px 10px", border: `1px solid ${kf}`, borderRadius: 4 }}>Add Section</div>
            <div style={{ fontSize: 11, color: gray600, padding: "6px 10px", border: "1px solid #e5e5e5", borderRadius: 4 }}>Add table</div>
          </div>
        </div>
        <div style={{ width: 190, borderLeft: "1px solid #e5e5e5", background: "white", padding: 13, flexShrink: 0 }}>
          <div style={{ display: "flex", marginBottom: 12, border: "1px solid #e5e5e5", borderRadius: 4, overflow: "hidden", fontSize: 10 }}>
            {["Settings", "Visibility", "Styles", "Events"].map((t, i) => (
              <div key={t} style={{ flex: 1, textAlign: "center", padding: 5, background: i === 0 ? kf : "white", color: i === 0 ? "white" : gray600, borderLeft: i > 0 ? "1px solid #e5e5e5" : undefined, fontWeight: i === 0 ? 500 : 400 }}>{t}</div>
            ))}
          </div>
          <div style={{ fontSize: 10, fontWeight: 600, color: "#1a1a1a", marginBottom: 10 }}>⌄ Configuration</div>
          {[["Field type", "Text ▾", false], ["Required?", "✓ Yes", true], ["Help text", "This is help text", false]].map(([label, val, isCheck]) => (
            <div key={label as string} style={{ marginBottom: 9 }}>
              <div style={{ fontSize: 10, color: gray700, marginBottom: 3 }}>{label as string}</div>
              {isCheck ? (
                <div style={{ fontSize: 10, color: "#1a1a1a", display: "flex", alignItems: "center", gap: 4 }}>
                  <span style={{ width: 12, height: 12, background: kf, borderRadius: 2, display: "inline-flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 9 }}>✓</span> Yes
                </div>
              ) : (
                <div style={{ border: "1px solid #e5e5e5", borderRadius: 3, padding: "5px 8px", fontSize: 10, color: gray700 }}>{val as string}</div>
              )}
            </div>
          ))}
          <div style={{ fontSize: 10, color: kf, paddingTop: 8, borderTop: "1px solid #e5e5e5" }}>▶ Validation</div>
        </div>
      </div>
      <p style={{ fontSize: 11, color: gray700, textAlign: "center", margin: "8px 0 12px", fontStyle: "italic" }}>Employee Management app — Employee Master tab active, persistent left strip, AI-assisted field palette, field properties panel</p>
    </div>
      </div>
    </div>
  );
}

function IADiagram() {
  const buckets = [
    { label: "+ Create", color: blue700, items: ["Dataform", "Board", "Process", "Page", "Navigation", "Integration", "Role"] },
    { label: "Data", color: "#0369a1", items: ["Dataforms", "Boards", "Processes", "Variables", "Analytics", "Resources"] },
    { label: "Interface", color: "#0f766e", items: ["Pages", "Navigations", "Components"] },
    { label: "Logic", color: "#7c3aed", items: ["Integrations", "Connections"] },
    { label: "Roles", color: "#b91c1c", items: ["Manage roles & access"] },
  ];
  return (
    <div style={{ border: "1px solid #e5e5e5", borderRadius: 12, overflow: "hidden", margin: "28px 0", fontSize: 13 }}>
      <div style={{ padding: "14px 20px", background: "#fafafa", borderBottom: "1px solid #e5e5e5" }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#1a1a1a" }}>App Builder — Information Architecture</div>
        <div style={{ fontSize: 11, color: gray700, marginTop: 3 }}>Five navigation sections · three item types · one shared creation pattern</div>
      </div>
      <div style={{ padding: 20, overflowX: "auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10, minWidth: 480, marginBottom: 20 }}>
          {buckets.map(({ label, color, items }) => (
            <div key={label}>
              <div style={{ background: color, color: "white", padding: "7px 10px", borderRadius: "4px 4px 0 0", fontSize: 9, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", textAlign: "center" }}>{label}</div>
              <div style={{ border: "1px solid #e5e5e5", borderTop: "none", borderRadius: "0 0 4px 4px", fontSize: 10, color: gray600 }}>
                {items.map(item => <div key={item} style={{ padding: "6px 10px", borderBottom: "1px solid #f8fafc" }}>{item}</div>)}
              </div>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid #e5e5e5", paddingTop: 18 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#1a1a1a", marginBottom: 12 }}>Three ways into every item type</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>
            {[["Blank", "Start clean — fill in setup fields"], ["Import CSV", "Bring your data — auto-generate form"], ["Templates", "Install a pattern — proven structure"]].map(([title, desc]) => (
              <div key={title} style={{ border: "1px solid #e5e5e5", borderRadius: 5, padding: 11, textAlign: "center" }}>
                <div style={{ fontSize: 10, fontWeight: 600, color: "#1e293b", marginBottom: 3 }}>{title}</div>
                <div style={{ fontSize: 10, color: gray700 }}>{desc}</div>
              </div>
            ))}
          </div>
          <div style={{ background: gray50, border: "1px solid #e5e5e5", borderRadius: 5, padding: 13 }}>
            <div style={{ fontSize: 9, fontWeight: 600, color: gray700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>★ All three paths create the same shared structure</div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ background: "#dbeafe", border: "1px solid #93c5fd", borderRadius: 4, padding: "6px 11px", fontSize: 10, fontWeight: 500, color: blue700 }}>Form</div>
              <span style={{ color: gray700 }}>+</span>
              <div style={{ background: "#dcfce7", border: "1px solid #86efac", borderRadius: 4, padding: "6px 11px", fontSize: 10, fontWeight: 500, color: "#166534" }}>Workflow <em style={{ fontStyle: "italic", fontWeight: 400 }}>(Boards &amp; Processes only)</em></div>
              <span style={{ color: gray700 }}>+</span>
              <div style={{ background: "#fef3c7", border: "1px solid #fcd34d", borderRadius: 4, padding: "6px 11px", fontSize: 10, fontWeight: 500, color: "#92400e" }}>Views</div>
              <span style={{ color: gray700 }}>+</span>
              <div style={{ background: "#fce7f3", border: "1px solid #f9a8d4", borderRadius: 4, padding: "6px 11px", fontSize: 10, fontWeight: 500, color: "#831843" }}>Report</div>
            </div>
          </div>
        </div>
      </div>
      <p style={{ fontSize: 11, color: gray700, textAlign: "center", margin: "8px 0 12px", fontStyle: "italic" }}>New IA — five sections aligned to user intent · three item types sharing one creation pattern</p>
    </div>
  );
}

// ─── Screen capture component ─────────────────────────────────────────────────

function ScreenCapture({ src, caption, label, labelColor }: { src: string; caption: string; label?: string; labelColor?: string }) {
  return (
    <div style={{ margin: "28px 0" }}>
      <div style={{ border: "1px solid #e5e5e5", borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
        {label && (
          <div style={{ background: labelColor || "#1e293b", padding: "8px 16px", display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ display: "flex", gap: 5 }}>
              {["#ff5f57", "#febc2e", "#28c840"].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />)}
            </div>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", fontFamily: "'JetBrains Mono', monospace" }}>{label}</span>
          </div>
        )}
        <ExpandableScreenshot src={src} alt={caption} style={{ width: "100%", display: "block" }} />
      </div>
      <p style={{ fontSize: 12, color: "#888", textAlign: "center", margin: "10px 0 0", fontStyle: "italic", lineHeight: 1.5 }}>{caption}</p>
    </div>
  );
}

function ScreenPair({ left, right, stack = false }: { left: { src: string; caption: string }; right: { src: string; caption: string }; stack?: boolean }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: stack ? "minmax(0, 1fr)" : "repeat(auto-fit, minmax(min(100%, 360px), 1fr))", gap: 20, margin: "28px 0" }}>
      {[left, right].map(({ src, caption }) => (
        <div key={src}>
          <div style={{ border: "1px solid #e5e5e5", borderRadius: 10, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
            <div style={{ background: "#1e293b", padding: "7px 12px", display: "flex", gap: 5, alignItems: "center" }}>
              {["#ff5f57", "#febc2e", "#28c840"].map(c => <div key={c} style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />)}
            </div>
            <ExpandableScreenshot src={src} alt={caption} style={{ width: "100%", display: "block" }} />
          </div>
          <p style={{ fontSize: 11, color: "#888", textAlign: "center", margin: "8px 0 0", fontStyle: "italic", lineHeight: 1.4 }}>{caption}</p>
        </div>
      ))}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function KissflowCaseStudy() {
  const heroImage = "/case-study/new-page-builder.jpg";
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const contentStyle: React.CSSProperties = {
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
    fontSize: 16,
    lineHeight: 1.7,
    color: "#1a1a1a",
    WebkitFontSmoothing: "antialiased",
  };

  return (
    <div className="w-full min-h-screen relative" style={{ background: "hsl(var(--background))", fontFamily: "Inter, sans-serif" }}>

      {/* Orbs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute rounded-full" style={{ top: "-10%", left: "20%", width: "80vw", height: "80vw", background: "hsl(var(--orb-primary) / 0.28)", filter: "blur(90px)", animation: "glass-drift1 40s ease-in-out infinite alternate" }} />
        <div className="absolute rounded-full" style={{ top: "5%", right: "-15%", width: "65vw", height: "65vw", background: "hsl(var(--orb-pink) / 0.18)", filter: "blur(90px)", animation: "glass-drift2 55s ease-in-out infinite alternate" }} />
        <div className="absolute rounded-full" style={{ bottom: "-20%", left: "5%", width: "70vw", height: "70vw", background: "hsl(var(--orb-teal) / 0.14)", filter: "blur(90px)", animation: "glass-drift3 70s ease-in-out infinite alternate" }} />
      </div>

      {/* Cinematic Hero */}
      <section className="relative w-full h-[100dvh] overflow-hidden flex items-end" style={{ zIndex: 10 }}>
        <motion.div className="absolute inset-0 z-0 bg-black" initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} style={{ y }}>
          <img src={heroImage} alt="Kissflow App Builder Revamp" className="w-full h-full object-cover opacity-60" />
        </motion.div>
        <div className="relative z-10 w-full px-6 md:px-16 lg:px-24 pb-24 md:pb-32 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
          <div className="max-w-6xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}>
              <div className="inline-block px-3 py-1 mb-6 rounded-full text-xs font-semibold tracking-widest uppercase" style={{ background: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.8)", border: "1px solid rgba(255,255,255,0.3)" }}>
                Enterprise UX · Low-code SaaS
              </div>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-semibold tracking-tight text-white mb-6 leading-none">
                Kissflow App Builder Revamp
              </h1>
              <p className="text-xl md:text-2xl text-white/75 max-w-3xl font-light">
                Redesigning a low-code enterprise builder to make building and publishing apps easier
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Metadata Strip */}
      <section className="relative z-10 w-full">
        <div className="max-w-6xl mx-auto" style={{ margin: "0 auto" }}>
          <div className="px-6 md:px-16 py-10 grid grid-cols-2 md:grid-cols-4 gap-8" style={{ backdropFilter: "blur(var(--glass-blur))", WebkitBackdropFilter: "blur(var(--glass-blur))", background: "var(--glass-bg)", borderBottom: "1px solid var(--glass-border)", borderLeft: "1px solid var(--glass-border)", borderRight: "1px solid var(--glass-border)" }}>
            {[
              { label: "Role", value: "Senior Product Designer — Sole Design Owner" },
              { label: "Timeline", value: "Jan – Jun 2023 · 6 months" },
              { label: "Team", value: "16-person cross-functional" },
              { label: "Year", value: "2023" },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-1.5">
                <span className="text-xs uppercase tracking-widest font-semibold" style={{ color: "hsl(var(--muted-foreground))" }}>{label}</span>
                <span className="text-sm font-medium" style={{ color: "hsl(var(--foreground))" }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Essay body ── */}
      <main className="relative z-10" style={{ background: "#fafafa" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "0 24px 80px", ...contentStyle }}>

          {/* Header tags */}
          <div style={{ paddingTop: 48, paddingBottom: 32, borderBottom: "1px solid #e5e5e5" }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 400, color: kf, letterSpacing: "0.02em", marginBottom: 16, textTransform: "uppercase" }}>Sachin Raj — Senior Product Designer</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["Kissflow", "Jan – Jun 2023", "6 months", "16-person team", "Web · Low-code SaaS"].map(tag => (
                <span key={tag} style={{ fontSize: 13, color: "#555", background: "white", border: "1px solid #e5e5e5", padding: "6px 12px", borderRadius: 100 }}>{tag}</span>
              ))}
            </div>
          </div>

          {/* 01 — The Product */}
          <Section num="01 — The Product">
            <H2>What is Kissflow App Builder?</H2>
            <P>Kissflow is a low-code platform built for enterprise teams. Instead of waiting months for engineering to build internal tools, business teams — HR, Finance, Operations — can build their own apps directly. No code required.</P>
            <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "28px 0", flexWrap: "wrap" }}>
              {["A business need", "App Builder canvas", "A live internal app"].map((pill, i) => (
                <React.Fragment key={pill}>
                  {i > 0 && <span style={{ fontSize: 16, color: "#888" }}>→</span>}
                  <span style={{ fontSize: 14, fontWeight: 500, color: kf, background: kfLight, padding: "8px 16px", borderRadius: 100 }}>{pill}</span>
                </React.Fragment>
              ))}
            </div>
            <P>Teams use it to build everyday internal apps — employee onboarding, vendor management, procurement approvals, IT service requests, and more. The App Builder is the canvas where all of that gets built.</P>
            <AppBuilderMockup />
          </Section>

          {/* 02 — The Problem */}
          <Section num="02 — The Problem">
            <H2>Only 5% of customers were actually using it</H2>
            <div style={{ textAlign: "center", padding: "48px 0", margin: "28px 0" }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 96, fontWeight: 500, color: kf, lineHeight: 1, letterSpacing: "-0.04em" }}>5%</div>
              <div style={{ fontSize: 15, color: "#555", marginTop: 12 }}>Of all Kissflow customers actively using the App Builder</div>
            </div>
            <P>Only 5% of customers were actively using the App Builder at the start. The redesign focused on giving builders a clearer path from the first form to a deployed app.</P>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, margin: "28px 0" }}>
              <div style={{ background: "white", border: "1px solid #e5e5e5", borderRadius: 8, padding: 24 }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 500, color: kf, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 10 }}>What the product set out to do</div>
                <p style={{ fontSize: 15, color: "#555", margin: 0 }}>Let any business team build internal apps — no engineers, no long projects.</p>
              </div>
              <div style={{ background: "white", border: "1px solid #e5e5e5", borderRadius: 8, padding: 24 }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 500, color: kf, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 10 }}>What was actually happening</div>
                <p style={{ fontSize: 15, color: "#555", margin: 0 }}>Users created a form, hit a wall, and abandoned. Confusing navigation. No guided path. No sense of what came next.</p>
              </div>
            </div>
            <P>Adding more features to a broken architecture would only make things worse. This needed a ground-up rethink.</P>

            <div style={{ margin: "32px 0 8px" }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 600, color: red, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 14 }}>The old experience — what users faced</div>
            </div>
            <ScreenPair
              left={{ src: "/case-study/old-sidebar-nav.png", caption: "Flat left sidebar with no mental model — Roles, Process, Dataset, Pages, Navigation, Analytics, all in one undifferentiated list" }}
              right={{ src: "/case-study/old-app-creation.png", caption: "App creation offered two bare options with zero guidance on what came next or how to reach a deployed app" }}
            />
          </Section>

          {/* 03 — The Users */}
          <Section num="03 — The Users">
            <H2>Two builders. Same product. Different needs.</H2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, margin: "28px 0" }}>
              {[
                { title: "IT Developer", lines: ["Technical users. IT admins, platform specialists.", "They understand data models, logic, deployment.", "They need: power, control, precision.", "Their frustration: the tool didn't match how they think about building software."] },
                { title: "Citizen Developer", lines: ["Business users. HR, Finance, Operations.", "Deep domain knowledge. Zero coding background.", "They need: clarity, guidance, a clear path forward.", "Their frustration: the product overwhelmed them before they ever got started."] },
              ].map(({ title, lines }) => (
                <div key={title} style={{ background: "white", border: "1px solid #e5e5e5", borderRadius: 8, padding: 28, borderTop: `3px solid ${kf}` }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: kf, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 12 }}>{title}</div>
                  {lines.map((line, i) => <p key={i} style={{ fontSize: 15, color: "#555", marginBottom: 8, lineHeight: 1.6 }}>{line}</p>)}
                </div>
              ))}
            </div>
            <div style={{ fontSize: 14, color: "#888", fontStyle: "italic", marginTop: 24, padding: 16, background: kfLight, borderRadius: 8, lineHeight: 1.6 }}>
              Design for the expert and you alienate the beginner. Design for the beginner and you frustrate the expert. The challenge was to serve both — from the same interface.
            </div>
          </Section>

          {/* 04 — Research */}
          <Section num="04 — Research">
            <H2>320 observations. 6 methods. One synthesis.</H2>
            <P>Before designing anything, 6 weeks were spent purely in research and discovery. Everything was captured, tagged, and synthesised in Dovetail.</P>
            <table style={{ width: "100%", borderCollapse: "collapse", margin: "28px 0", fontSize: 14 }}>
              <thead>
                <tr>
                  {["Method", "Scale"].map(h => (
                    <th key={h} style={{ textAlign: "left", fontSize: 11, fontWeight: 500, color: "#888", textTransform: "uppercase", letterSpacing: "0.06em", padding: "12px 16px", borderBottom: "2px solid #e5e5e5", fontFamily: "'JetBrains Mono', monospace" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Direct customer interviews", "10–12 sessions"],
                  ["Usability testing", "8 participants"],
                  ["Internal team interviews", "CS · Sales · Engineering"],
                  ["Feature request analysis", "Ongoing backlog"],
                  ["Shadowing sessions", "6–8 full builds observed"],
                  ["Support ticket review", "~200 tickets reviewed"],
                  ["Total", "~320 observations"],
                ].map(([method, scale], i) => (
                  <tr key={method}>
                    <td style={{ padding: "12px 16px", borderBottom: i < 6 ? "1px solid #e5e5e5" : "none", color: i === 6 ? "#1a1a1a" : "#555", fontWeight: i === 6 ? 500 : 400 }}>{method}</td>
                    <td style={{ padding: "12px 16px", borderBottom: i < 6 ? "1px solid #e5e5e5" : "none", color: i === 6 ? "#1a1a1a" : "#555", fontWeight: i === 6 ? 500 : 400 }}>{scale}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <P>All findings were tagged in Dovetail and clustered in FigJam using affinity mapping. The tags told the story before any synthesis was written.</P>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, margin: "28px 0" }}>
              {[["Expert–novice mismatch", 82], ["Context loss", 78], ["Discoverability", 64], ["Linear vs non-linear", 55], ["Customisation", 41]].map(([name, count]) => (
                <div key={name as string} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "white", border: "1px solid #e5e5e5", borderRadius: 8, padding: "14px 18px" }}>
                  <span style={{ fontSize: 14, color: "#555" }}>{name as string}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 16, fontWeight: 500, color: kf }}>{count}</span>
                </div>
              ))}
            </div>
            <P>The patterns weren't just in the numbers. The same friction came through in every conversation, across different companies, different roles, different experience levels.</P>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, margin: "24px 0" }}>
              {[
                ["\"Every time I need to go back to check my data model, I lose my place on the canvas. It feels like I'm constantly jumping back and forth.\"", "IT Developer, Financial Services enterprise client"],
                ["\"I don't know how to resize a component. I've had to open the property window just to change the width.\"", "Citizen Developer, HR Team"],
                ["\"The Save and Preview buttons are at the top, but when I'm working deep in a form, I have to scroll all the way up to preview. It breaks my flow completely.\"", "IT Developer, Manufacturing enterprise client"],
              ].map(([quote, attr]) => (
                <div key={attr} style={{ borderLeft: `3px solid ${kf}`, padding: "16px 20px", background: "white", borderRadius: "0 8px 8px 0" }}>
                  <p style={{ fontSize: 15, fontStyle: "italic", color: "#1a1a1a", marginBottom: 8 }}>{quote}</p>
                  <p style={{ fontSize: 13, color: "#888", margin: 0 }}>— {attr}</p>
                </div>
              ))}
            </div>
            <P>The two highest-frequency clusters — expert-novice mismatch (82 tags) and context loss (78 tags) — became the two priority problems to solve first.</P>
          </Section>

          {/* 05 — Key Findings */}
          <Section num="05 — Key Findings">
            <H2>Five problems. Two priorities.</H2>
            <P>~320 observations across 6 methods distilled into 5 systemic failure areas. The two marked ★ were prioritised first — highest frequency, highest severity, most direct cause of abandonment.</P>
            {[
              { num: "Problem 01", priority: true, title: "Context collapse", body: "Every navigation between sections destroyed the user's place and in-progress work. Each switch cost ~30 seconds of mental re-orientation. Across a 2-hour build, this happened up to 11 times. The cost was constant lost momentum — and a primary driver of abandonment." },
              { num: "Problem 02", priority: true, title: "No path forward", body: "After creating a form, the product offered nothing. No next step. No guidance on what \"building an app\" meant beyond that form. The drop-off happened here — before users even reached the hard parts." },
              { num: "Problem 03", priority: false, title: "Undiscoverable capability", body: "Key features existed but couldn't be found. \"Resize a component\" required opening a property panel. Branding controls were buried. Users raised support tickets for features that already existed." },
              { num: "Problem 04", priority: false, title: "Expert–novice mismatch", body: "Advanced options appeared upfront and overwhelmed novices. The same options were inconsistently placed, frustrating experts. The product had no progressive structure — no way to start simple and access depth when ready." },
              { num: "Problem 05", priority: false, title: "Customisation without control", body: "Brand controls were scattered and didn't propagate reliably. Enterprise customers couldn't apply their brand consistently across an app. Every change was manual, granular, and disconnected." },
            ].map(({ num, priority, title, body }) => (
              <div key={num} style={{ background: "white", border: "1px solid #e5e5e5", borderLeft: priority ? `4px solid ${kf}` : "1px solid #e5e5e5", borderRadius: 8, padding: 24, marginBottom: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 500, color: kf }}>{num}</span>
                  {priority && <span style={{ fontSize: 10, fontWeight: 600, color: kf, background: kfLight, padding: "3px 8px", borderRadius: 100, textTransform: "uppercase", letterSpacing: "0.04em" }}>★ Priority</span>}
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 500, color: "#1a1a1a", marginBottom: 8 }}>{title}</h3>
                <p style={{ fontSize: 15, color: "#555", margin: 0, lineHeight: 1.6 }}>{body}</p>
              </div>
            ))}
            <Callout>"The product was organised around the system's technical architecture — not around how people think about building an app."</Callout>
            <ScreenCapture
              src="/case-study/customization-challenges.jpg"
              caption="Diagnostic matrix (Ishikawa analysis) — four root-cause categories converge on a single critical severity: the compound friction of design limitations and UX issues directly constrained market expansion"
              label="Kissflow App Builder — problem diagnostic"
            />
          </Section>

          {/* 06 — Framework */}
          <Section num="06 — Framework">
            <H2>One insight that changed everything</H2>
            <P>Six weeks into research, a single observation kept resurfacing — the App Builder had been built around its features, not around what users were actually trying to do.</P>
            <P>Before defining a solution, the competitive landscape was mapped — not to copy patterns, but to understand what trade-offs each platform had already made.</P>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, margin: "20px 0 28px" }}>
              {[
                ["Mendix", "Robust enterprise architecture — but steep learning curve, even for experienced developers."],
                ["OutSystems", "Fast deployment and scalability — but limited customisation for teams with brand requirements."],
                ["Power Apps", "Strong in Microsoft ecosystems — but distinctly engineered-over-designed in feel."],
                ["Retool", "Closest to what IT Developers needed — but completely inaccessible for citizen developers."],
              ].map(([name, desc]) => (
                <div key={name} style={{ background: "white", border: "1px solid #e5e5e5", borderRadius: 8, padding: 18 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: "#1a1a1a", marginBottom: 6 }}>{name}</div>
                  <p style={{ fontSize: 13, color: "#555", margin: 0, lineHeight: 1.5 }}>{desc}</p>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 15, color: "#555", marginBottom: 28 }}>No platform had bridged developer efficiency with citizen developer accessibility. That was the opening — if we built the right foundation.</p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, margin: "32px 0", flexWrap: "wrap" }}>
              {["Define Data", "Design Pages", "Configure Workflows", "Test & Validate", "Deploy & Manage"].map((step, i) => (
                <React.Fragment key={step}>
                  {i > 0 && <span style={{ fontSize: 14, color: "#888" }}>→</span>}
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 500, color: "white", background: kf, width: 22, height: 22, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
                    <span style={{ fontSize: 14, fontWeight: 500, color: "#1a1a1a" }}>{step}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <Callout>"Align the builder's architecture with the user's natural cognitive sequence — not with the system's technical structure."</Callout>
            <P>This became the governing principle. Every design decision that followed was evaluated against it.</P>
            <ScreenCapture
              src="/case-study/lifecycle-pipeline.png"
              caption="Three environments, two deploy gates, one feedback loop — Development (build), Testing (prove it works), Production (live for end users) with explicit promotion gates between each stage"
              label="Kissflow App Builder — application lifecycle"
            />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, margin: "28px 0" }}>
              {[
                ["Pillar 01", "Intent-based IA", "5 modules organised around what users are trying to do, not how the system is built."],
                ["Pillar 02", "Progressive disclosure", "Simple by default. Powerful on demand. Same interface — different depth."],
                ["Pillar 03", "Tab-based model", "Hold parallel work without losing context. Switch freely. Nothing resets."],
              ].map(([num, title, desc]) => (
                <div key={num} style={{ background: "white", border: "1px solid #e5e5e5", borderRadius: 8, padding: 24, borderTop: `3px solid ${kf}` }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 500, color: kf, marginBottom: 10 }}>{num}</div>
                  <h3 style={{ fontSize: 15, fontWeight: 500, color: "#1a1a1a", marginBottom: 8 }}>{title}</h3>
                  <p style={{ fontSize: 14, color: "#555", margin: 0, lineHeight: 1.6 }}>{desc}</p>
                </div>
              ))}
            </div>
            <ScreenCapture
              src="/case-study/page-creation-concept.jpg"
              caption="Concept evaluation — six pillars anchored to a Page Creation core hub: Tab Approach, Visual Interface, MVC Framework, Pre-built Templates, Customization Options, and Intuitive Workflow guided the architecture decisions"
              label="Kissflow App Builder — page creation concept framework"
            />
          </Section>

          {/* 07 — Design Decisions */}
          <Section num="07 — Design Decisions">
            <H2>Three decisions that defined the product</H2>

            {/* Decision 01 */}
            <div style={{ background: "white", border: "1px solid #e5e5e5", borderTop: `4px solid ${kf}`, borderRadius: 12, padding: 32, marginBottom: 24, boxShadow: "0 1px 3px rgba(0,30,80,0.04)" }}>
              <div style={{ marginBottom: 16 }}>
                <span style={{ fontSize: 10, fontWeight: 600, color: "white", background: kf, padding: "4px 10px", borderRadius: 100, textTransform: "uppercase", letterSpacing: "0.04em" }}>Key Innovation</span>
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 500, color: "#1a1a1a", marginBottom: 16 }}>The tab-based working model — solving context collapse</h3>
              <h4 style={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a", marginBottom: 8, marginTop: 20, textTransform: "uppercase", letterSpacing: "0.02em" }}>The problem</h4>
              <p style={{ fontSize: 15, color: "#555", marginBottom: 12, lineHeight: 1.7 }}>Every navigation away from the canvas destroyed the user's state. Context, scroll position, in-progress work — all gone.</p>
              <h4 style={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a", marginBottom: 8, marginTop: 20, textTransform: "uppercase", letterSpacing: "0.02em" }}>We tested three approaches</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: "12px 0" }}>
                {[
                  ["Panel approach — cluttered when multiple panels were open", false],
                  ["Split-screen — good for power users, unusable for canvas work", false],
                  ["Tab model — each module as a tab, state preserved on every switch ★ chosen", true],
                ].map(([text, chosen]) => (
                  <li key={text as string} style={{ fontSize: 15, color: chosen ? "#1a1a1a" : "#555", padding: "6px 0 6px 20px", position: "relative", lineHeight: 1.6, fontWeight: chosen ? 500 : 400 }}>
                    <span style={{ position: "absolute", left: 0, color: kf }}>→</span>{text as string}
                  </li>
                ))}
              </ul>
              <h4 style={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a", marginBottom: 8, marginTop: 20, textTransform: "uppercase", letterSpacing: "0.02em" }}>Why tabs</h4>
              <p style={{ fontSize: 15, color: "#555", marginBottom: 12, lineHeight: 1.7 }}>The mental model already exists. A developer with multiple VS Code files open. An analyst with a spreadsheet, a doc, and a form. The tab model translates that natural parallel working pattern into the builder.</p>
              <h4 style={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a", marginBottom: 8, marginTop: 20, textTransform: "uppercase", letterSpacing: "0.02em" }}>What it solved</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: "12px 0" }}>
                {["Canvas stays exactly where you left it when you switch tabs", "Data model and page canvas can be open simultaneously", "In-progress work is always preserved"].map(t => (
                  <li key={t} style={{ fontSize: 15, color: "#555", padding: "6px 0 6px 20px", position: "relative", lineHeight: 1.6 }}><span style={{ position: "absolute", left: 0, color: kf }}>→</span>{t}</li>
                ))}
              </ul>
              <TradeOff>Tab proliferation. Mitigated with contextual sub-labels ("Pages: Employee Form"), unsaved change indicators, and a close-all option.</TradeOff>
              <div style={{ fontSize: 14, fontStyle: "italic", color: "#555", padding: "16px 20px", background: kfLight, borderRadius: 8, margin: "16px 0" }}>
                "Customers mentioned the tab model unprompted in interviews as something that set Kissflow apart."
              </div>
              <BeforeAfterTabs />
              <ScreenCapture
                src="/case-study/new-tab-overflow.png"
                caption="Tab overflow dropdown — 'More tabs in Dropdown' indicator collapses excess tabs while keeping recently closed ones accessible; unsaved-changes dot warns before closing"
                label="Kissflow App Builder — tab navigation detail"
              />
            </div>

            {/* Decision 02 */}
            <div style={{ background: "white", border: "1px solid #e5e5e5", borderRadius: 12, padding: 32, marginBottom: 24, boxShadow: "0 1px 3px rgba(0,30,80,0.04)" }}>
              <h3 style={{ fontSize: 18, fontWeight: 500, color: "#1a1a1a", marginBottom: 16 }}>Intent-based IA — navigation that matches how users think</h3>
              <h4 style={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.02em" }}>The problem</h4>
              <p style={{ fontSize: 15, color: "#555", marginBottom: 12, lineHeight: 1.7 }}>Navigation was organised around the system's architecture. Users raised support tickets for features that already existed — because they had no logical place to look.</p>
              <h4 style={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a", marginBottom: 8, marginTop: 20, textTransform: "uppercase", letterSpacing: "0.02em" }}>What was built</h4>
              <p style={{ fontSize: 15, color: "#555", marginBottom: 12, lineHeight: 1.7 }}>Five modules based on the natural building sequence:</p>
              <table style={{ width: "100%", margin: "20px 0", borderCollapse: "collapse" }}>
                <tbody>
                  {[["Data", "Schema & sources"], ["Pages", "UI & forms"], ["Workflows", "Logic & automation"], ["Preview", "Test & validate"], ["Deploy", "Settings & access"]].map(([mod, desc]) => (
                    <tr key={mod}>
                      <td style={{ padding: "10px 16px", borderBottom: "1px solid #e5e5e5", fontFamily: "'JetBrains Mono', monospace", fontWeight: 500, fontSize: 12, color: kf, width: 120, textTransform: "uppercase" }}>{mod}</td>
                      <td style={{ padding: "10px 16px", borderBottom: "1px solid #e5e5e5", color: "#555" }}>{desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ fontSize: 15, color: "#555", marginBottom: 12, lineHeight: 1.7 }}>Plus: A persistent left navigation strip — visible across all modules. Component library, data schema overview, and key settings — always accessible, always there. One coherent environment instead of five disconnected screens.</p>
              <TradeOff>The intent-based structure didn't map to the backend architecture. Routing complexity increased. A navigation test showed the failure rate dropping from ~60% to under 10% — that data made the engineering cost worth it.</TradeOff>
              <BeforeAfterIA />
              <ScreenCapture
                src="/case-study/new-ia-buckets.png"
                caption="The new persistent left strip — Quick Create, Data Bucket (forms, boards, processes), Interface Bucket (pages, navigation, components), Logic Bucket (integrations), and App Roles — all accessible from any screen"
                label="Kissflow App Builder — left strip IA"
              />
              <ScreenCapture
                src="/case-study/ux-ia-sitemap.png"
                caption="The full app map — left navigation (+ Create, Data, Interface, Logic, Roles) and home screen share the same 9 item types, so there are two doors into every action, never a dead end"
                label="Kissflow App Builder — IA sitemap"
              />
              <ScreenCapture
                src="/case-study/ux-creation-pattern.png"
                caption="One creation pattern, three item types — Blank / Import CSV / Templates all converge into the same shared structure: Form + Workflow (boards & processes only) + Views + Report"
                label="Kissflow App Builder — unified creation pattern"
              />
            </div>

            {/* Decision 03 */}
            <div style={{ background: "white", border: "1px solid #e5e5e5", borderRadius: 12, padding: 32, marginBottom: 24, boxShadow: "0 1px 3px rgba(0,30,80,0.04)" }}>
              <h3 style={{ fontSize: 18, fontWeight: 500, color: "#1a1a1a", marginBottom: 16 }}>Modular design system with progressive disclosure</h3>
              <h4 style={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.02em" }}>The problem</h4>
              <p style={{ fontSize: 15, color: "#555", marginBottom: 12, lineHeight: 1.7 }}>One interface had to serve an expert IT developer and a first-time citizen developer. Showing everything overwhelmed novices. Hiding too much frustrated experts. The old product served neither.</p>
              <h4 style={{ fontSize: 13, fontWeight: 500, color: "#1a1a1a", marginBottom: 8, marginTop: 20, textTransform: "uppercase", letterSpacing: "0.02em" }}>Three component tiers</h4>
              <table style={{ width: "100%", margin: "16px 0", borderCollapse: "collapse" }}>
                <tbody>
                  {[["Foundation", "Core UI (inputs, buttons, tables) — consistent across the entire builder"], ["Module", "Specialised interfaces per module — right tools for the right context"], ["Template", "Pre-built starting points — fast path for citizen developers"]].map(([tier, desc]) => (
                    <tr key={tier}>
                      <td style={{ padding: "12px 16px", borderBottom: "1px solid #e5e5e5", fontWeight: 500, color: "#1a1a1a", width: 140, textTransform: "uppercase", fontSize: 12, letterSpacing: "0.02em" }}>{tier}</td>
                      <td style={{ padding: "12px 16px", borderBottom: "1px solid #e5e5e5", color: "#555" }}>{desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ fontSize: 15, color: "#555", marginBottom: 12, lineHeight: 1.7 }}>Every component: base state (visible by default) + advanced state (one click away). Same interface. Different depth. No separate products. Design tokens for brand: change the primary color once — it propagates everywhere.</p>
              <TradeOff>Calibrating what's "base" vs "advanced" is ongoing, not a one-time decision. Some features were initially miscalibrated and corrected through post-launch behavioral data.</TradeOff>
              <ScreenCapture
                src="/case-study/diagram-challenge-outcome.png"
                caption="Challenge → approach → outcome: simplicity + flexibility addressed through intuitive builder experience, advanced customization, and a modular design system — enabling progressive disclosure; design consistency addressed through shared tokens and weekly design-system reviews"
                label="Kissflow App Builder — design challenge matrix"
              />
              <p style={{ fontSize: 15, color: "#555", lineHeight: 1.7 }}><strong>Result:</strong> Advanced feature adoption went from 20% → 55%.</p>
            </div>
          </Section>

          {/* 08 — Solution */}
          <Section num="08 — Solution">
            <H2>The new App Builder — five modules, one coherent experience</H2>
            <P>Every principle from the framework — tabs, intent-based IA, progressive disclosure — working together as one guided, end-to-end experience.</P>
            {/* Entry point */}
            <ScreenCapture
              src="/case-study/new-home.png"
              caption="New App Builder home — 'Getting started' tutorial cards replace the blank canvas; Quick Create row puts every artefact type one click away from any screen"
              label="Kissflow App Builder — home screen"
            />

            {/* Creating an app */}
            <h3 style={{ fontSize: 17, fontWeight: 500, color: "#1a1a1a", margin: "32px 0 8px" }}>Creating an application</h3>
            <P>The creation flow drops users into a clean modal with a single field — no overwhelming setup wizard, no five-step onboarding. Name it, create it, start building.</P>
            <ScreenCapture
              src="/case-study/new-create-app.png"
              caption="'Create an application' modal — minimal entry: application name + optional description. The complexity comes later; the start is frictionless"
              label="Kissflow App Builder — app creation"
            />

            {/* Building a page */}
            <h3 style={{ fontSize: 17, fontWeight: 500, color: "#1a1a1a", margin: "32px 0 8px" }}>Building pages visually</h3>
            <P>The page builder puts a component palette on the left, an editable canvas in the centre, and a Settings / Style / Events panel on the right. Builders drag in a component, click a field, and configure it — without ever leaving the canvas.</P>
            <ScreenCapture
              src="/case-study/new-page-builder.jpg"
              caption="Redesigned page builder — Components panel on the left, live canvas with real data (Candidate pipeline dashboard), and Body container properties on the right; multi-tab bar with unsaved indicators at top"
              label="Kissflow App Builder — page builder (redesigned)"
            />

            {/* Form builder + tab model in action */}
            <h3 style={{ fontSize: 17, fontWeight: 500, color: "#1a1a1a", margin: "32px 0 8px" }}>Working across multiple artefacts simultaneously</h3>
            <P>The tab model means a builder can have their home page, Employee Master form, Leave Request, and Sample Board all open at once — each preserving its exact state. Unsaved-change indicators (orange dots) make it clear which tabs still need saving without forcing a decision.</P>
            <SolutionMockup />
            <ScreenCapture
              src="/case-study/new-tabs-unsaved.png"
              caption="Five tabs open simultaneously — Home page, Location Master, Leave request, Employee Master (unsaved ●), Sample Board — each preserving canvas position and configuration on switch"
              label="Kissflow App Builder — multi-tab working model"
            />
            <ScreenCapture
              src="/case-study/new-form-builder.png"
              caption="Form builder detail — All fields palette with AI-suggested fields, drag-and-drop canvas, and contextual field properties (Settings / Visibility / Styles / Events) always visible"
              label="Kissflow App Builder — form builder"
            />

            {/* Data section */}
            <h3 style={{ fontSize: 17, fontWeight: 500, color: "#1a1a1a", margin: "32px 0 8px" }}>Managing data at scale</h3>
            <P>The Data bucket surfaces all dataforms across an enterprise app in one scrollable panel — Employee Master, Location Master, BU Master, Role Master, Leave Form, and 15+ more — each directly accessible without navigating away from the current build context.</P>
            <ScreenCapture
              src="/case-study/new-data-section.png"
              caption="Data section expanded — all dataforms for an enterprise HR app listed in one panel; no page navigation required to switch between data schemas"
              label="Kissflow App Builder — data section"
            />

            {/* Quick Create */}
            <h3 style={{ fontSize: 17, fontWeight: 500, color: "#1a1a1a", margin: "32px 0 8px" }}>Unified creation from any context</h3>
            <P>The Quick Create button is visible from every screen in the builder. One click reveals all ten artefact types — Dataform, Board, Process, Variable, Page, Navigation, Component, Integration, Role — so builders never have to navigate to a creation screen first.</P>
            <ScreenCapture
              src="/case-study/new-quick-create.png"
              caption="Quick Create dropdown — accessible from any screen in the builder; same 9 item types as the home screen, consistent creation entry from wherever the builder is working"
              label="Kissflow App Builder — Quick Create"
            />

            {/* Navigation and integrations */}
            <ScreenPair stack
              left={{ src: "/case-study/new-nav-editor.png", caption: "Visual navigation tree — role-specific menus defined in a drag-and-drop tree without code; visibility rules control which roles see which paths" }}
              right={{ src: "/case-study/new-integrations.png", caption: "Integration picker — 15+ native connectors (Kissflow Process, Dataset, Gmail, Microsoft Outlook, Quickbooks, Slack) wired up in a few clicks" }}
            />

            {/* Live runtime — the goal */}
            <h3 style={{ fontSize: 17, fontWeight: 500, color: "#1a1a1a", margin: "32px 0 8px" }}>The end goal — a live app</h3>
            <P>Everything in the builder exists to produce this: a deployed, role-aware application that business teams can use without engineering help. The runtime view is the first thing end users see — and for a builder, reaching it is the measure of success.</P>
            <ScreenCapture
              src="/case-study/new-live-runtime.png"
              caption="App in live runtime — 'Employee Management' deployed app with app-level navigation and the 'Edit app' button for the builder; this is what success looks like for the person who built it"
              label="Kissflow App Builder — live runtime"
            />

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, margin: "28px 0" }}>
              {[
                ["Drag-and-drop pages", "Build pages visually. Components are simple by default. Advanced configuration is one click away."],
                ["In-context preview", "Preview the app without leaving the builder. No navigation required."],
                ["Persistent left strip", "Component library, data schema, and app settings — always visible across every module."],
                ["Design tokens", "Apply brand colors and typography once. Propagates across all components, all modules, instantly."],
              ].map(([title, desc]) => (
                <div key={title} style={{ background: "white", border: "1px solid #e5e5e5", borderRadius: 8, padding: 24 }}>
                  <h4 style={{ fontSize: 14, fontWeight: 500, color: "#1a1a1a", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.02em" }}>{title}</h4>
                  <p style={{ fontSize: 14, color: "#555", margin: 0, lineHeight: 1.6 }}>{desc}</p>
                </div>
              ))}
            </div>
            <IADiagram />
          </Section>

          {/* 09 — Validation */}
          <Section num="09 — Validation">
            <H2>Tested before built. Refined before shipped.</H2>
            {[
              ["01", "Concept testing (low-fi)", "Three structural directions tested as deliberately rough wireframes — tabs, panels, split-screen. Fidelity was intentionally low so people reacted to structure, not visuals. Tabs won. Testing also refined the details: sub-labels, unsaved indicators, close-all option."],
              ["02", "Usability testing", "8 participants across both personas. Task-based tests on the same flows that were failing before. Find-failure rate: ~60% → under 10%. Same tasks. Completely different experience."],
              ["03", "Design-partner rollout", "Shipped behind a feature flag to pilot accounts before company-wide release. Real feedback on real builds — not prototype feedback."],
              ["04", "Weekly design–engineering reviews", "6-month cadence throughout the build. Caught interaction drift in-sprint, not after shipping. One example: a configuration panel had been implemented as a modal — caught in sprint 3, corrected that week."],
            ].map(([num, title, desc]) => (
              <div key={num} style={{ display: "flex", gap: 20, marginBottom: 24 }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 500, color: kf, background: kfLight, width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>{num}</div>
                <div>
                  <h4 style={{ fontSize: 15, fontWeight: 500, color: "#1a1a1a", marginBottom: 6 }}>{title}</h4>
                  <p style={{ fontSize: 14, color: "#555", margin: 0, lineHeight: 1.6 }}>{desc}</p>
                </div>
              </div>
            ))}
            <table style={{ width: "100%", margin: "28px 0", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr>
                  {["What", "Tool", "Funnel"].map(h => (
                    <th key={h} style={{ textAlign: "left", fontSize: 10, fontWeight: 500, color: "#888", textTransform: "uppercase", letterSpacing: "0.06em", padding: "10px 14px", borderBottom: "2px solid #e5e5e5", fontFamily: "'JetBrains Mono', monospace" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Task completion", "Amplitude", "Create app → publish page"],
                  ["User adoption", "Pendo", "% of account users who opened and used the builder"],
                  ["User engagement", "Amplitude", "WAU/MAU and sessions on App Builder"],
                  ["Builder completion rate", "Amplitude + Pendo", "% reaching a deployed app"],
                ].map(([what, tool, funnel], i) => (
                  <tr key={what}>
                    <td style={{ padding: "10px 14px", borderBottom: i < 3 ? "1px solid #e5e5e5" : "none", color: "#555" }}>{what}</td>
                    <td style={{ padding: "10px 14px", borderBottom: i < 3 ? "1px solid #e5e5e5" : "none", color: "#555" }}>{tool}</td>
                    <td style={{ padding: "10px 14px", borderBottom: i < 3 ? "1px solid #e5e5e5" : "none", color: "#555" }}>{funnel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Section>

          {/* 10 — Outcomes */}
          <Section num="10 — Outcomes">
            <H2>What changed across the app-building journey</H2>
            <P>The redesign shipped in mid-2023. These results distinguish task completion, app publishing and overall platform engagement.</P>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, margin: "28px 0" }}>
              {[
                ["Task Completion", "72% → 90%", "Building a standard page (18-percentage-point improvement)"],
                ["Feature Adoption", "20→55%", "Advanced customization (more than doubled)"],
                ["Engagement", "+40%", "Overall Kissflow platform engagement"],
                ["App Publishing Completion", "+25%", "End-to-end: build, configure, deploy and publish an app"],
                ["Trial → Paid", "+15%", "Conversion within 3 months of launch"],
                ["Support Queries", "−20%", "Customization-related support contacts"],
              ].map(([label, value, detail]) => (
                <div key={label} style={{ background: "white", border: "1px solid #e5e5e5", borderRadius: 8, padding: 24, textAlign: "center", boxShadow: "0 1px 3px rgba(0,30,80,0.04)" }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 500, color: "#888", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 8 }}>{label}</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 30, fontWeight: 500, color: kf, lineHeight: 1.2, marginBottom: 8 }}>{value}</div>
                  <div style={{ fontSize: 13, color: "#555", lineHeight: 1.4 }}>{detail}</div>
                </div>
              ))}
            </div>
            <div style={{ background: kf, borderRadius: 12, padding: "28px 32px", margin: "32px 0" }}>
              <p style={{ fontSize: 15, color: "white", margin: 0, lineHeight: 1.7, opacity: 0.95 }}>In the first 2–3 months after launch, 9,000–10,000 enterprise users signed up, logged in and began building. The 70,000–75,000 company-wide Kissflow user base is a separate population. The App Builder product had $2M+ in annual recurring revenue, not incremental revenue attributed to the redesign. The 5% baseline measures active usage across customers. The 72% → 90% result measures completion of a standard page-building task. They report different measures, not a before-and-after adoption comparison.</p>
            </div>
            <div style={{ background: greenBg, borderLeft: `4px solid ${green}`, borderRadius: "0 8px 8px 0", padding: "20px 24px", margin: "24px 0" }}>
              <p style={{ fontSize: 15, color: green, margin: 0, lineHeight: 1.6, fontStyle: "italic" }}>"The App Builder went from a feature the CS team cautioned trial customers about — 'it's complex, give it time' — to one they led with in every onboarding call."</p>
            </div>
            <div style={{ marginTop: 32 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 500, color: "#888", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 16, paddingBottom: 10, borderBottom: "1px solid #e5e5e5" }}>Beyond the product</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  "The tab-based model became the reference pattern for all multi-module experiences in Kissflow — adopted across the Form Builder, Report Builder, and Workflow Editor.",
                  "Progressive disclosure became a named, documented pattern in the internal design system — reused across at least two subsequent product areas.",
                  "The intent-based navigation restructure served as the template for a broader navigation review the PM team initiated the following quarter.",
                ].map(line => (
                  <div key={line} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{ color: kf, fontSize: 14, marginTop: 2, flexShrink: 0 }}>→</span>
                    <p style={{ fontSize: 14, color: "#555", margin: 0, lineHeight: 1.6 }}>{line}</p>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* 11 — Learnings */}
          <section style={{ padding: "64px 0" }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 500, color: kf, letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 12 }}>11 — Learnings</div>
            <H2>What I took from this</H2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, margin: "28px 0" }}>
              {[
                ["01", "Framework before features", "The tab model and modular architecture weren't UI decisions — they were structural ones. Get the architecture right and the screens almost design themselves."],
                ["02", "User mental models are blueprints", "The five-phase sequence wasn't invented — it's what users described when asked how they think about building. Design's job was to make the product match the mind, not the other way around."],
                ["03", "Progressive disclosure is a strategy", "There's no system that perfectly serves every expert and every novice simultaneously. The value is making those trade-offs deliberately and consistently — not arbitrarily."],
                ["04", "The framework outlived the feature", "The tab model and progressive disclosure became named, reused patterns across Kissflow's other product surfaces. Good architecture compounds."],
              ].map(([num, title, desc]) => (
                <div key={num} style={{ background: "white", border: "1px solid #e5e5e5", borderRadius: 8, padding: 24 }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 500, color: kf, marginBottom: 10 }}>{num}</div>
                  <h4 style={{ fontSize: 15, fontWeight: 500, color: "#1a1a1a", marginBottom: 8 }}>{title}</h4>
                  <p style={{ fontSize: 14, color: "#555", margin: 0, lineHeight: 1.6 }}>{desc}</p>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

      {/* Back to Work */}
      <section className="relative z-10" style={{ background: "hsl(var(--surface-dark))" }}>
        <Link href="/work" className="block max-w-6xl mx-auto px-6 md:px-16 lg:px-24 py-24 text-center group">
          <span className="text-xs uppercase tracking-widest font-semibold block mb-4" style={{ color: "hsl(var(--surface-dark-subtle))" }}>Up Next</span>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white inline-flex items-center gap-6 transition-opacity group-hover:opacity-70">
            View All Projects
            <motion.span className="inline-block" whileHover={{ x: 10 }}>
              <ArrowRight size={48} strokeWidth={1.5} />
            </motion.span>
          </h2>
        </Link>
      </section>

    </div>
  );
}
