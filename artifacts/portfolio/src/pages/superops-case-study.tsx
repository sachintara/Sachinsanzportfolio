import { ExpandableScreenshot } from "@/components/ExpandableScreenshot";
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
  .cs-builder-sidebar { width: 152px; background: hsl(var(--surface-alt)); border-right: 1px solid hsl(var(--border)); padding: 11px; flex-shrink: 0; }
  .cs-canvas-area { flex: 1; padding: 14px; overflow-x: auto; -webkit-overflow-scrolling: touch; }
  .cs-table-wrap { width: 100%; max-width: 100%; min-width: 0; overflow-x: auto; -webkit-overflow-scrolling: touch; margin: 24px 0; }
  .cs-table { width: 100%; min-width: 560px; }
  .cs-scroll-hint { display: none; }

  @media (max-width: 639px) {
    .cs-2col { grid-template-columns: 1fr; }
    .cs-3col { grid-template-columns: 1fr; }
    .cs-tribal-grid { grid-template-columns: 1fr; }
    .cs-tribal-divider { display: none !important; }
    .cs-ticket-grid { grid-template-columns: 1fr; }
    .cs-ticket-sidebar { border-left: none !important; border-top: 1px solid hsl(var(--border)); }
    .cs-builder-outer { flex-direction: column; }
    .cs-builder-sidebar { width: 100% !important; border-right: none !important; border-bottom: 1px solid hsl(var(--border)); }
    .cs-canvas-area { overflow-x: auto; }
    .cs-scroll-hint { display: block; text-align: center; font-size: 10px; color: hsl(var(--muted-foreground)); padding: 4px 14px 8px; font-style: italic; }
    .cs-3col-border-right { border-right: none !important; border-bottom: 1px solid hsl(var(--border)); }
  }
