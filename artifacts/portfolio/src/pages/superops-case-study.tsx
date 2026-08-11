import React, { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// ─── Responsive styles ─────────────────────────────────────────────────────────
const RESPONSIVE_CSS = `
  .cs-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .cs-3col { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }
  .cs-tribal-grid { display: grid; grid-template-columns: 1fr 1px 1fr; }
  .cs-ticket-grid { display: grid; grid-template-columns: 1fr 240px; }
  .cs-builder-outer { display: flex; }
  .cs-builder-sidebar { width: 152px; background: #f8fafc; border-right: 1px solid #e5e5e5; padding: 11px; flex-shrink: 0; }
  .cs-canvas-area { flex: 1; padding: 14px; overflow-x: auto; -webkit-overflow-scrolling: touch; }
  .cs-scroll-hint { display: none; }

  @media (max-width: 639px) {
    .cs-2col { grid-template-columns: 1fr; }
    .cs-3col { grid-template-columns: 1fr; }
    .cs-tribal-grid { grid-template-columns: 1fr; }
    .cs-tribal-divider { display: none !important; }
    .cs-ticket-grid { grid-template-columns: 1fr; }
    .cs-ticket-sidebar { border-left: none !important; border-top: 1px solid #e5e5e5; }
    .cs-builder-outer { flex-direction: column; }
    .cs-builder-sidebar { width: 100% !important; border-right: none !important; border-bottom: 1px solid #e5e5e5; }
    .cs-canvas-area { overflow-x: auto; }
    .cs-scroll-hint { display: block; text-align: center; font-size: 10px; color: #888; padding: 4px 14px 8px; font-style: italic; }
    .cs-3col-border-right { border-right: none !important; border-bottom: 1px solid #e5e5e5; }
  }
`;

// ─── Colour tokens ─────────────────────────────────────────────────────────────
const blue    = "#0057e6";
const blueLt  = "#e8f1fd";
const green   = "#15803d";
const greenBg = "#f0fdf4";
const greenBd = "#a7e8c3";
const red     = "#dc2626";
const redBg   = "#fef2f2";
const redBd   = "#fca5a5";
const amber   = "#92400e";
const amberBg = "#fefce8";
const amberBd = "#fcd34d";
const surface  = "#ffffff";
const surfaceAlt = "#f8fafc";
const border   = "#e5e5e5";
const txtPrimary   = "#1a1a1a";
const txtSecondary = "#555";
const txtMuted     = "#888";
const mono = "'JetBrains Mono', monospace";

// ─── Primitives ────────────────────────────────────────────────────────────────
const Section = ({ num, children }: { num: string; children: React.ReactNode }) => (
  <section style={{ padding: "64px 0", borderBottom: `1px solid ${border}` }}>
    <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 600, color: blue, letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 12 }}>{num}</div>
    {children}
  </section>
);

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.3, color: txtPrimary, marginBottom: 24, letterSpacing: "-0.01em" }}>{children}</h2>
);

const P = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <p style={{ fontSize: 16, color: txtSecondary, marginBottom: 16, lineHeight: 1.75, ...style }}>{children}</p>
);

const Callout = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div style={{ background: blueLt, borderLeft: `3px solid ${blue}`, borderRadius: "0 8px 8px 0", padding: "16px 20px", margin: "28px 0" }}>
    <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: blue, textTransform: "uppercase" as const, letterSpacing: "0.06em", marginBottom: 6 }}>{label}</div>
    <p style={{ fontSize: 14, color: txtPrimary, lineHeight: 1.65, marginBottom: 0 }}>{children}</p>
  </div>
);

const TradeOff = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: amberBg, border: `1px solid ${amberBd}`, borderRadius: 8, padding: "16px 20px", marginTop: 16 }}>
    <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: amber, textTransform: "uppercase" as const, letterSpacing: "0.06em", marginBottom: 6 }}>Trade-off</div>
    <p style={{ fontSize: 14, color: txtSecondary, lineHeight: 1.65, marginBottom: 0 }}>{children}</p>
  </div>
);

