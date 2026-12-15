import { ExpandableScreenshot } from "@/components/ExpandableScreenshot";
import React, { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// ─── Design tokens ─────────────────────────────────────────────────────────────
const blue      = "#0057e6";
const blueLt    = "rgba(0, 87, 230, 0.09)";
const blueBd    = "rgba(0, 87, 230, 0.22)";
const surface   = "hsl(var(--card))";
const surfaceAlt = "hsl(var(--surface-alt))";
const border    = "hsl(var(--border))";
const txt       = "hsl(var(--foreground))";
const txtSub    = "hsl(var(--foreground-subtle))";
const txtMuted  = "hsl(var(--muted-foreground))";
const positiveFg = "#16a34a";
const positiveBg = "rgba(22, 163, 74, 0.09)";
const positiveBd = "rgba(22, 163, 74, 0.28)";
const cautionFg  = "#b45309";
const cautionBg  = "rgba(217, 119, 6, 0.09)";
const cautionBd  = "rgba(217, 119, 6, 0.30)";
const mono       = "'JetBrains Mono', monospace";

// ─── Responsive CSS ─────────────────────────────────────────────────────────────
const CSS = `
  .kfai-page { background: hsl(var(--background)); font-family: Inter, -apple-system, sans-serif; }
  .kfai-wrap { max-width: 800px; margin: 0 auto; padding: 112px 24px 80px; }
  .kfai-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .kfai-grid3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; }
  .kfai-grid6 { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; }
  .kfai-phrasing { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; }
  .kfai-statrow { display: flex; gap: 0; border-top: 1px solid hsl(var(--border)); border-bottom: 1px solid hsl(var(--border)); }
  .kfai-convo  { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; }
  .kfai-learn  { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .kfai-stats-inline { display: flex; gap: 14px; }
  .kfai-table  { width: 100%; border-collapse: collapse; font-size: 13.5px; }
  .kfai-table thead th {
    font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 600;
    text-transform: uppercase; letter-spacing: .05em;
    color: hsl(var(--muted-foreground)); background: hsl(var(--surface-alt));
    text-align: left; padding: 11px 15px; border-bottom: 2px solid hsl(var(--border));
  }
  .kfai-table tbody td {
    padding: 13px 15px; border-bottom: 1px solid hsl(var(--border) / 0.6);
    vertical-align: top; line-height: 1.6; color: hsl(var(--foreground-subtle));
  }
  .kfai-table tbody td:first-child { font-weight: 600; color: hsl(var(--foreground)); }
  .kfai-table tbody tr:last-child td { border-bottom: none; }
  @media (max-width: 720px) {
    .kfai-wrap { padding: 100px 16px 60px; }
    .kfai-grid2, .kfai-grid3, .kfai-grid6, .kfai-phrasing,
    .kfai-convo, .kfai-learn, .kfai-stats-inline { grid-template-columns: 1fr; flex-direction: column; }
    .kfai-statrow { flex-direction: column; border: 1px solid hsl(var(--border)); border-radius: 8px; overflow: hidden; }
    .kfai-table thead th, .kfai-table tbody td { font-size: 12px; padding: 9px 11px; }
  }
`;

// ─── Primitives ─────────────────────────────────────────────────────────────────
const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: blue, textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: 6 }}>{children}</div>
);
const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{ fontSize: 22, fontWeight: 700, color: txt, lineHeight: 1.3, marginBottom: 18, letterSpacing: "-0.3px" }}>{children}</h2>
);
const Body = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <p style={{ color: txtSub, marginBottom: 14, lineHeight: 1.75, ...style }}>{children}</p>
);
const Callout = ({ label, children }: { label?: string; children: React.ReactNode }) => (
  <div style={{ borderLeft: `3px solid ${blue}`, background: blueLt, padding: "16px 20px", borderRadius: "0 8px 8px 0", margin: "22px 0" }}>
    {label && <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: blue, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>{label}</div>}
    <p style={{ fontSize: 14, fontStyle: "italic", color: txt, margin: 0, lineHeight: 1.65 }}>{children}</p>
  </div>
);
const ImageBlock = ({ label, src, alt, caption }: { label: string; src: string; alt: string; caption: string }) => (
  <div style={{ margin: "28px 0" }}>
    <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: txtSub, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>{label}</div>
    <ExpandableScreenshot src={src} alt={alt} loading="lazy" decoding="async" style={{ width: "100%", borderRadius: 8, display: "block", border: `1px solid ${border}` }} />
    <p style={{ fontSize: 12, color: txtMuted, textAlign: "center", marginTop: 8, fontStyle: "italic" }}>{caption}</p>
  </div>
);
const Note = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: surfaceAlt, border: `1px solid ${border}`, borderRadius: 8, padding: "18px 22px", margin: "22px 0" }}>
    <p style={{ fontSize: 13.5, color: txtSub, margin: 0, lineHeight: 1.65 }}>{children}</p>
  </div>
);
const Divider = () => <div style={{ borderBottom: `1px solid ${border}`, marginBottom: 56 }} />;