`;

// ─── Colour tokens — CSS-var-aware so light + dark mode both work ───────────────
const blue    = "#0057e6";
const blueLt  = "rgba(0, 87, 230, 0.10)";   // was #e8f1fd — translucent so dark bg works
const green   = "#15803d";
const greenBg = "rgba(21, 128, 61, 0.10)";   // was #f0fdf4
const greenBd = "rgba(21, 128, 61, 0.30)";   // was #a7e8c3
const red     = "#dc2626";
const redBg   = "rgba(220, 38, 38, 0.10)";   // was #fef2f2
const redBd   = "rgba(220, 38, 38, 0.30)";   // was #fca5a5
const amber   = "#92400e";
const amberBg = "rgba(217, 119, 6, 0.10)";   // was #fefce8
const amberBd = "rgba(217, 119, 6, 0.35)";   // was #fcd34d
const surface     = "hsl(var(--card))";
const surfaceAlt  = "hsl(var(--surface-alt))";
const border      = "hsl(var(--border))";
const txtPrimary  = "hsl(var(--foreground))";
const txtSecondary = "hsl(var(--foreground-subtle))";
const txtMuted    = "hsl(var(--muted-foreground))";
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
            <div style={{ fontSize: 10, color: red, fontWeight: 500 }}>⏱ Example: 2–3 hours to resolve</div>
          </div>
          <div style={{ fontSize: 10, color: txtMuted, lineHeight: 1.7 }}>Opens SOP → reads step 1 → switches to tool → does step 1 → returns to doc → loses place → searches → asks senior colleague → interrupts their work → finally resolves</div>
        </div>
        <div className="cs-tribal-divider" style={{ background: border }} />
        {/* Right */}
        <div style={{ padding: 18 }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: green, textTransform: "uppercase" as const, letterSpacing: "0.06em", marginBottom: 10 }}>Experienced technician — same ticket</div>
          <div style={{ background: greenBg, border: `1px solid ${greenBd}`, borderRadius: 6, padding: 11, marginBottom: 10 }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: txtPrimary, marginBottom: 3 }}>Ticket: Office 365 login failure — 47 users</div>
            <div style={{ fontSize: 10, color: green, fontWeight: 500 }}>⏱ Example: 15–20 minutes to resolve</div>
          </div>
          <div style={{ fontSize: 10, color: txtMuted, lineHeight: 1.7 }}>Opens ticket → executes from memory → resolves. Knowledge lives in their head. Invisible. Non-transferable. Unavailable when they're off.</div>
        </div>
      </div>
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────
export default function SuperopsCaseStudy() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div style={{ background: "#f5f5f5", fontFamily: "'Inter', -apple-system, sans-serif", WebkitFontSmoothing: "antialiased", minHeight: "100vh" }}>
      <style dangerouslySetInnerHTML={{ __html: RESPONSIVE_CSS }} />

      {/* Cover */}
      <header style={{ background: surface, borderBottom: `1px solid ${border}`, padding: "96px 24px 72px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{ fontFamily: mono, fontSize: 11, fontWeight: 500, color: txtMuted, letterSpacing: "0.02em", marginBottom: 24 }}
          >
            SuperOps · Dec 2025–Mar 2026 · Cross-functional team · Web · PSA/RMM SaaS
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontFamily: "'Inter', sans-serif", fontSize: 42, fontWeight: 700, lineHeight: 1.15, color: txtPrimary, marginBottom: 20, letterSpacing: "-0.02em" }}
          >
            SuperOps Runbooks
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontSize: 18, fontWeight: 400, color: txtSecondary, lineHeight: 1.65, maxWidth: 560, marginBottom: 32 }}
          >
            Turning tribal knowledge into executable workflows — redesigning how MSP technicians resolve tickets.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div style={{ fontSize: 14, fontWeight: 500, color: txtPrimary, marginBottom: 4 }}>Sachin Raj — Lead Product Designer</div>
            <div style={{ fontFamily: mono, fontSize: 11, color: txtMuted }}>Dec 2025–Mar 2026 · Sole design owner</div>
          </motion.div>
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
              ["Project timeline", "Dec 2025–Mar 2026"],
              ["Tools", "Figma · Miro"],
              ["Status", "shipped"],
            ].map(([label, value]) => (
              <div key={label}>
                <span style={{ fontWeight: 600, color: txtPrimary }}>{label}:{" "}</span>
                {value === "shipped"
                  ? <span style={{ display: "inline-block", background: greenBg, color: green, fontSize: 12, fontWeight: 600, padding: "2px 10px", borderRadius: 4 }}>Shipped</span>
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
            <P>A pre-launch example illustrates the knowledge gap: a recurring ticket could take a new hire 2–3 hours versus 15–20 minutes for an experienced technician. This compares experience levels, not outcomes before and after launch.</P>
            {/* Stat */}
            <div style={{ textAlign: "center", padding: "40px 24px", margin: "32px 0", background: surfaceAlt, borderRadius: 10, border: `1px solid ${border}` }}>
              <div style={{ fontFamily: mono, fontSize: 56, fontWeight: 600, color: txtPrimary, lineHeight: 1, marginBottom: 12 }}>2–3 hrs</div>
              <div style={{ fontSize: 14, color: txtMuted, maxWidth: 480, margin: "0 auto", lineHeight: 1.6 }}>Illustrative new-hire resolution time in the pre-launch example</div>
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
            <div className="cs-table-wrap">
              <table className="cs-table" style={{ borderCollapse: "collapse" as const, fontSize: 14 }}>
                <tbody>
                  {[
                    ["Competitive analysis", "ServiceNow, Jira, Notion, Zapier, Linear — workflow and execution patterns studied"],
                    ["Customer call listening", "Regular sessions on MSP customer calls — listening for friction patterns"],
                    ["Sales team input", "Recurring 'we already have SOPs' objection from prospects"],
                    ["PM alignment", "Understanding edge cases and previous SOP digitisation failures"],
                  ].map(([label, value]) => (
                    <tr key={label} style={{ borderBottom: `1px solid ${border}` }}>
                      <td style={{ padding: "12px 16px", fontWeight: 600, color: txtPrimary, width: 200, verticalAlign: "top" }}>{label}</td>
                      <td style={{ padding: "12px 16px", color: txtSecondary }}>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="cs-scroll-hint">Swipe horizontally to view the full table</div>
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
            <ExpandableScreenshot src="/images/superops/ticket-widget.png" alt="Shipped UI — Runbook widget embedded in the ticket INSIGHTS panel" style={{ width: "100%", borderRadius: 10, border: `1px solid ${border}`, margin: "28px 0 8px", display: "block", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }} />
            <p style={{ fontSize: 11, color: txtMuted, textAlign: "center", marginBottom: 28, fontStyle: "italic" }}>Shipped UI — Runbook widget embedded in the ticket's INSIGHTS panel · technician never leaves the ticket context</p>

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
              <P style={{ marginBottom: 0 }}><strong>What I chose:</strong> Sequential (horizontal, left-to-right): completing one node unlocks the next — "Upon Completion: Unlock" arrow between nodes. Parallel (vertical, top-to-bottom): nodes are independent. Three widget execution modes: Free Flow (all steps active simultaneously), Sequential (only the first step active — completing it unlocks the next), Partially Sequential (some steps free, some dependent — with "Prior step had to be completed to execute this step" tooltip on blocked steps).</P>
              <TradeOff>Managers must understand two layout modes. Mitigated by defaulting to parallel for new runbooks — sequential is opt-in.</TradeOff>
            </div>
            <ExpandableScreenshot src="/images/superops/builder-canvas-final.png" alt="Shipped builder — sequential node canvas with Upon Completion: Unlock arrows and parallel nodes below" style={{ width: "100%", borderRadius: 10, border: `1px solid ${border}`, margin: "24px 0 8px", display: "block", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }} />
            <p style={{ fontSize: 11, color: txtMuted, textAlign: "center", marginBottom: 20, fontStyle: "italic" }}>Shipped builder — horizontal chain = sequential ("Upon Completion: Unlock") · nodes dropped below = parallel/independent · drag to reorder</p>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 20, margin: "0 0 8px" }}>
              <div>
                <ExpandableScreenshot src="/images/superops/builder-action-picker.jpg" alt="Builder empty state — Select action dropdown listing available action types" style={{ width: "100%", borderRadius: 10, border: `1px solid ${border}`, display: "block", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }} />
                <p style={{ fontSize: 11, color: txtMuted, textAlign: "center", margin: "8px 0 0", fontStyle: "italic" }}>Empty canvas · "Select action" picker shows available action types with distinct icons</p>
              </div>
              <div>
                <ExpandableScreenshot src="/images/superops/builder-node-canvas.jpg" alt="Populated builder — vertical list of real nodes, Request Approval tooltip, Upon Completion: Unlock connector" style={{ width: "100%", borderRadius: 10, border: `1px solid ${border}`, display: "block", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }} />
                <p style={{ fontSize: 11, color: txtMuted, textAlign: "center", margin: "8px 0 0", fontStyle: "italic" }}>Live runbook — checklist, script, and approval nodes · tooltip shows role assignment · "Upon Completion: Unlock" connector visible</p>
              </div>
            </div>
            <ExpandableScreenshot src="/images/superops/execution-modes.png" alt="Three widget execution modes — Free flow, Sequential, Partially Sequential" style={{ width: "100%", borderRadius: 10, border: `1px solid ${border}`, margin: "8px 0 8px", display: "block", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }} />
            <p style={{ fontSize: 11, color: txtMuted, textAlign: "center", marginBottom: 8, fontStyle: "italic" }}>Three execution modes as seen by the technician · Sequential locks steps until prior is complete ("Complete the previous action to proceed")</p>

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
            <ExpandableScreenshot src="/images/superops/run-script-variables.png" alt="Run Script node — Windows/Mac/Linux script selection with runtime variable mapping to ticket fields" style={{ width: "100%", borderRadius: 10, border: `1px solid ${border}`, margin: "28px 0 8px", display: "block", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }} />
            <p style={{ fontSize: 11, color: txtMuted, textAlign: "center", marginBottom: 0, fontStyle: "italic" }}>Action Node depth — Run Script with cross-platform support (Win/Mac/Linux) · runtime variables bound to ticket fields at authoring time</p>
          </Section>

          {/* 05 — Solution */}
          <Section num="05 — Solution">
            <H2>What we built — two interfaces sharing one data model</H2>
            {[
              { label: "The Builder (Manager)", desc: "A node-based canvas where managers design runbooks. Multiple step types available from a left sidebar. Nodes arranged sequentially (horizontal, 'Upon Completion: Unlock' arrows) or in parallel (vertical, independent). One-to-one dependency logic in v1. Applied to specific client accounts (e.g. Stellar Solutions)." },
              { label: "The Widget (Technician)", desc: "An execution panel embedded directly in the ticket INSIGHTS section. Displays the runbook name, a progress counter ('1 of 6 Completed'), and a flat checklist of steps with action type labels. Every step is manually marked complete. Bulk actions fire automatically with pre-execution warning. Each action node surfaces the relevant interface in-context." },
            ].map(b => (
              <div key={b.label} style={{ margin: "24px 0", padding: 24, background: surfaceAlt, borderRadius: 10, border: `1px solid ${border}` }}>
                <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 600, color: blue, textTransform: "uppercase" as const, letterSpacing: "0.04em", marginBottom: 10 }}>{b.label}</div>
                <p style={{ fontSize: 14, color: txtSecondary, lineHeight: 1.7, marginBottom: 0 }}>{b.desc}</p>
              </div>
            ))}
            <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 600, color: blue, letterSpacing: "0.04em", textTransform: "uppercase" as const, margin: "40px 0 12px" }}>Ticket + Runbook in action</div>
            <ExpandableScreenshot src="/images/superops/ticket-reply-action.png" alt="Step executed — Send Reply action triggered from runbook, reply composer pre-populated in the ticket" style={{ width: "100%", borderRadius: 10, border: `1px solid ${border}`, margin: "0 0 8px", display: "block", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }} />
            <p style={{ fontSize: 11, color: txtMuted, textAlign: "center", marginBottom: 20, fontStyle: "italic" }}>Action Node triggered — "Email Acknowledgement" reply template surfaces directly in the ticket composer · technician reviews and sends without leaving the ticket</p>
            <ExpandableScreenshot src="/images/superops/widget-progress.png" alt="Widget execution states — completed steps, in-progress script, cancelled step shown in-line" style={{ width: "100%", borderRadius: 10, border: `1px solid ${border}`, margin: "0 0 8px", display: "block", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }} />
            <p style={{ fontSize: 11, color: txtMuted, textAlign: "center", marginBottom: 0, fontStyle: "italic" }}>Widget execution states — completed (strikethrough), in-progress script with "Check output" link, cancelled step shown in-line</p>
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
            <H2>Post-launch observation and measurement plan</H2>
            <div style={{ background: amberBg, border: `1px solid ${amberBd}`, borderRadius: 6, padding: "12px 16px", margin: "20px 0", fontSize: 13, color: amber }}>After launch, typical issues covered by a configured runbook were measured at about 15–20 minutes to resolve. The pre-launch technician example above is a separate comparison, not a matched before-and-after baseline.</div>
            <div className="cs-2col" style={{ margin: "28px 0" }}>
              {[
                { title: "Resolution Speed", metric: "~15–20 min", desc: "Measured post-launch resolution time for typical issues covered by a configured runbook." },
                { title: "Volume Throughput", metric: "Tickets per day", desc: "Track tickets completed per technician when runbooks are available." },
                { title: "Knowledge Dependency", metric: "Escalations", desc: "Assess whether technicians rely less on colleagues for recurring tickets." },
                { title: "Tracking Ready", metric: "Event plan", desc: "Mixpanel tracking was designed for creation, association, triggers and completions." },
              ].map(o => (
                <div key={o.title} style={{ padding: 20, borderRadius: 10, border: `1px solid ${border}`, background: surface, borderLeft: `3px solid ${greenBd}` }}>
                  <h4 style={{ fontFamily: mono, fontSize: 11, fontWeight: 600, color: green, textTransform: "uppercase" as const, letterSpacing: "0.04em", marginBottom: 8 }}>{o.title}</h4>
                  <div style={{ fontFamily: mono, fontSize: 20, fontWeight: 600, color: txtPrimary, display: "block", marginBottom: 6 }}>{o.metric}</div>
                  <p style={{ fontSize: 14, color: txtSecondary, lineHeight: 1.6, marginBottom: 0 }}>{o.desc}</p>
                </div>
              ))}
            </div>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: txtPrimary, margin: "32px 0 16px" }}>Measurement framework</h3>
            <div className="cs-table-wrap" style={{ border: `1px solid ${border}`, borderRadius: 10 }}>
              <table className="cs-table" style={{ borderCollapse: "collapse" as const, fontSize: 13 }}>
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
            </div>
            <div className="cs-scroll-hint">Swipe horizontally to view the full table</div>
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