const PullQuote = ({ children }: { children: React.ReactNode }) => (
  <blockquote style={{ padding: "28px 0", margin: "28px 0", borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}` }}>
    <p style={{ fontSize: 18, fontWeight: 500, color: txtPrimary, lineHeight: 1.6, fontStyle: "italic", marginBottom: 0 }}>{children}</p>
  </blockquote>
);

const UserQuote = ({ quote, attr }: { quote: string; attr: string }) => (
  <div style={{ borderLeft: `3px solid ${blue}`, padding: "10px 0 10px 20px", margin: "16px 0" }}>
    <p style={{ fontSize: 15, fontStyle: "italic", color: txtPrimary, marginBottom: 4 }}>"{quote}"</p>
    <span style={{ fontSize: 12, color: txtMuted }}>— {attr}</span>
  </div>
);

// ─── Diagram: Tribal knowledge gap ────────────────────────────────────────────
function TribalGapDiagram() {
  return (
    <div style={{ border: `1px solid ${border}`, borderRadius: 10, overflow: "hidden", margin: "28px 0", fontSize: 13 }}>
      <div style={{ padding: "10px 16px", background: surfaceAlt, borderBottom: `1px solid ${border}`, fontSize: 10, fontWeight: 600, color: txtSecondary, letterSpacing: "0.06em", textTransform: "uppercase" as const }}>The tribal knowledge gap — before Runbooks</div>
      <div className="cs-tribal-grid">
        {/* Left */}
        <div style={{ padding: 18 }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: red, textTransform: "uppercase" as const, letterSpacing: "0.06em", marginBottom: 10 }}>New technician</div>
          <div style={{ background: redBg, border: `1px solid ${redBd}`, borderRadius: 6, padding: 11, marginBottom: 10 }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: txtPrimary, marginBottom: 3 }}>Ticket: Office 365 login failure — 47 users</div>
            <div style={{ fontSize: 10, color: red, fontWeight: 500 }}>⏱ 2–3 hours to resolve</div>
          </div>
          <div style={{ fontSize: 10, color: txtMuted, lineHeight: 1.7 }}>Opens SOP → reads step 1 → switches to tool → does step 1 → returns to doc → loses place → searches → asks senior colleague → interrupts their work → finally resolves</div>
        </div>
        <div className="cs-tribal-divider" style={{ background: border }} />
        {/* Right */}
        <div style={{ padding: 18 }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: green, textTransform: "uppercase" as const, letterSpacing: "0.06em", marginBottom: 10 }}>Experienced technician — same ticket</div>
          <div style={{ background: greenBg, border: `1px solid ${greenBd}`, borderRadius: 6, padding: 11, marginBottom: 10 }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: txtPrimary, marginBottom: 3 }}>Ticket: Office 365 login failure — 47 users</div>
            <div style={{ fontSize: 10, color: green, fontWeight: 500 }}>⏱ 15–20 minutes to resolve</div>
          </div>
          <div style={{ fontSize: 10, color: txtMuted, lineHeight: 1.7 }}>Opens ticket → executes from memory → resolves. Knowledge lives in their head. Invisible. Non-transferable. Unavailable when they're off.</div>
        </div>
      </div>
    </div>
  );
}

// ─── Diagram: Ticket with embedded runbook widget ─────────────────────────────
function TicketWidgetDiagram() {
  const steps = [
    { label: "Check if runbook is relevant", done: false },
    { label: "Reply — Email Acknowledgement", done: true },
    { label: "Associate Task — Initiate Workstation...", done: false },
    { label: "Run Script — Create-ADUser.ps1", done: false },
    { label: "Refer to IT Doc — Access card ASIA", done: false },
    { label: "Closing actions (Update field · Send reply)", done: false },
  ];
  return (
    <div style={{ border: `1px solid ${border}`, borderRadius: 10, overflow: "hidden", margin: "28px 0", fontSize: 12 }}>
      <div style={{ padding: "9px 14px", background: surfaceAlt, borderBottom: `1px solid ${border}`, fontSize: 10, fontWeight: 600, color: txtSecondary, letterSpacing: "0.06em", textTransform: "uppercase" as const }}>Runbook widget embedded in ticket — INSIGHTS panel · New employee onboarding · Stellar Solutions</div>
      <div className="cs-ticket-grid">
        {/* Main ticket area */}
        <div style={{ padding: 14, borderRight: `1px solid ${border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, flexWrap: "wrap" as const }}>
            <span style={{ background: red, color: "white", fontSize: 9, fontWeight: 700, padding: "2px 7px", borderRadius: 3 }}>CRITICAL</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: txtPrimary }}>New employee: Varun Rameshan</span>
          </div>
          <div style={{ fontSize: 10, color: txtMuted, marginBottom: 12 }}>
            #201215-0004 · Stark Industries · West Coast · 7h 20m ·{" "}
            <span style={{ background: blueLt, color: blue, padding: "1px 6px", borderRadius: 3, fontWeight: 500 }}>In progress</span>
          </div>
          <div style={{ background: surfaceAlt, border: `1px solid ${border}`, borderRadius: 6, padding: 12, fontSize: 10, color: txtSecondary }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: txtPrimary, marginBottom: 6 }}>Posted by Micheal Scott Tech · 31 Jan 2024 04:25 PM</div>
            <div>Hello, Varun joining the design team as Lead designer</div>
          </div>
          <div style={{ marginTop: 12, padding: 10, background: "#fff3cd", border: "1px solid #ffc107", borderRadius: 6, fontSize: 10, color: "#856404" }}>
            📬 Reply Composer — Email Acknowledgement template is pre-filled. Technician can edit before sending to requester.
          </div>
        </div>
        {/* Sidebar */}
        <div className="cs-ticket-sidebar" style={{ padding: 12, background: "#fafafa" }}>
          <div style={{ fontSize: 9, fontWeight: 700, color: txtMuted, textTransform: "uppercase" as const, letterSpacing: "0.06em", marginBottom: 8 }}>TICKET INFO</div>
          <div style={{ fontSize: 10, color: txtSecondary, marginBottom: 10, lineHeight: 1.9 }}>
            <div><span style={{ color: txtMuted }}>Status:</span> <span style={{ color: blue }}>Waiting for app..</span></div>
            <div><span style={{ color: txtMuted }}>Runbook:</span> <span style={{ color: txtPrimary, fontWeight: 500 }}>Employee Onboarding</span></div>
            <div><span style={{ color: txtMuted }}>Agent:</span> Hedy Carlson</div>
            <div><span style={{ color: txtMuted }}>Client:</span> Acme Industries</div>
          </div>
          <div style={{ fontSize: 9, fontWeight: 700, color: txtMuted, textTransform: "uppercase" as const, letterSpacing: "0.06em", marginBottom: 8, borderTop: `1px solid ${border}`, paddingTop: 8 }}>INSIGHTS — RUNBOOK WIDGET</div>
          <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 6, padding: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 10, fontWeight: 600, color: txtPrimary }}>New Employee Onboarding</span>
              <span style={{ fontSize: 9, color: blue, fontWeight: 500, background: blueLt, padding: "2px 6px", borderRadius: 10 }}>1 of 6</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: 4 }}>
              {steps.map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 5, padding: 5, background: s.done ? greenBg : surfaceAlt, border: s.done ? `1px solid ${greenBd}` : "none", borderRadius: 4, fontSize: 10 }}>
                  <span style={{ color: s.done ? green : txtMuted, flexShrink: 0 }}>{s.done ? "✓" : "☐"}</span>
                  <span style={{ color: s.done ? green : txtSecondary, fontWeight: s.done ? 500 : 400 }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Diagram: Builder canvas ───────────────────────────────────────────────────
function BuilderCanvasDiagram() {
  const nodeStyle = (active = false): React.CSSProperties => ({
    background: surface,
    border: `1.5px solid ${active ? blue : border}`,
    borderRadius: 6,
    padding: "9px 11px",
    minWidth: 118,
    flex: "0 0 auto",
  });
  const Arrow = () => (
    <div style={{ display: "flex", flexDirection: "column" as const, alignItems: "center", flexShrink: 0 }}>
      <div style={{ width: 24, height: 1, background: "#bbb" }} />
      <div style={{ fontFamily: mono, fontSize: 8, color: txtMuted, whiteSpace: "nowrap" as const, margin: "2px 0" }}>Upon Completion: Unlock</div>
      <div style={{ width: 24, height: 1, background: "#bbb" }} />
    </div>
  );
  const stepTypes = [
    ["Add Checklist Item", true], ["Associate task", false], ["Run Script", false],
    ["Refer to IT Doc", false], ["Send a Reply", false], ["Request Approval", false],
    ["Update Ticket Field", false], ["Side Conversation", false], ["Add Note", false],
  ];
  return (
    <div style={{ border: `1px solid ${border}`, borderRadius: 10, overflow: "hidden", margin: "24px 0", fontSize: 12 }}>
      <div style={{ padding: "9px 14px", background: surfaceAlt, borderBottom: `1px solid ${border}`, fontSize: 10, fontWeight: 600, color: txtSecondary, letterSpacing: "0.06em", textTransform: "uppercase" as const }}>Runbook builder — Employee Onboarding · Applied to Stellar Solutions</div>
      <div className="cs-builder-outer">
        {/* Sidebar */}
        <div className="cs-builder-sidebar">
          <div style={{ fontSize: 8, fontWeight: 700, color: txtMuted, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: 9 }}>RUNBOOK STEPS</div>
          <div style={{ display: "flex", flexDirection: "column" as const, gap: 5, fontSize: 10, color: txtSecondary }}>
            {stepTypes.map(([label, active]) => (
              <div key={label as string} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{ width: 11, height: 11, border: `1.5px solid ${active ? blue : "#ccc"}`, borderRadius: 2, display: "inline-block", flexShrink: 0, background: active ? blueLt : "transparent" }} />
                <span style={{ color: active ? blue : txtSecondary, fontWeight: active ? 600 : 400 }}>{label as string}</span>
              </div>
            ))}
            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
              <span style={{ width: 11, height: 11, border: "1.5px solid #f97316", borderRadius: 2, display: "inline-block", flexShrink: 0, background: "#fff3ed" }} />
              <span style={{ color: "#9a3a0a", fontWeight: 500 }}>Auto Action</span>
            </div>
          </div>
        </div>
        {/* Canvas */}
        <div className="cs-canvas-area">
          {/* Sequential row */}
          <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 500, marginBottom: 8 }}>
            <div style={nodeStyle()}>
              <div style={{ fontSize: 8, color: txtMuted, marginBottom: 2 }}>Checklist</div>
              <div style={{ fontSize: 10, color: txtPrimary, lineHeight: 1.4 }}>Cross-check employee details before initiating steps</div>
            </div>
            <Arrow />
            <div style={nodeStyle()}>
              <div style={{ fontSize: 8, color: txtMuted, marginBottom: 2 }}>Associate Task</div>
              <div style={{ fontSize: 10, color: txtPrimary, lineHeight: 1.4 }}>Initiate Workstation and access card Procurement</div>
            </div>
            <Arrow />
            <div style={nodeStyle()}>
              <div style={{ fontSize: 8, color: txtMuted, marginBottom: 2 }}>Run Script</div>
              <div style={{ fontSize: 10, color: txtPrimary, lineHeight: 1.4 }}>Create-ADUser.ps1<br /><span style={{ fontSize: 9, color: txtMuted }}>Variables: firstname, lastname</span></div>
            </div>
            <Arrow />
            <div style={nodeStyle()}>
              <div style={{ fontSize: 8, color: txtMuted, marginBottom: 2 }}>Send a Reply</div>
              <div style={{ fontSize: 10, color: txtPrimary, lineHeight: 1.4 }}>Email Acknowledgement - Employee onboarding</div>
            </div>
            <div style={{ background: blue, borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "white", fontWeight: 700, flexShrink: 0 }}>+</div>
          </div>
          {/* Parallel row */}
          <div style={{ display: "flex", gap: 6, alignItems: "flex-start", marginTop: 6, paddingTop: 6, borderTop: `1px dashed ${border}` }}>
            <div style={nodeStyle()}>
              <div style={{ fontSize: 8, color: txtMuted, marginBottom: 2 }}>Refer to IT Doc</div>
              <div style={{ fontSize: 10, color: txtPrimary, lineHeight: 1.4 }}>Access card - ASIA: Vendor list</div>
            </div>
            <div style={{ background: "#fef3ed", border: "1.5px solid #f97316", borderRadius: 6, padding: "9px 11px", minWidth: 160 }}>
              <div style={{ fontSize: 8, color: "#9a3a0a", marginBottom: 2, fontWeight: 600 }}>Auto Action — Closing Actions</div>
              <div style={{ fontSize: 9, color: txtSecondary, lineHeight: 1.5 }}>Update Ticket Field — WS Status: Configured<br />Send a Reply — Workstation Setup Completed</div>
            </div>
          </div>
        </div>
      </div>
      <div className="cs-scroll-hint">← scroll to see full canvas →</div>
      <div style={{ padding: "7px 14px", background: surfaceAlt, borderTop: `1px solid ${border}`, fontSize: 10, color: txtMuted, fontStyle: "italic" }}>Horizontal chain = sequential · "Upon Completion: Unlock" on arrows · Vertical grouping = parallel/independent · Orange = Auto Action (bulk)</div>
    </div>
  );
}