// ─── Main component ─────────────────────────────────────────────────────────────
export default function KissflowAICaseStudy() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="kfai-page">
      <style>{CSS}</style>
      <div className="kfai-wrap">

        {/* ── Cover ─────────────────────────────────────────────────────────── */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontFamily: mono, fontSize: 11, fontWeight: 500, color: txtMuted, letterSpacing: "0.04em", marginBottom: 22 }}>
            Kissflow · Internal Exploration · AI Interaction Design · Conversational UI · 2023
          </div>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 52px)", fontWeight: 800, letterSpacing: "-2px", color: txt, marginBottom: 14, lineHeight: 1.05 }}>
            Conversational Workflow AI
          </h1>
          <p style={{ fontSize: 17, color: txtSub, lineHeight: 1.65, marginBottom: 14, maxWidth: 640 }}>
            An internal exploration into whether natural language could replace manual workflow configuration — and what it would actually take to design that conversation well.
          </p>
          <div style={{ fontFamily: mono, fontSize: 12, fontWeight: 500, color: blue, letterSpacing: "0.02em" }}>
            Sachin Raj — Senior Product Designer
          </div>
        </div>

        {/* ── Context card ──────────────────────────────────────────────────── */}
        <div style={{ background: cautionBg, border: `1px solid ${cautionBd}`, borderRadius: 8, padding: "22px 26px", marginBottom: 56 }}>
          <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: cautionFg, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 14 }}>Project Context</div>
          <dl style={{ display: "grid", gridTemplateColumns: "130px 1fr", gap: "6px 16px" }}>
            {[
              ["Project type", "Internal experimental exploration — not a shipped product"],
              ["Role", "Senior Product Designer — from early stages, closely partnered with Product Owner"],
              ["Company", "Kissflow — workflow automation platform for citizen developers"],
              ["Status", "Concept and prototype — wireframe fidelity"],
              ["Purpose", "Demonstrates design thinking around conversational AI, human-AI interaction, and NLP-driven product creation"],
            ].map(([dt, dd]) => (
              <React.Fragment key={dt}>
                <dt style={{ fontSize: 13, fontWeight: 600, color: cautionFg }}>{dt}</dt>
                <dd style={{ fontSize: 13, color: txtSub }}>{dd}</dd>
              </React.Fragment>
            ))}
          </dl>
        </div>

        {/* ── Section 01 — Context ──────────────────────────────────────────── */}
        <section style={{ marginBottom: 56 }}>
          <SectionLabel>Section 01 — The Context</SectionLabel>
          <H2>A question worth taking seriously</H2>
          <Body>Kissflow is built for citizen developers — people who need to digitise their business processes without writing code. The platform is powerful. But powerful and accessible are not always the same thing.</Body>
          <Body>A manager wanting to create a vendor approval workflow still had to decide: Process, Board, or App? How many approval stages? What notification rules? These are technical configuration questions dressed up in a low-code interface.</Body>
          <Body>Most of the people who needed workflows most couldn't build them without asking someone else. The question that started this exploration: what if you didn't have to?</Body>
          <Callout label="The starting question">"Why can't workflow creation be as easy as having a conversation?"</Callout>
        </section>
        <Divider />

        {/* ── Section 02 — Problem ──────────────────────────────────────────── */}
        <section style={{ marginBottom: 56 }}>
          <SectionLabel>Section 02 — The Problem</SectionLabel>
          <H2>Configuration isn't the same as understanding</H2>

          <div style={{ background: surfaceAlt, border: `1px solid ${border}`, borderRadius: 8, padding: "22px 26px", margin: "22px 0" }}>
            <h4 style={{ fontSize: 14, fontWeight: 600, color: txt, marginBottom: 8 }}>Ravi's story</h4>
            <Body>Ravi is a manager at a mid-sized company. He needs to create a vendor approval process. He isn't a developer, and while Kissflow's low-code tools are user-friendly, he still finds himself stopped at the first decision.</Body>
            <p style={{ fontSize: 14, color: txtSub, margin: 0, lineHeight: 1.65, fontStyle: "italic" }}>"Why does this feel so hard? Why can't I just tell the system what I need?"</p>
          </div>

          <div className="kfai-grid2" style={{ margin: "22px 0" }}>
            {[
              {
                head: "What Ravi needed to do",
                items: ["Create a three-level vendor approval workflow", "Finance approves first", "Procurement second", "CEO final", "Notify the vendor when approved"],
              },
              {
                head: "What the interface asked of him",
                items: ["Choose between Process, Board, or App", "Configure approval stages", "Set task assignments", "Define notification rules", "Map field types", "Set due dates"],
              },
            ].map(col => (
              <div key={col.head} style={{ background: surfaceAlt, border: `1px solid ${border}`, borderRadius: 8, padding: "18px 22px" }}>
                <h4 style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12, color: txtMuted }}>{col.head}</h4>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {col.items.map(li => (
                    <li key={li} style={{ fontSize: 13.5, color: txtSub, padding: "4px 0 4px 14px", position: "relative" }}>
                      <span style={{ position: "absolute", left: 0, color: txtMuted, fontWeight: 700 }}>·</span>{li}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Body>He wasn't complaining about features. He was pointing at a structural gap — the distance between describing a process in business language and configuring it in a tool built for technical logic.</Body>
        </section>
        <Divider />

        {/* ── Section 03 — Hypothesis ───────────────────────────────────────── */}
        <section style={{ marginBottom: 56 }}>
          <SectionLabel>Section 03 — The Hypothesis</SectionLabel>
          <H2>A conversation, not a configuration</H2>

          <Callout>"A user should be able to describe what they want, have a brief conversation that surfaces exactly what the system needs to know, and receive a working workflow — without ever touching a configuration form."</Callout>

          <Body>This was more ambitious than adding a chatbot. A chatbot answers questions. This required an AI that could interpret intent, ask targeted clarifying questions, make intelligent defaults, produce structured output, and allow refinement — while keeping the user in control and building trust through transparency.</Body>

          <ImageBlock
            label="KF Assist — the initial prompt"
            src="https://raw.githubusercontent.com/sachintara/KF_Ai-conversational-workflow/main/1%20-%20Prompt%20box%20with%20text.png"
            alt="KF Assist chat interface showing initial conversation"
            caption="The user describes what they want. The AI confirms its understanding before building anything."
          />
        </section>
        <Divider />

        {/* ── Section 04 — Scope ────────────────────────────────────────────── */}
        <section style={{ marginBottom: 56 }}>
          <SectionLabel>Section 04 — The Scope of What Was Explored</SectionLabel>
          <H2>Beyond workflow creation — mapping the full conversational surface</H2>

          <Body>The exploration didn't stop at "build me a workflow." The team asked a more ambitious question: what if natural language became the primary interface for everything a Kissflow user does?</Body>
          <Body>This required mapping the complete conversational surface area of the platform — every type of request a user might make, across every role, across the full lifecycle of a workflow.</Body>

          <div className="kfai-grid3" style={{ margin: "22px 0" }}>
            {[
              { role: "Flow Admin", desc: "Creates workflows and applications. Configures field properties — conditional styling, visibility rules, validation logic. Manages permissions, reports, and integrations." },
              { role: "End User", desc: "Starts new requests. Approves, rejects, and reassigns tasks. Follows up on submissions. Checks status and progress. Accesses shared reports." },
              { role: "Super Admin", desc: "Manages account settings, users, and groups. Configures integrations (Salesforce, QuickBooks). Conducts audits. Oversees system health." },
            ].map(r => (
              <div key={r.role} style={{ background: surfaceAlt, border: `1px solid ${border}`, borderRadius: 8, padding: "18px" }}>
                <h4 style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: blue, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>{r.role}</h4>
                <p style={{ fontSize: 13, color: txtSub, margin: 0, lineHeight: 1.6 }}>{r.desc}</p>
              </div>
            ))}
          </div>

          <div className="kfai-grid6" style={{ margin: "22px 0" }}>
            {[
              { n: "1", title: "Create & Configure", desc: "Build applications, configure field behaviour, set conditional logic" },
              { n: "2", title: "Start & Submit", desc: "Initiate requests for leave, travel, purchases, vendor registration" },
              { n: "3", title: "Approve & Reject", desc: "Review and act on pending tasks across all workflow types" },
              { n: "4", title: "Manage & Act", desc: "Reassign, update, close, and track tasks through conversation" },
              { n: "5", title: "Track & Communicate", desc: "Follow up on submissions, check progress, manage notifications" },
              { n: "6", title: "Report & Analyse", desc: "Query data, surface reports, analyse trends — conversationally" },
            ].map(d => (
              <div key={d.n} style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: "18px" }}>
                <span style={{ fontFamily: mono, fontSize: 18, fontWeight: 600, color: blue, marginBottom: 6, display: "block" }}>{d.n}</span>
                <h5 style={{ fontSize: 13, fontWeight: 600, color: txt, marginBottom: 5 }}>{d.title}</h5>
                <p style={{ fontSize: 12, color: txtMuted, margin: 0, lineHeight: 1.55 }}>{d.desc}</p>
              </div>
            ))}
          </div>
        </section>
        <Divider />

        {/* ── Section 05 — Research ─────────────────────────────────────────── */}
        <section style={{ marginBottom: 56 }}>
          <SectionLabel>Section 05 — The Research Foundation</SectionLabel>
          <H2>Understanding how people actually describe what they want</H2>

          <Body>Before designing the interface, the team needed to understand how people naturally phrase workflow requests — and how unpredictably they do it.</Body>

          <div className="kfai-phrasing" style={{ margin: "22px 0" }}>
            {[
              {
                head: '"Overdue tasks"',
                items: ['"What tasks are overdue?"', '"Show me my pending tasks that are late"', '"Which of my tasks have passed their deadline?"', '"List everything overdue"', '"I need to see tasks I haven\'t completed on time"'],
              },
              {
                head: '"Vendor approval workflow"',
                items: ['"Build a vendor approval process"', '"I need to create a vendor onboarding workflow"', '"Set up a workflow for approving new vendors"', '"Create an approval process for vendor registration"'],
              },
              {
                head: '"Sales report"',
                items: ['"Show me the sales report for the USA"', '"What are the US sales figures?"', '"Pull up the latest sales data for America"', '"Give me sales numbers by US region"'],
              },
            ].map(col => (
              <div key={col.head} style={{ background: surfaceAlt, border: `1px solid ${border}`, borderRadius: 8, padding: "18px" }}>
                <h5 style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: blue, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 12 }}>{col.head}</h5>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {col.items.map(li => (
                    <li key={li} style={{ fontSize: 13, color: txtSub, padding: "5px 0", borderBottom: `1px solid ${border}` }}>
                      {li}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="kfai-statrow" style={{ margin: "22px 0" }}>
            {[
              { n: "3", l: "User roles" },
              { n: "6", l: "Interaction domains" },
              { n: "~100", l: "Distinct scenarios" },
              { n: "5–10", l: "Phrasings each" },
            ].map(s => (
              <div key={s.l} style={{ flex: 1, textAlign: "center", padding: "18px 10px" }}>
                <span style={{ fontFamily: mono, fontSize: 24, fontWeight: 600, color: blue, display: "block" }}>{s.n}</span>
                <span style={{ fontSize: 12, color: txtMuted, marginTop: 4, display: "block" }}>{s.l}</span>
              </div>
            ))}
          </div>

          <Body>For every scenario, the team documented: the job-to-be-done, a user story capturing motivation and context, and 5–10 alternative phrasings. This NLP training corpus was the research foundation for every design decision about what the AI would need to understand.</Body>

          <Callout label="Key insight">This research revealed something important: the AI's hardest challenge wasn't building the workflow. It was understanding what the user actually meant — before any building began.</Callout>
        </section>
        <Divider />

        {/* ── Section 06 — Interaction Model ───────────────────────────────── */}
        <section style={{ marginBottom: 56 }}>
          <SectionLabel>Section 06 — The Interaction Model</SectionLabel>
          <H2>What the conversation needed to do</H2>

          <Body>Designing this conversation required working through problems that screen design doesn't prepare you for. The principles that emerged:</Body>

          <div style={{ overflowX: "auto", margin: "22px 0" }}>
            <table className="kfai-table">
              <thead>
                <tr><th>Principle</th><th>Reasoning</th></tr>
              </thead>
              <tbody>
                {[
                  ["Confirm before building", "The AI restates its understanding before taking action. One confirmation turn prevents building the wrong thing entirely."],
                  ["Transparent pipeline", "When the AI builds, users see exactly what's happening: Collecting requirements → Validating → Building → Ready. This builds the trust needed for users to believe the output."],
                  ["Dual output: spec and preview", "Every generated component offers a structured specification AND a live preview simultaneously. The spec is for understanding and refinement; the preview is for confidence."],
                  ["One clarifying question at a time", "When the AI needs more information, it asks one question — the most important one. Never a form masquerading as a conversation."],
                  ["Iterative refinement through chat", "Users don't have to get it right in the first prompt. 'Add an attachment field' after the initial build is handled as naturally as the first message."],
                  ["Graceful scope management", "For requests the AI cannot fully handle, it acknowledges the limit explicitly, handles what it can, and routes appropriately."],
                ].map(([p, r]) => (
                  <tr key={p}><td>{p}</td><td>{r}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <ImageBlock
            label="The transparent build pipeline"
            src="https://raw.githubusercontent.com/sachintara/KF_Ai-conversational-workflow/main/5%20-%20Loading.png"
            alt="KF Assist build pipeline showing four steps: Collecting requirements, Validating, Building, Ready"
            caption="Collecting requirements → Validating → Building → Ready. The pipeline makes the AI's process legible — not decorative."
          />

          <ImageBlock
            label="Structured specification alongside generated UI"
            src="https://raw.githubusercontent.com/sachintara/KF_Ai-conversational-workflow/main/4%20-%20Expand%20view%20of%20User%20story.png"
            alt="User Story Map modal showing roles and structured functionalities"
            caption="The AI generates a structured role-based specification alongside the live app — making its interpretation visible and correctable."
          />
        </section>
        <Divider />

        {/* ── Section 07 — AI Across Different Tasks ────────────────────────── */}
        <section style={{ marginBottom: 56 }}>
          <SectionLabel>Section 07 — The AI Across Different Tasks</SectionLabel>
          <H2>The same interface — three completely different types of work</H2>

          <Body>The most distinctive design decision was not limiting the AI to workflow creation. The exploration asked: what if this became the primary interface for everything — building, managing, tracking, and analysing?</Body>

          <div className="kfai-convo" style={{ margin: "22px 0" }}>
            {[
              {
                label: "Workflow Creation",
                accent: blue,
                user: '"I need a vendor approval workflow. Three levels — Finance, then Procurement, then CEO."',
                ai: '"Got it. Who should be notified when each level approves? Should the vendor receive confirmation on final approval?"',
                caption: "AI extracts missing pieces through targeted questions — not a form.",
              },
              {
                label: "Task Management",
                accent: positiveFg,
                user: '"What are the items I have to work today?"',
                ai: "Surfaces overdue tasks with initiated-by, status, and due date — plus inline action chips: Change due date · Reassign · Show status · Change priority",
                caption: "AI surfaces context and enables action in the same turn.",
              },
              {
                label: "Data & Reporting",
                accent: "#7c3aed",
                user: '"Show me the sales annual report shared with me?"',
                ai: "Surfaces a regional data table (UAE, North America, Australia, Tokyo, USA) with relevant follow-up questions",
                caption: "Data queries handled conversationally — no navigation, no filter menus.",
              },
            ].map(c => (
              <div key={c.label} style={{ background: surface, border: `1px solid ${border}`, borderLeft: `4px solid ${c.accent}`, borderRadius: "0 8px 8px 0", padding: "18px" }}>
                <div style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12, color: txtMuted }}>{c.label}</div>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: txtMuted, textTransform: "uppercase", letterSpacing: "0.04em" }}>User: </span>
                  <span style={{ fontSize: 13, color: txt, fontWeight: 500 }}>{c.user}</span>
                </div>
                <div style={{ marginBottom: 10 }}>
                  <span style={{ fontFamily: mono, fontSize: 10, fontWeight: 600, color: txtMuted, textTransform: "uppercase", letterSpacing: "0.04em" }}>AI: </span>
                  <span style={{ fontSize: 13, color: txtSub }}>{c.ai}</span>
                </div>
                <p style={{ fontSize: 12, color: txtMuted, fontStyle: "italic", margin: 0, paddingTop: 8, borderTop: `1px solid ${border}` }}>{c.caption}</p>
              </div>
            ))}
          </div>

          <ImageBlock
            label="Task management — overdue items with inline actions"
            src="https://i.ibb.co/N63sSSk1/Screenshot-2026-08-13-at-9-38-01-PM.png"
            alt="Kissflow AI showing overdue task list with inline action chips"
            caption='"What are the items I have to work today?" — the AI surfaces overdue tasks and exposes contextual actions inline. No navigation required.'
          />

          <ImageBlock
            label="Data analysis — sales report queried conversationally"
            src="https://i.ibb.co/GQ8GsG88/Screenshot-2026-08-13-at-9-36-56-PM.png"
            alt="Kissflow AI showing sales report split-screen with chart and conversational query"
            caption='"Show me the sales annual report shared with me?" — the AI surfaces a regional data table, generates a trends chart, and proactively suggests follow-up questions.'
          />

          <Note>
            The same conversational model handled creation, management, and analysis. The interaction pattern — state intent, AI confirms or asks one question, AI acts, user refines — remained consistent regardless of task type. That consistency was a deliberate design decision.
          </Note>
        </section>
        <Divider />

        {/* ── Section 08 — What Was Designed ───────────────────────────────── */}
        <section style={{ marginBottom: 56 }}>
          <SectionLabel>Section 08 — What Was Designed</SectionLabel>
          <H2>A complete concept, at wireframe fidelity</H2>

          <div className="kfai-stats-inline" style={{ margin: "22px 0" }}>
            {[
              { n: "~100", l: "Scenarios documented" },
              { n: "3", l: "User roles fully mapped" },
            ].map(s => (
              <div key={s.l} style={{ background: blueLt, border: `1px solid ${blueBd}`, borderRadius: 8, padding: "16px 24px", textAlign: "center", flex: 1 }}>
                <span style={{ fontFamily: mono, fontSize: 28, fontWeight: 600, color: blue, display: "block" }}>{s.n}</span>
                <span style={{ fontSize: 12, color: txtSub, marginTop: 4, display: "block" }}>{s.l}</span>
              </div>
            ))}
          </div>

          <ImageBlock
            label="The full interface — conversation, specification, and generated application"
            src="https://raw.githubusercontent.com/sachintara/KF_Ai-conversational-workflow/main/3%20-%20Builder%20with%20user%20stories.png"
            alt="Three-panel Kissflow AI interface: KF Assist chat, User Story Map, and generated dashboard"
            caption="Three panels working together: the conversation (left), the AI-generated structured specification (centre), and the live application output (right). Each serves a different user need simultaneously."
          />

          <Body>The design work covered: the conversational interface model, the transparent build pipeline, dual output (structured spec + live preview), the full interaction pattern for creation, management, and reporting tasks, iterative refinement through continued conversation, and graceful handling of ambiguous requests.</Body>

          <Note>All designs were at wireframe fidelity. The goal was to validate the interaction model and conversation patterns — not produce a production UI.</Note>
        </section>
        <Divider />

        {/* ── Section 09 — Key Design Decisions ────────────────────────────── */}
        <section style={{ marginBottom: 56 }}>
          <SectionLabel>Section 09 — Key Design Decisions</SectionLabel>
          <H2>The choices that shaped the concept</H2>

          <div style={{ overflowX: "auto", margin: "22px 0" }}>
            <table className="kfai-table">
              <thead>
                <tr><th>Decision</th><th>Trade-off</th><th>Reasoning</th></tr>
              </thead>
              <tbody>
                {[
                  ["Confirm before building, not after", "Slower initial response vs. building the wrong thing", "An AI that confidently builds the wrong workflow is worse than one that pauses to check. Confirmation adds one turn but eliminates rebuild cost."],
                  ["Transparent build pipeline", "Visual complexity vs. feels like a black box", "Users needed to trust an AI making consequential decisions about their workflows. The checklist made the AI's process legible — not decorative."],
                  ["Dual output: spec and preview simultaneously", "More to design vs. a single output format", "Different users needed different things from the same output. Non-technical users needed the preview. Anyone wanting to modify needed the spec."],
                  ["Common use cases first, then expand", "Limited initial scope vs. trying to handle everything", "Leave management, vendor approvals, task queries covered 80% of real usage. Validating the interaction model here before expanding reduced risk."],
                  ["Conversation as editing interface", "Unconventional vs. familiar edit-in-place UI", '"Add an attachment field to the leave request form" is faster and more intuitive than finding the field in a form builder. The conversation is the editing surface.'],
                ].map(([d, t, r]) => (
                  <tr key={d}><td>{d}</td><td>{t}</td><td>{r}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <Divider />

        {/* ── Section 10 — Challenges and Learnings ────────────────────────── */}
        <section style={{ marginBottom: 56 }}>
          <SectionLabel>Section 10 — Challenges and Learnings</SectionLabel>
          <H2>What the exploration revealed</H2>

          <div className="kfai-learn" style={{ margin: "22px 0" }}>
            {[
              { n: "01", t: "Interpreting intent is harder than it looks", p: "The NLP research revealed users phrase the same request in wildly different ways — from vague ('update my request') to hyper-specific ('change the start date on leave request #4521 to next Monday'). The AI needed to handle the full spectrum without breaking on either end." },
              { n: "02", t: "Simplicity and complexity are in genuine tension", p: "A leave request form is simple. A vendor approval workflow with conditional escalation, SLA tracking, and Salesforce integration is not. Scoping to common use cases first wasn't a limitation — it was the right sequencing strategy." },
              { n: "03", t: "Trust is earned through transparency, not capability", p: "Users were more comfortable with an AI that showed its work than one that produced perfect output silently. The transparent build pipeline mattered not because it was technically necessary, but because it made the AI feel accountable." },
              { n: "04", t: "Conversation design is a distinct discipline", p: "Designing a conversation is not like designing a form or a flow. It has no fixed layout, no standard components, no predictable state. Getting this right required thinking in patterns — not screens — and documenting those patterns systematically before any interface design began." },
            ].map(l => (
              <div key={l.n} style={{ padding: "20px 22px", background: surfaceAlt, border: `1px solid ${border}`, borderRadius: 8 }}>
                <span style={{ fontFamily: mono, fontSize: 13, fontWeight: 600, color: blue, marginBottom: 8, display: "block" }}>{l.n}</span>
                <h4 style={{ fontSize: 14, fontWeight: 600, color: txt, marginBottom: 8 }}>{l.t}</h4>
                <p style={{ fontSize: 13, color: txtSub, margin: 0, lineHeight: 1.65 }}>{l.p}</p>
              </div>
            ))}
          </div>
        </section>
        <Divider />

        {/* ── Section 11 — Where This Points ───────────────────────────────── */}
        <section style={{ marginBottom: 56 }}>
          <SectionLabel>Section 11 — Where This Points</SectionLabel>
          <H2>What this exploration pointed toward</H2>

          <div style={{ margin: "22px 0" }}>
            {[
              {
                t: "A production v1 would start narrow",
                p: "The right first scope is workflow creation for the two or three most common process types — not all six interaction domains simultaneously. Validating the core creation conversation before expanding to management, reporting, and administration reduces risk and builds user confidence.",
              },
              {
                t: "The AI needs to make its reasoning visible",
                p: "A production version should show not just the build pipeline but the decisions the AI made — 'I added a manager escalation step because you mentioned a three-level process.' This moves from transparency to genuine interpretability.",
              },
              {
                t: "The conversation is the product",
                p: "In most software, the interface is the product and AI is a feature. In this model, the relationship inverts — the conversation is the product and the traditional interface becomes a layer that conversation makes accessible. That's a fundamentally different design challenge, and one worth continuing to explore.",
              },
            ].map((item, i, arr) => (
              <div key={item.t} style={{ padding: "20px 0", borderBottom: i < arr.length - 1 ? `1px solid ${border}` : "none" }}>
                <h4 style={{ fontSize: 15, fontWeight: 600, color: txt, marginBottom: 8 }}>{item.t}</h4>
                <p style={{ fontSize: 14, color: txtSub, margin: 0, lineHeight: 1.7 }}>{item.p}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Closing ───────────────────────────────────────────────────────── */}
        <div style={{ background: positiveBg, border: `1px solid ${positiveBd}`, borderRadius: 8, padding: "20px 24px", margin: "0 0 16px", fontSize: 13.5, color: positiveFg, lineHeight: 1.65, fontWeight: 500 }}>
          Conversation design is a discipline in its own right — not a feature of the interface, but the interface itself. This exploration was foundational in shaping how I think about AI product design.
        </div>

      </div>

      {/* ── Back to Work ──────────────────────────────────────────────────────── */}
      <section style={{ background: "hsl(var(--surface-dark))" }}>
        <Link href="/work" className="block" style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px", textAlign: "center", textDecoration: "none" }}>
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