// ─── Diagram: Three execution modes ───────────────────────────────────────────
function ExecutionModesDiagram() {
  const allSteps = ["Check if runbook is relevant", "Create-ADUser.ps1", "Email Acknowledgement", "Initiate Workstation"];
  return (
    <div style={{ border: `1px solid ${border}`, borderRadius: 10, overflow: "hidden", margin: "24px 0", fontSize: 12 }}>
      <div style={{ padding: "9px 14px", background: surfaceAlt, borderBottom: `1px solid ${border}`, fontSize: 10, fontWeight: 600, color: txtSecondary, letterSpacing: "0.06em", textTransform: "uppercase" as const }}>Three widget execution modes — New Employee Onboarding</div>
      <div className="cs-3col" style={{ gap: 0 }}>
        {/* Free Flow */}
        <div className="cs-3col-border-right" style={{ borderRight: `1px solid ${border}` }}>
          <div style={{ padding: "8px 12px", background: greenBg, borderBottom: `1px solid ${greenBd}`, fontSize: 10, fontWeight: 600, color: green, textTransform: "uppercase" as const, letterSpacing: "0.06em" }}>Free flow list</div>
          <div style={{ padding: "7px 12px", fontSize: 10, color: txtMuted, borderBottom: `1px solid ${border}` }}>All steps active — any order</div>
          <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column" as const, gap: 5 }}>
            {allSteps.map(s => (
              <div key={s} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 8px", background: surface, border: `1px solid ${border}`, borderRadius: 5 }}>
                <span style={{ fontSize: 10, color: txtPrimary }}>{s}</span>
                <span style={{ background: blue, color: "white", padding: "2px 6px", borderRadius: 3, fontSize: 9 }}>▶</span>
              </div>
            ))}
          </div>
        </div>
        {/* Sequential */}
        <div className="cs-3col-border-right" style={{ borderRight: `1px solid ${border}` }}>
          <div style={{ padding: "8px 12px", background: "#eff6ff", borderBottom: "1px solid #93c5fd", fontSize: 10, fontWeight: 600, color: "#1d4ed8", textTransform: "uppercase" as const, letterSpacing: "0.06em" }}>Sequential flow list</div>
          <div style={{ padding: "7px 12px", fontSize: 10, color: txtMuted, borderBottom: `1px solid ${border}` }}>Strict order — only first active</div>
          <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column" as const, gap: 5 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 8px", background: surface, border: `1.5px solid ${blue}`, borderRadius: 5 }}>
              <span style={{ fontSize: 10, color: blue, fontWeight: 500 }}>{allSteps[0]}</span>
              <span style={{ background: blue, color: "white", padding: "2px 6px", borderRadius: 3, fontSize: 9 }}>▶</span>
            </div>
            {allSteps.slice(1).map(s => (
              <div key={s} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 8px", background: surfaceAlt, border: `1px solid ${border}`, borderRadius: 5, opacity: 0.55 }}>
                <span style={{ fontSize: 10, color: txtMuted }}>{s}</span>
                <span style={{ background: border, color: "#aaa", padding: "2px 6px", borderRadius: 3, fontSize: 9 }}>🔒</span>
              </div>
            ))}
          </div>
        </div>
        {/* Partially sequential */}
        <div>
          <div style={{ padding: "8px 12px", background: amberBg, borderBottom: `1px solid ${amberBd}`, fontSize: 10, fontWeight: 600, color: amber, textTransform: "uppercase" as const, letterSpacing: "0.06em" }}>Partially sequential</div>
          <div style={{ padding: "7px 12px", fontSize: 10, color: txtMuted, borderBottom: `1px solid ${border}` }}>Some free, some dependent</div>
          <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column" as const, gap: 5 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 8px", background: surface, border: `1.5px solid ${blue}`, borderRadius: 5 }}>
              <span style={{ fontSize: 10, color: blue, fontWeight: 500 }}>{allSteps[0]}</span>
              <span style={{ background: blue, color: "white", padding: "2px 6px", borderRadius: 3, fontSize: 9 }}>▶</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 8px", background: surface, border: `1px solid ${border}`, borderRadius: 5 }}>
              <span style={{ fontSize: 10, color: txtPrimary }}>{allSteps[1]}</span>
              <span style={{ background: blue, color: "white", padding: "2px 6px", borderRadius: 3, fontSize: 9 }}>▶</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 8px", background: amberBg, border: `1px solid ${amberBd}`, borderRadius: 5, opacity: 0.75 }}>
              <span style={{ fontSize: 10, color: amber }}>{allSteps[2]}</span>
              <span style={{ background: "#fef3c7", border: `1px solid ${amberBd}`, color: amber, padding: "2px 5px", borderRadius: 3, fontSize: 8 }}>⚠ depends on step 1</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 8px", background: surface, border: `1px solid ${border}`, borderRadius: 5 }}>
              <span style={{ fontSize: 10, color: txtPrimary }}>Access card request</span>
              <span style={{ background: blue, color: "white", padding: "2px 6px", borderRadius: 3, fontSize: 9 }}>▶</span>
            </div>
          </div>
        </div>
      </div>
      <div style={{ padding: "7px 14px", background: surfaceAlt, borderTop: `1px solid ${border}`, fontSize: 10, color: txtMuted, fontStyle: "italic" }}>Tooltip on blocked steps: "Prior step had to be completed to execute this step"</div>
    </div>
  );
}

// ─── Diagram: Widget progress states ──────────────────────────────────────────
function WidgetProgressDiagram() {
  const col1 = [
    { st: "pending", label: "Check if runbook is relevant" },
    { st: "done", label: "Reply — Email Acknowledgement" },
    { st: "pending", label: "Associate Task — Workstation..." },
    { st: "pending", label: "Run Script — Create-ADUser.ps1" },
    { st: "pending", label: "Refer to IT Doc — Access card" },
    { st: "pending", label: "Closing actions" },
  ];
  const col2 = [
    { st: "done", label: "Check if runbook is relevant" },
    { st: "done", label: "Reply — Email Acknowledgement" },
    { st: "cancelled", label: "Associate Task — Cancelled" },
    { st: "inprogress", label: "Run Script — Inprogress on WIN-34" },
    { st: "pending", label: "Refer to IT Doc — Access card" },
    { st: "pending", label: "Closing actions" },
  ];
  const col3 = [
    { st: "done", label: "Check if runbook is relevant" },
    { st: "done", label: "Reply — Email Acknowledgement" },
    { st: "done", label: "Associate Task — Workstation" },
    { st: "done", label: "Run Script — Create-ADUser.ps1" },
    { st: "pending", label: "Refer to IT Doc — Access card" },
    { st: "pending", label: "Closing actions" },
  ];
  const stateStyle = (st: string): React.CSSProperties => {
    if (st === "done") return { background: greenBg, border: `1px solid ${greenBd}` };
    if (st === "cancelled") return { background: redBg, border: `1px solid ${redBd}` };
    if (st === "inprogress") return { background: "#eff6ff", border: "1px solid #93c5fd" };
    return { background: surfaceAlt };
  };
  const stateIcon = (st: string) => {
    if (st === "done") return <span style={{ color: green, flexShrink: 0 }}>✓</span>;
    if (st === "cancelled") return <span style={{ color: red, flexShrink: 0 }}>✕</span>;
    if (st === "inprogress") return <span style={{ color: "#1d4ed8", flexShrink: 0 }}>⟳</span>;
    return <span style={{ color: txtMuted, flexShrink: 0 }}>☐</span>;
  };
  const stateColor = (st: string) => {
    if (st === "done") return green;
    if (st === "cancelled") return red;
    if (st === "inprogress") return "#1d4ed8";
    return txtSecondary;
  };
  const cols = [
    { title: "1 of 6 completed", steps: col1 },
    { title: "3 of 6 — script in progress", steps: col2 },
    { title: "4 of 6 completed", steps: col3 },
  ];
  return (
    <div style={{ border: `1px solid ${border}`, borderRadius: 10, overflow: "hidden", margin: "24px 0", fontSize: 12 }}>
      <div style={{ padding: "9px 14px", background: surfaceAlt, borderBottom: `1px solid ${border}`, fontSize: 10, fontWeight: 600, color: txtSecondary, letterSpacing: "0.06em", textTransform: "uppercase" as const }}>Widget execution — New Employee Onboarding · Runbook progress states</div>
      <div className="cs-3col" style={{ gap: 0 }}>
        {cols.map((col, ci) => (
          <div key={ci} className={ci < 2 ? "cs-3col-border-right" : ""} style={{ borderRight: ci < 2 ? `1px solid ${border}` : "none", padding: 12 }}>
            <div style={{ fontSize: 9, fontWeight: 600, color: txtMuted, textTransform: "uppercase" as const, letterSpacing: "0.06em", marginBottom: 6 }}>{col.title}</div>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: 4 }}>
              {col.steps.map((s, si) => (
                <div key={si} style={{ display: "flex", alignItems: "flex-start", gap: 5, padding: 5, borderRadius: 4, fontSize: 10, ...stateStyle(s.st) }}>
                  {stateIcon(s.st)}
                  <span style={{ color: stateColor(s.st), fontWeight: s.st === "done" || s.st === "inprogress" ? 500 : 400 }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ padding: "7px 14px", background: surfaceAlt, borderTop: `1px solid ${border}`, fontSize: 10, color: txtMuted, fontStyle: "italic" }}>Step states: Completed (green ✓) · In progress (blue ⟳) · Cancelled (red ✕) · Pending (grey ☐)</div>
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────
export default function SuperopsCaseStudy() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div style={{ background: "#f5f5f5", fontFamily: "'Inter', -apple-system, sans-serif", WebkitFontSmoothing: "antialiased", minHeight: "100vh" }}>
      <style dangerouslySetInnerHTML={{ __html: RESPONSIVE_CSS }} />

      {/* Back nav */}
      <div style={{ position: "fixed", top: 20, left: 24, zIndex: 100 }}>
        <Link href="/work">
          <button style={{ background: "rgba(255,255,255,0.9)", border: `1px solid ${border}`, borderRadius: 8, padding: "8px 14px", fontSize: 13, fontWeight: 500, color: txtPrimary, cursor: "pointer", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", gap: 6 }}>
            ← Work
          </button>
        </Link>
      </div>

      {/* Cover */}
      <header style={{ background: surface, borderBottom: `1px solid ${border}`, padding: "80px 24px 64px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 500, color: txtMuted, letterSpacing: "0.02em", marginBottom: 24 }}>SuperOps · Jan – Apr 2024 · Cross-functional team · Web · PSA/RMM SaaS</div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontFamily: "'Inter', sans-serif", fontSize: 38, fontWeight: 700, lineHeight: 1.2, color: txtPrimary, marginBottom: 16, letterSpacing: "-0.02em" }}
          >
            SuperOps Runbooks
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontSize: 18, fontWeight: 400, color: txtSecondary, lineHeight: 1.6, marginBottom: 32, maxWidth: 600 }}
          >
            Turning tribal knowledge into executable workflows — redesigning how MSP technicians resolve tickets
          </motion.p>
          <div style={{ fontSize: 14, fontWeight: 500, color: txtPrimary, marginBottom: 4 }}>Sachin Raj — Lead Product Designer</div>
          <div style={{ fontFamily: mono, fontSize: 11, color: txtMuted }}>Shipped April 2024 · Sole design owner</div>
        </div>
      </header>

      {/* Context card */}
      <div style={{ maxWidth: 720, margin: "48px auto", padding: "0 24px" }}>
        <div style={{ background: surface, border: `1px solid ${border}`, borderRadius: 10, padding: "28px 32px", boxShadow: "0 1px 3px rgba(0,30,80,0.04)" }}>
          <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: blue, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: 16 }}>Project Context</div>
          <div className="cs-2col" style={{ gap: "12px 40px", fontSize: 14, lineHeight: 1.6 }}>
            {[
              ["Company", "SuperOps — PSA and RMM platform for Managed Service Providers"],
              ["Role", "Lead Product Designer — sole design owner for Runbooks"],
              ["Team", "Cross-functional · PM, Design, Engineering"],
              ["Platform", "Web · Ticketing / Workflow SaaS"],
              ["Tools", "Figma · Miro"],
              ["Status", "shipped"],
            ].map(([label, value]) => (
              <div key={label}>
                <span style={{ fontWeight: 600, color: txtPrimary }}>{label}:{" "}</span>
                {value === "shipped"
                  ? <span style={{ display: "inline-block", background: greenBg, color: green, fontSize: 12, fontWeight: 600, padding: "2px 10px", borderRadius: 4 }}>Shipped · April 2024</span>
                  : <span style={{ color: txtSecondary }}>{value}</span>
                }
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <main style={{ background: surface, borderTop: `1px solid ${border}`, padding: "64px 24px 80px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>

          {/* 01 — The Problem */}
          <Section num="01 — The Problem">
            <H2>MSP technicians were losing hours every day — to a problem that had no formal name</H2>
            <P>MSPs run on ticket resolution speed. Their commercial value is measured in SLAs, measured in minutes. The biggest cause of slow resolution had nothing to do with tools or infrastructure. It had to do with knowledge distribution.</P>
            <P>A recurring ticket that an experienced technician could close in 15–20 minutes was taking new hires 2–3 hours — not because the problem was harder, but because the knowledge required to solve it efficiently was locked in someone else's head.</P>
            {/* Stat */}
            <div style={{ textAlign: "center", padding: "40px 24px", margin: "32px 0", background: surfaceAlt, borderRadius: 10, border: `1px solid ${border}` }}>
              <div style={{ fontFamily: mono, fontSize: 56, fontWeight: 600, color: txtPrimary, lineHeight: 1, marginBottom: 12 }}>2–3 hrs</div>
              <div style={{ fontSize: 14, color: txtMuted, maxWidth: 480, margin: "0 auto", lineHeight: 1.6 }}>Average time a new hire spent on tickets an experienced colleague closed in minutes</div>
            </div>
            {/* Contrast */}
            <div className="cs-2col" style={{ margin: "28px 0" }}>
              <div style={{ padding: 24, borderRadius: 10, border: `1px solid ${border}`, background: surface }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: txtPrimary, marginBottom: 10 }}>The existing solution: SOPs and documentation</div>
                <p style={{ fontSize: 14, color: txtSecondary, lineHeight: 1.7, marginBottom: 0 }}>Dense procedures requiring reading, interpreting, switching to a tool, performing the action, returning, finding the place, repeating. Every transition between reading and doing was a context switch.</p>
              </div>
              <div style={{ padding: 24, borderRadius: 10, border: `1px solid ${border}`, background: surface }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: txtPrimary, marginBottom: 10 }}>The real problem</div>
                <p style={{ fontSize: 14, color: txtSecondary, lineHeight: 1.7, marginBottom: 0 }}>Documentation existed. The problem persisted anyway. As long as reading and doing are two separate acts, the cognitive gap exists regardless of document quality.</p>
              </div>
            </div>
            <TribalGapDiagram />
          </Section>

          {/* 02 — Users */}
          <Section num="02 — Users">
            <H2>Three users. Two fundamentally different design challenges.</H2>
            <div className="cs-3col" style={{ margin: "28px 0" }}>
              {[
                { role: "Manager / Admin", desc: "Builds and maintains runbooks. Needs a builder powerful enough to express complex SOPs with multiple action types and conditional dependencies. Works ahead of time, not under pressure.", model: '"I am designing a procedure."' },
                { role: "Technician", desc: "Executes runbooks on live tickets. Time pressure is real, cognitive load must be minimal. Needs steps that are clear and immediately actionable.", model: '"I am following a guided process."' },
                { role: "MSP Business Owner", desc: "Needs consistent service delivery at scale regardless of individual technician experience. If 10 technicians can perform at the level of the top 2, the business scales.", model: '"My team delivers consistently."' },
              ].map(p => (
                <div key={p.role} style={{ padding: "24px 20px", borderRadius: 10, border: `1px solid ${border}`, background: surface }}>
                  <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 600, color: blue, letterSpacing: "0.04em", textTransform: "uppercase" as const, marginBottom: 10 }}>{p.role}</div>
                  <p style={{ fontSize: 13, color: txtSecondary, lineHeight: 1.65, marginBottom: 8 }}>{p.desc}</p>
                  <div style={{ fontSize: 12, fontStyle: "italic", color: txtMuted, borderTop: `1px solid ${border}`, paddingTop: 10, marginTop: 10 }}>{p.model}</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 13, color: txtMuted, fontStyle: "italic", borderLeft: `3px solid ${blue}`, paddingLeft: 16, margin: "24px 0" }}>The Builder and Executor have fundamentally different mental models but share the same underlying data structure. This duality shaped every major design decision.</div>
          </Section>

          {/* 03 — Research */}
          <Section num="03 — Research and Discovery">
            <H2>Research, a key reframe, and one insight that changed the brief</H2>
            <table style={{ width: "100%", borderCollapse: "collapse" as const, margin: "24px 0", fontSize: 14 }}>
              <tbody>
                {[
                  ["Competitive analysis", "ServiceNow, Jira, Notion, Zapier, Linear — workflow and execution patterns studied"],
                  ["Customer call listening", "Regular sessions on MSP customer calls — listening for friction patterns"],
                  ["Sales team input", "Recurring 'we already have SOPs' objection from prospects"],
                  ["PM alignment", "Understanding edge cases and previous SOP digitisation failures"],
                ].map(([label, value]) => (
                  <tr key={label} style={{ borderBottom: `1px solid ${border}` }}>
                    <td style={{ padding: "12px 16px", fontWeight: 600, color: txtPrimary, width: 200, whiteSpace: "nowrap" as const, verticalAlign: "top" }}>{label}</td>
                    <td style={{ padding: "12px 16px", color: txtSecondary }}>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <UserQuote quote="Every time I need to check a step, I lose my place on the ticket." attr="Senior technician, mid-size MSP" />
            <UserQuote quote="New hires cost me two hours a day in questions I've answered 50 times." attr="Operations Manager, enterprise MSP" />
            <UserQuote quote="We have documentation. Nobody reads it." attr="IT Manager, regional MSP" />
            <Callout label="Competitive Gap">No platform had bridged the gap between readable documentation and executable workflow for an audience that needed both — guided action and technical execution — without requiring developer-level setup.</Callout>
            <div style={{ fontFamily: mono, fontSize: 12, fontWeight: 600, color: blue, letterSpacing: "0.04em", marginTop: 40, marginBottom: 8 }}>THE FOUNDATIONAL REFRAME</div>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: txtPrimary, marginBottom: 16, lineHeight: 1.3 }}>Documentation vs execution</h3>
            <P>The original brief was to build a better SOP viewer. The reframe happened in a PM discussion: the problem wasn't missing documentation — it was the wrong type of artifact. A document and a ticket are two separate artifacts. As long as reading and doing are two separate acts, the cognitive gap exists regardless of document quality.</P>
            <PullQuote>"The problem wasn't missing documentation — it was the wrong type of artifact. What technicians needed was an active co-pilot: something that held their place, surfaced the right action at the right moment, and removed the cognitive overhead of reading while doing."</PullQuote>
          </Section>

          {/* 04 — Design Decisions */}
          <Section num="04 — Three Key Design Decisions">
            <H2>Three decisions that defined the product</H2>

            {/* Decision 01 */}
            <div style={{ border: `1px solid ${border}`, borderTop: `3px solid ${blue}`, borderRadius: 10, padding: 28, margin: "32px 0", background: surface, boxShadow: "0 1px 3px rgba(0,30,80,0.04)" }}>
              <div style={{ display: "inline-block", fontFamily: mono, fontSize: 10, fontWeight: 600, color: blue, background: blueLt, padding: "3px 10px", borderRadius: 4, textTransform: "uppercase" as const, letterSpacing: "0.04em", marginBottom: 12 }}>Key Innovation</div>
              <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 600, color: txtMuted, marginBottom: 8 }}>Decision 01</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: txtPrimary, marginBottom: 16, lineHeight: 1.3 }}>Embedding the runbook inside the ticket — not alongside it</h3>
              <P>The simplest version was an enhanced SOP viewer as a reference pane. Engineering scope would be minimal and the feature could ship in half the time.</P>
              <P><strong>What I chose:</strong> The runbook is an execution engine embedded directly inside the ticket. The product holds state — what has been done, what is active, what is blocked. The technician stays on the ticket, with the runbook providing contextual guidance at the exact moment each action is needed.</P>
              <P style={{ marginBottom: 0 }}><strong>Why:</strong> By making the runbook an execution state within the ticket — not a document alongside it — we eliminated the gap entirely. The technician doesn't read and then act; they are guided through actions as they work.</P>
              <TradeOff>An execution model requires structured data — node types, dependency states, completion tracking, audit trails — rather than rich text. Engineering scope expanded substantially. Making this case required showing that a better document would still fail for the same structural reason existing documents were failing.</TradeOff>
            </div>
            <TicketWidgetDiagram />
            <p style={{ fontSize: 11, color: txtMuted, textAlign: "center", marginTop: -12, fontStyle: "italic" }}>Runbook embedded in ticket's INSIGHTS panel · 1 of 6 steps completed · technician never leaves the ticket context</p>

            {/* Decision 02 */}
            <div style={{ border: `1px solid ${border}`, borderRadius: 10, padding: 28, margin: "48px 0 32px", background: surface, boxShadow: "0 1px 3px rgba(0,30,80,0.04)" }}>
              <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 600, color: txtMuted, marginBottom: 8 }}>Decision 02</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: txtPrimary, marginBottom: 16, lineHeight: 1.3 }}>A node-based canvas with hybrid sequential/parallel layout</h3>
              <P>Real SOPs are not linear. A flat list cannot communicate dependency relationships — a blocked step looks identical to an available step. Three approaches tested in wireframing:</P>
              <ul style={{ fontSize: 14, color: txtSecondary, lineHeight: 1.8, paddingLeft: 20, marginBottom: 16 }}>
                <li><strong>Linear list builder:</strong> Cannot represent dependencies. A blocked step looks identical to an available step.</li>
                <li><strong>Pure drag-to-canvas:</strong> Maximum flexibility. No structural guidance — managers could produce illegible runbooks.</li>
                <li><strong style={{ color: blue }}>Hybrid node-canvas:</strong> Two layout modes that communicate logic through visual structure. <strong>CHOSEN.</strong></li>
              </ul>
              <P style={{ marginBottom: 0 }}><strong>What I chose:</strong> Sequential (horizontal, left-to-right): completing one node unlocks the next. Parallel (vertical, top-to-bottom): nodes are independent. Three widget execution modes: Free Flow, Sequential, Partially Sequential.</P>
              <TradeOff>Managers must understand two layout modes. Mitigated by defaulting to parallel for new runbooks — sequential is opt-in.</TradeOff>
            </div>
            <BuilderCanvasDiagram />
            <ExecutionModesDiagram />

            {/* Decision 03 */}
            <div style={{ border: `1px solid ${border}`, borderRadius: 10, padding: 28, margin: "48px 0 24px", background: surface, boxShadow: "0 1px 3px rgba(0,30,80,0.04)" }}>
              <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 600, color: txtMuted, marginBottom: 8 }}>Decision 03</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: txtPrimary, marginBottom: 16, lineHeight: 1.3 }}>Three distinct node types — not one universal step</h3>
              <P>Different steps have fundamentally different interaction requirements. Treating all steps as one type means either overcompleting simple steps or oversimplifying complex ones.</P>
            </div>
            <div className="cs-3col" style={{ margin: "0 0 16px" }}>
              {[
                { color: "#9ca3af", type: "Checklist Node", title: "Manual verification", desc: "Technician ticks it off after completing the action outside the system. No action buttons. Communicates: 'confirm you've done this.'" },
                { color: blue, type: "Action Node", title: "Interactive execution", desc: "Technician reviews and optionally modifies before triggering. Supports 9 action types: Assign Task, Run Script (Win/Mac/Linux + runtime variables), Refer to IT Doc, Send a Reply, Request Approval, Update Ticket Field, Side Conversation, Add Internal Note, Add Worklog." },
                { color: "#f97316", type: "Bulk Action Node", title: "Automatic multi-step", desc: "Pre-execution warning shown. Fires without technician intervention. Example: 'Closing Actions' containing Update Ticket Field + Send a Reply." },
              ].map(n => (
                <div key={n.type} style={{ padding: 20, borderRadius: 10, border: `1px solid ${border}`, borderTop: `3px solid ${n.color}`, background: surface }}>
                  <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: "0.06em", color: n.color, marginBottom: 8 }}>{n.type}</div>
                  <h4 style={{ fontSize: 14, fontWeight: 600, color: txtPrimary, marginBottom: 8 }}>{n.title}</h4>
                  <p style={{ fontSize: 13, color: txtSecondary, lineHeight: 1.6, marginBottom: 0 }}>{n.desc}</p>
                </div>
              ))}
            </div>
            <TradeOff>Managers must classify each step. Mitigated by defaulting to Checklist (lowest commitment) and surfacing Bulk Action only when explicitly navigated to.</TradeOff>
          </Section>

          {/* 05 — Solution */}
          <Section num="05 — Solution">
            <H2>What we built — two interfaces sharing one data model</H2>
            {[
              { label: "The Builder (Manager)", desc: "A node-based canvas where managers design runbooks. Ten step types available from a left sidebar. Nodes arranged sequentially (horizontal, 'Upon Completion: Unlock' arrows) or in parallel (vertical, independent). Applied to specific client accounts." },
              { label: "The Widget (Technician)", desc: "An execution panel embedded directly in the ticket INSIGHTS section. Displays the runbook name, a progress counter ('1 of 6 Completed'), and a flat checklist of steps with action type labels. Every step is manually marked complete. Bulk actions fire automatically with pre-execution warning. Each action node surfaces the relevant interface in-context." },
            ].map(b => (
              <div key={b.label} style={{ margin: "24px 0", padding: 24, background: surfaceAlt, borderRadius: 10, border: `1px solid ${border}` }}>
                <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 600, color: blue, textTransform: "uppercase" as const, letterSpacing: "0.04em", marginBottom: 10 }}>{b.label}</div>
                <p style={{ fontSize: 14, color: txtSecondary, lineHeight: 1.7, marginBottom: 0 }}>{b.desc}</p>
              </div>
            ))}
            <WidgetProgressDiagram />
          </Section>

          {/* 06 — Validation */}
          <Section num="06 — Validation">
            <H2>Tested before built. Refined before shipped.</H2>
            {[
              { n: "01", title: "Concept testing (low-fi)", desc: "Three structural directions — guide/document, panel-based widget, execution widget — tested as rough wireframes. Execution widget won on one clear criterion: the technician never had to leave the ticket context." },
              { n: "02", title: "Wireframe testing — builder layout", desc: "Vertical, horizontal, and hybrid canvas layouts tested with PM and engineering. Hybrid chosen as the only approach that could visually communicate dependency logic without text explanation." },
              { n: "03", title: "Design-partner rollout", desc: "Shipped behind a feature flag to pilot MSP accounts (including Stellar Solutions, Acme Industries clients) before company-wide release." },
              { n: "04", title: "Daily design reviews", desc: "High-cadence reviews with PM and engineering. Builder and Widget are fundamentally different products sharing the same data — maintaining shared context required frequent daily touchpoints." },
            ].map(s => (
              <div key={s.n} style={{ display: "flex", gap: 16, margin: "20px 0", alignItems: "flex-start" }}>
                <div style={{ fontFamily: mono, fontSize: 12, fontWeight: 600, color: blue, background: blueLt, width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{s.n}</div>
                <div>
                  <h4 style={{ fontSize: 14, fontWeight: 600, color: txtPrimary, marginBottom: 4 }}>{s.title}</h4>
                  <p style={{ fontSize: 14, color: txtSecondary, lineHeight: 1.65, marginBottom: 0 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </Section>

          {/* 07 — Outcomes */}
          <Section num="07 — Outcomes">
            <H2>What changed after launch — directional outcomes at April 2024</H2>
            <div style={{ background: amberBg, border: `1px solid ${amberBd}`, borderRadius: 6, padding: "12px 16px", margin: "20px 0", fontSize: 13, color: amber }}>Formal quantitative measurement was being instrumented at launch. These are directional outcomes observed post-ship, with Mixpanel event tracking designed in from the start.</div>
            <div className="cs-2col" style={{ margin: "28px 0" }}>
              {[
                { title: "Resolution Speed", metric: "2–3 hrs → mins", desc: "For recurring ticket types when a configured runbook was available for that ticket category" },
                { title: "Volume Throughput", metric: "↑ Meaningful", desc: "More tickets per technician per day when runbooks were available" },
                { title: "Knowledge Dependency", metric: "↓ Measurable", desc: "The 'who do I ask?' pattern decreased on teams with a built-out runbook library" },
                { title: "Tracking Ready", metric: "Day 1", desc: "Full Mixpanel event suite live from launch — creation, association, triggers, completions" },
              ].map(o => (
                <div key={o.title} style={{ padding: 20, borderRadius: 10, border: `1px solid ${border}`, background: surface, borderLeft: `3px solid ${greenBd}` }}>
                  <h4 style={{ fontFamily: mono, fontSize: 11, fontWeight: 600, color: green, textTransform: "uppercase" as const, letterSpacing: "0.04em", marginBottom: 8 }}>{o.title}</h4>
                  <div style={{ fontFamily: mono, fontSize: 20, fontWeight: 600, color: txtPrimary, display: "block", marginBottom: 6 }}>{o.metric}</div>
                  <p style={{ fontSize: 14, color: txtSecondary, lineHeight: 1.6, marginBottom: 0 }}>{o.desc}</p>
                </div>
              ))}
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: txtPrimary, margin: "32px 0 16px" }}>Measurement framework</h3>
            <table style={{ width: "100%", borderCollapse: "collapse" as const, margin: "24px 0", fontSize: 13, border: `1px solid ${border}`, borderRadius: 10, overflow: "hidden" }}>
              <thead>
                <tr>
                  {["Event", "What it measures"].map(h => (
                    <th key={h} style={{ background: surfaceAlt, fontFamily: mono, fontSize: 10, fontWeight: 600, color: txtMuted, textTransform: "uppercase" as const, letterSpacing: "0.06em", padding: "10px 16px", textAlign: "left" as const, borderBottom: `1px solid ${border}` }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Clicked Create Runbook", "Creation intent — admin side"],
                  ["Created an action (node type in source)", "Node type adoption — which types are used most"],
                  ["Runbook associated to ticket (auto/manual)", "Usage activation — is it being applied?"],
                  ["Triggered an action", "Step execution — which steps are used"],
                  ["Marked a step complete", "Progress tracking — completion patterns"],
                  ["Completed a Runbook", "Full resolution success — end-to-end metric"],
                ].map(([ev, what]) => (
                  <tr key={ev} style={{ borderBottom: `1px solid ${border}` }}>
                    <td style={{ padding: "10px 16px", fontWeight: 500, color: txtPrimary }}>{ev}</td>
                    <td style={{ padding: "10px 16px", color: txtSecondary }}>{what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ background: greenBg, border: `1px solid ${greenBd}`, borderRadius: 10, padding: "20px 24px", margin: "28px 0" }}>
              <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: green, textTransform: "uppercase" as const, letterSpacing: "0.06em", marginBottom: 8 }}>Qualitative Signal</div>
              <p style={{ fontSize: 14, color: txtPrimary, lineHeight: 1.65, fontStyle: "italic", marginBottom: 0 }}>"The feature changed how the CS team framed the product in sales conversations — from 'we have SOPs' to 'we turn your SOPs into guided workflows your technicians actually follow.'"</p>
            </div>
          </Section>

          {/* 08 — Learnings */}
          <section style={{ padding: "64px 0" }}>
            <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 600, color: blue, letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: 12 }}>08 — Learnings</div>
            <H2>What this project taught me</H2>
            <div className="cs-2col" style={{ margin: "28px 0" }}>
              {[
                { n: "01", title: "Problem frame is the most important decision", desc: "Getting it wrong — designing a better document viewer — would have produced a polished failure. The investment in correctly framing the problem before committing to design direction is the highest-leverage activity in any design process." },
                { n: "02", title: "Structure communicates intent better than copy", desc: "Horizontal = ordered, vertical = parallel, dot = unsaved, amber = blocked auto action. These aren't decorative — the visual structure is doing UX work that written instructions cannot scale to match." },
                { n: "03", title: "Taxonomy is a design decision", desc: "Choosing three node types (Checklist, Action, Bulk Action) was a product decision as much as a design decision. The taxonomy shapes how managers think when building and how technicians read when executing." },
                { n: "04", title: "Small team, fast cycles — document the reasoning", desc: "Decisions made quickly and informally risk losing their context. A live rationale document meant context was accessible weeks later when engineering hit edge cases in the builder data model." },
              ].map(l => (
                <div key={l.n} style={{ padding: 24, borderRadius: 10, border: `1px solid ${border}`, background: surface }}>
                  <div style={{ fontFamily: mono, fontSize: 24, fontWeight: 600, color: blue, marginBottom: 8, lineHeight: 1 }}>{l.n}</div>
                  <h4 style={{ fontSize: 14, fontWeight: 600, color: txtPrimary, marginBottom: 8, lineHeight: 1.4 }}>{l.title}</h4>
                  <p style={{ fontSize: 13, color: txtSecondary, lineHeight: 1.65, marginBottom: 0 }}>{l.desc}</p>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

      {/* Footer / Back to Work */}
      <section style={{ background: "#111", padding: "0" }}>
        <Link href="/work">
          <div style={{ maxWidth: 720, margin: "0 auto", padding: "64px 24px", textAlign: "center", cursor: "pointer" }}>
            <span style={{ fontSize: 12, textTransform: "uppercase" as const, letterSpacing: "0.1em", color: "#666", display: "block", marginBottom: 16 }}>Up Next</span>
            <div style={{ fontSize: 32, fontWeight: 700, color: "white", display: "inline-flex", alignItems: "center", gap: 16 }}>
              View All Projects <ArrowRight size={32} strokeWidth={1.5} />
            </div>
          </div>
        </Link>
      </section>
    </div>
  );
}
