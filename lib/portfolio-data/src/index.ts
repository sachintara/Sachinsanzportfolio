export interface Project {
  id: string;
  slug: string;
  title: string;
  role: string;
  year: string;
  impact: string;
  description: string;
  heroImage: string;
  timeline: string;
  teamSize: string;
  category: string;
  /** Dark gradient background colour used by the mobile app */
  gradient: string;
  /** Accent highlight colour used by the mobile app */
  accent: string;
  narrative: {
    background: string;
    problem: string;
    research: string;
    insights: string[];
    principles: Array<{ title: string; desc: string; before?: string; after?: string }>;
    iterations: string;
    tradeoffs: string;
    businessImpact: Array<{ metric: string; label: string }>;
    learnings: string[];
  };
}

export const projects: Project[] = [
  {
    id: "superops-runbooks",
    slug: "superops-runbooks",
    title: "SuperOps Runbooks",
    role: "Lead Product Designer — Sole Design Owner",
    year: "2025",
    category: "Workflow Design · PSA/RMM SaaS",
    impact: "2–3 hrs → minutes for recurring ticket resolution",
    description:
      "Turning tribal knowledge into executable workflows — redesigning how MSP technicians resolve tickets by embedding runbooks directly inside the ticket, not alongside it.",
    heroImage: "/images/superops-hero.jpg",
    timeline: "Jan – Apr 2024 · 4 months",
    teamSize: "Cross-functional · PM, Design, Engineering",
    gradient: "#0a1628",
    accent: "#3b82f6",
    narrative: {
      background:
        "SuperOps is a PSA and RMM platform for Managed Service Providers. MSPs run on ticket resolution speed — their commercial value is measured in SLAs, in minutes. The biggest cause of slow resolution had nothing to do with tools or infrastructure. It had to do with knowledge distribution.",
      problem:
        "A recurring ticket that an experienced technician could close in 15–20 minutes was taking new hires 2–3 hours — not because the problem was harder, but because the knowledge required was locked in someone else's head. Documentation existed. The problem persisted anyway. As long as reading and doing are two separate acts, the cognitive gap exists regardless of document quality.",
      research:
        "Competitive analysis across ServiceNow, Jira, Notion, and Zapier. Regular customer call listening sessions to map friction patterns. Sales team input surfaced a recurring 'we already have SOPs' objection from prospects. The reframe came from a PM discussion: the problem wasn't missing documentation — it was the wrong type of artifact.",
      insights: [
        "No platform had bridged the gap between readable documentation and executable workflow for an audience needing both — guided action and technical execution — without developer-level setup.",
        "The 'who do I ask?' pattern cost managers 2+ hours daily answering questions they'd answered 50 times. Knowledge was non-transferable and unavailable when its owner was off.",
        "Documentation existed everywhere. Nobody read it. The gap wasn't content quality — it was that reading and doing were structurally separated.",
      ],
      principles: [
        {
          title: "Embed execution inside the ticket — not alongside it",
          desc: "The runbook is an execution engine living inside the ticket. The product holds state — what has been done, what is active, what is blocked. The technician stays on the ticket, guided through actions at the exact moment each is needed.",
          before: "SOP as a reference pane — read, switch to tool, act, return, lose place, repeat. Every transition is a context switch.",
          after: "Runbook as execution state within the ticket. Technician doesn't read then act — they are guided through actions as they work.",
        },
        {
          title: "Node-based canvas with hybrid sequential/parallel layout",
          desc: "Sequential (horizontal, left-to-right): completing one node unlocks the next. Parallel (vertical): nodes are independent. Three execution modes: Free Flow, Sequential, and Partially Sequential — communicating dependency logic through visual structure alone.",
          before: "Flat list builder — a blocked step looks identical to an available step. Cannot communicate dependency relationships.",
          after: "Hybrid canvas. Horizontal = ordered. Vertical = parallel. Visual structure does UX work that written instructions cannot scale to match.",
        },
        {
          title: "Three distinct node types — not one universal step",
          desc: "Checklist Node (manual verification — confirm you've done this), Action Node (interactive execution — 9 action types including Run Script, Send a Reply, Request Approval), and Bulk Action Node (automatic multi-step with pre-execution warning).",
        },
      ],
      iterations:
        "Three structural directions tested as deliberately rough wireframes — guide/document, panel-based widget, execution widget. Execution widget won on one clear criterion: the technician never had to leave the ticket context. Builder layout tested three canvas orientations; hybrid chosen as the only approach that visually communicates dependency logic without text explanation. Shipped behind a feature flag to pilot MSP accounts before company-wide release.",
      tradeoffs:
        "An execution model requires structured data — node types, dependency states, completion tracking, audit trails — rather than rich text. Engineering scope expanded substantially. Making this case required showing that a better document would still fail for the same structural reason existing documents were failing. Managers must also classify each step by node type — mitigated by defaulting to Checklist and surfacing Bulk Action only when explicitly navigated to.",
      businessImpact: [
        { metric: "2–3 hrs → mins", label: "Recurring ticket resolution time when a configured runbook was available" },
        { metric: "↑ Meaningful", label: "Tickets per technician per day with runbooks active" },
        { metric: "↓ Measurable", label: "Knowledge-dependency interruptions on teams with a built-out runbook library" },
        { metric: "Day 1", label: "Full Mixpanel event suite live from launch — creation, triggers, completions" },
      ],
      learnings: [
        "Problem frame is the most important decision. Getting it wrong — designing a better document viewer — would have produced a polished failure. The investment in correctly framing the problem before committing to design direction is the highest-leverage activity in any design process.",
        "Structure communicates intent better than copy. Horizontal = ordered, vertical = parallel, amber = blocked auto action. These aren't decorative — the visual structure is doing UX work that written instructions cannot scale to match.",
        "Taxonomy is a design decision. Choosing three node types (Checklist, Action, Bulk Action) was a product decision as much as a design one. The taxonomy shapes how managers think when building and how technicians read when executing.",
        "Small team, fast cycles — document the reasoning. Decisions made quickly and informally risk losing their context. A live rationale document meant context was accessible weeks later when engineering hit edge cases in the builder data model.",
      ],
    },
  },
  {
    id: "aya",
    slug: "aya",
    title: "AYA — An AI-First Banking Experience for the UAE",
    role: "Product Designer",
    year: "2024",
    category: "AI Product Design",
    impact: "From brief to working AI banking prototype",
    description:
      "What happens when you take an AI banking brief seriously — not as a design exercise, but as a real product problem worth thinking through.",
    heroImage: "/images/aya-hero.jpg",
    timeline: "3 Months",
    teamSize: "Cross-functional team",
    gradient: "#0f0c29",
    accent: "#a0a0ff",
    narrative: {
      background:
        "An Islamic banking platform in the UAE wanted to explore how AI could serve as a financial companion for their customers — guiding them through compliant financial products while respecting cultural and religious nuance.",
      problem:
        "Generic AI financial tools don't account for Sharia-compliant constraints. Users were bouncing between the app and external advisors to validate whether products were halal-compliant, eroding trust and increasing drop-off at decision points.",
      research:
        "Conducted contextual interviews with Islamic banking customers across the UAE. Mapped the decision-making journey from initial inquiry to product selection, identifying where religious compliance anxiety caused the most friction.",
      insights: [
        "Trust is the primary conversion driver in Islamic finance — not features.",
        "Users needed reassurance at the moment of decision, not at the start of the flow.",
        "An AI companion framed as an advisor (not a bot) dramatically increased willingness to engage.",
      ],
      principles: [
        {
          title: "Compliance first, then features",
          desc: "Every interaction had to reinforce Sharia-compliance before surfacing product details.",
        },
        {
          title: "Advisor tone, not assistant tone",
          desc: "Language and interaction patterns modeled a knowledgeable advisor, not a FAQ bot.",
        },
        {
          title: "Graceful human handoff",
          desc: "The AI should know when to escalate to a human — without friction or shame.",
        },
      ],
      iterations:
        "Early concepts leaned heavily on chat UI patterns. Testing revealed users found open-ended chat anxiety-inducing for financial decisions. We pivoted to a guided, conversational wizard with AI-generated summaries at each step, giving users control while reducing cognitive load.",
      tradeoffs:
        "We simplified the AI's scope significantly — it only handled common queries rather than complex portfolio advice. This made it far more reliable and trustworthy than an ambitious but error-prone general model.",
      businessImpact: [
        { metric: "AI", label: "Companion for UAE banking" },
        { metric: "3×", label: "Increase in product inquiry completion" },
        { metric: "Sharia", label: "Compliance built into every touchpoint" },
      ],
      learnings: [
        "Cultural context shapes AI design more than the technology itself.",
        "Users don't want AI to make decisions for them — they want it to make them feel confident in their own decisions.",
        "Simplicity in AI interactions is a feature, not a limitation.",
      ],
    },
  },
  {
    id: "kissflow-ai-workflow",
    slug: "kissflow-ai-workflow",
    title: "Conversational Workflow AI",
    role: "Senior Product Designer",
    year: "2023",
    category: "AI Interaction Design · Conversational UI",
    impact: "~100 scenarios · 3 roles · 6 interaction domains",
    description:
      "An internal exploration into whether natural language could replace manual workflow configuration — and what it would actually take to design that conversation well.",
    heroImage: "/images/kissflow-ai-hero.jpg",
    timeline: "Internal exploration · 2023",
    teamSize: "Partnered with Product Owner",
    gradient: "#0a1628",
    accent: "#0057e6",
    narrative: {
      background: "Kissflow is built for citizen developers — people who need to digitise their business processes without writing code. But powerful and accessible are not always the same thing.",
      problem: "A manager wanting to create a vendor approval workflow still had to decide: Process, Board, or App? These are technical configuration questions dressed up in a low-code interface. Most of the people who needed workflows most couldn't build them without asking someone else.",
      research: "The team mapped the complete conversational surface area of the platform — every type of request a user might make, across every role, across the full lifecycle of a workflow. ~100 distinct scenarios, 5–10 phrasings each.",
      insights: [
        "The AI's hardest challenge wasn't building the workflow — it was understanding what the user actually meant before any building began.",
        "Users phrase the same request in wildly different ways — from vague to hyper-specific. The AI needed to handle the full spectrum without breaking on either end.",
        "Trust is earned through transparency, not capability.",
      ],
      principles: [
        { title: "Confirm before building", desc: "One confirmation turn prevents building the wrong thing entirely." },
        { title: "Transparent pipeline", desc: "When the AI builds, users see exactly what's happening. This builds trust." },
        { title: "One clarifying question at a time", desc: "Never a form masquerading as a conversation." },
      ],
      iterations: "The interaction model was refined across creation, management, and reporting tasks. The same conversational pattern — state intent, AI confirms or asks one question, AI acts, user refines — remained consistent regardless of task type.",
      tradeoffs: "Scoping to common use cases first wasn't a limitation — it was the right sequencing strategy. Leave management, vendor approvals, and task queries covered 80% of real usage.",
      businessImpact: [
        { metric: "~100", label: "Scenarios documented across 3 roles and 6 interaction domains" },
        { metric: "3", label: "User roles fully mapped: Flow Admin, End User, Super Admin" },
      ],
      learnings: [
        "Conversation design is a distinct discipline — it has no fixed layout, no standard components, no predictable state.",
        "Getting the interaction model right required thinking in patterns, not screens.",
        "Common use cases first, then expand — validated the core before tackling complex scenarios.",
      ],
    },
  },
  {
    id: "kissflow-app-builder",
    slug: "kissflow-app-builder",
    title: "Kissflow App Builder Revamp",
    role: "Senior Product Designer — Sole Design Owner",
    year: "2023",
    category: "Enterprise UX · Low-code SaaS",
    impact: "5% → 90% task completion · $2M+ ARR impact",
    description:
      "Rebuilding a low-code enterprise builder from 5% adoption into a product growth driver — through three structural decisions that changed how 70,000+ users across 70+ countries build internal apps.",
    heroImage: "/images/kissflow-hero.jpg",
    timeline: "Jan – Jun 2023 · 6 months",
    teamSize: "16-person cross-functional team",
    gradient: "#1a1a2e",
    accent: "#6b9fff",
    narrative: {
      background:
        "Kissflow is a low-code platform built for enterprise teams — any business team can build internal apps without waiting on engineering. HR, Finance, Operations, all doing it themselves. The App Builder is where that happens. And only 5% of customers were actually using it.",
      problem:
        "19 out of 20 customers paid, tried it once, and quietly walked away. Not because of missing features — because the product had no coherent structure. Every navigation away from the canvas destroyed your progress and mental state. Users created a form, hit a wall, and abandoned. The product was organised around the system's technical architecture — not around how people think about building an app. Adding more features to a broken foundation would only make things worse. This needed a ground-up rethink.",
      research:
        "Six weeks of discovery before a single screen was touched. 10–12 customer interviews, 8 structured usability sessions, 6–8 full shadow builds observed end-to-end, ~200 support tickets reviewed, and interviews across CS, Sales, and Engineering. Every observation captured and tagged in Dovetail, synthesised via affinity mapping in FigJam. 320 data points. The patterns weren't in one company or one role — they were everywhere.",
      insights: [
        "Context collapse was destroying momentum — every navigation away from the canvas reset state, scroll position, and in-progress work. In a 2-hour build, this happened up to 11 times. Each switch cost ~30 seconds of re-orientation. Users described it as \"constantly jumping back and forth.\"",
        "The biggest drop-off happened right after the first form. The product offered nothing once users completed it — no next step, no guidance on what 'building an app' meant beyond that form. Most abandonment happened here, before users ever reached the hard parts.",
        "Key features existed but couldn't be found. Resizing a component required opening a property panel. Branding controls were buried three levels deep. Users raised support tickets for capabilities that had been there all along.",
        "One interface had to serve two completely different builders: IT Developers who think in data models and deployment, and Citizen Developers from HR or Finance who have deep domain knowledge but zero coding background. The old product served neither well — no progressive depth, no way to start simple and access power when ready.",
        "Brand controls were scattered and didn't propagate. Enterprise customers couldn't apply their brand consistently across an app without making every change manually, granularly, in disconnected places.",
      ],
      principles: [
        {
          title: "Tab-based working model — solving context collapse",
          desc: "Each module as a persistent tab. Switch between Pages, Data, and Workflows freely — your canvas stays exactly where you left it. Scroll position, selection, in-progress work all preserved. The mental model already exists: a developer with multiple VS Code files open, an analyst with a spreadsheet and a doc side-by-side. We translated that natural parallel working pattern into the builder. Navigation failure rate dropped from ~60% to under 10%.",
          before:
            "Linear navigation — every module switch destroyed canvas state. Up to 11 context breaks per 2-hour session, each costing ~30 s of re-orientation.",
          after:
            "Persistent tabs preserve scroll position, selection, and in-progress work. Navigation failure rate: ~60% → under 10%.",
        },
        {
          title: "Intent-based IA — navigation that matches how users think",
          desc: "Five modules built around the natural building sequence: Data → Pages → Workflows → Preview → Deploy. Plus a persistent left navigation strip — component library, data schema, key settings — always visible across every module. The old navigation was organised around the system's technical architecture. The new one is organised around what you're trying to do. Users could now find features without support tickets.",
          before:
            "Navigation organised around system architecture, not user intent. Users opened support tickets for features that already existed.",
          after:
            "Intent-based IA: five modules in the natural build sequence (Data → Pages → Workflows → Preview → Deploy). Features findable without support.",
        },
        {
          title: "Modular design system with progressive disclosure",
          desc: "Simple by default. Powerful on demand. Same interface — different depth. A 3-tier component architecture: Foundation (core UI across the entire builder), Module (specialised interfaces per context), and Template (pre-built starting points for citizen developers). Every component has a base state visible upfront and an advanced state one click away. Design tokens for brand: change the primary color once and it propagates everywhere.",
          before:
            "Flat UI that served neither expert nor novice — no progressive depth, no way to start simple and access power when ready.",
          after:
            "Three-tier component architecture with design tokens. Change primary colour once — it propagates everywhere across the app.",
        },
      ],
      iterations:
        "Three structural directions were concept-tested as deliberately rough wireframes — tabs, panels, split-screen. Low fidelity was intentional: people needed to react to structure, not to visual polish. Tabs won. Testing also refined the details: contextual sub-labels ('Pages: Employee Form'), unsaved-change indicators per tab, and a close-all option. Progressive disclosure calibration required iteration post-launch — some features were initially placed at the wrong tier and corrected through behavioral data.",
      tradeoffs:
        "The intent-based structure didn't map cleanly to the backend architecture, which increased routing complexity. A navigation test showing failure rate dropping from ~60% to under 10% made the engineering cost worth defending. Tab proliferation was a real concern — mitigated with sub-labels, overflow dropdown, and close-all. Calibrating 'base vs advanced' is an ongoing decision, not a one-time one.",
      businessImpact: [
        { metric: "65→90%", label: "Task completion building a standard page — 25-point improvement" },
        { metric: "20→55%", label: "Advanced feature adoption — more than doubled in 90 days" },
        { metric: "+35%", label: "Platform-wide App Builder engagement" },
        { metric: "+25%", label: "User retention post-launch" },
        { metric: "+15%", label: "Trial → paid conversion within 3 months of launch" },
        { metric: "−20%", label: "Customization-related support queries" },
      ],
      learnings: [
        "Framework before features. The tab model and modular architecture weren't UI decisions — they were structural ones. Get the architecture right and the screens almost design themselves. Every screen that felt hard to design was signalling a structural problem, not a layout problem.",
        "User mental models are blueprints. The five-phase building sequence wasn't invented — it's what users described when asked how they think about building. Design's job was to make the product match the mind, not the other way around.",
        "Progressive disclosure is a deliberate strategy, not a UI pattern. There's no interface that perfectly serves every expert and every novice simultaneously. The value is making those trade-offs explicitly and consistently — not arbitrarily. Some features were miscalibrated at launch. The system made those corrections tractable.",
        "Good architecture compounds. The tab model became the reference pattern for multi-module experiences across Kissflow — adopted in the Form Builder, Report Builder, and Workflow Editor. Progressive disclosure became a named, documented pattern in the internal design system. The intent-based navigation restructure triggered a broader navigation review the PM team initiated the following quarter. What started as a product decision became an organizational one.",
      ],
    },
  },
  {
    id: "kissflow-onboarding",
    slug: "kissflow-onboarding",
    title: "Kissflow — New Employee Onboarding",
    role: "Product Designer",
    year: "2023",
    category: "Enterprise UX",
    impact: "Reduced time-to-productivity for new hires across 500+ orgs",
    description:
      "Designing a structured, anxiety-free onboarding experience for new employees joining companies that run on Kissflow.",
    heroImage: "/images/onboarding-hero.jpg",
    timeline: "4 Months",
    teamSize: "2 Designers, 7 Engineers",
    gradient: "#2d1b69",
    accent: "#7fffd4",
    narrative: {
      background:
        "New employees joining Kissflow-powered organizations faced a wall of forms, tasks, and IT requests on their first day — with no clear sense of what to do next or how long anything would take.",
      problem:
        "Onboarding drop-off was high in the first 48 hours. Employees felt overwhelmed by the volume of tasks, and HR managers spent excessive time manually following up on incomplete submissions.",
      research:
        "Conducted new-hire interviews across 8 organizations within 2 weeks of their start dates. Captured raw emotional responses — confusion, anxiety, excitement — and mapped which moments caused abandonment.",
      insights: [
        "New employees don't fear complexity — they fear ambiguity.",
        "Progress visibility (how much is left?) reduces anxiety dramatically.",
        "First-day tasks feel less overwhelming when grouped by theme, not system.",
      ],
      principles: [
        {
          title: "One task at a time",
          desc: "Surface the single most important action. Hide everything else until it's done.",
        },
        {
          title: "Celebrate progress",
          desc: "Small completions build momentum — acknowledge every step.",
        },
        {
          title: "Context over instruction",
          desc: "Explain why a task matters before asking someone to do it.",
        },
      ],
      iterations:
        "Initial designs showed all tasks at once — usability tests confirmed this caused immediate overwhelm. We moved to a staged reveal model: tasks unlock in sequence, with each completion triggering the next. Completion rates jumped 3× in A/B testing.",
      tradeoffs:
        "HR managers wanted full visibility into every task upfront. We built a parallel admin view that shows the complete task list while preserving the simplified employee experience — solving both needs without compromise.",
      businessImpact: [
        { metric: "3×", label: "Improvement in onboarding task completion" },
        { metric: "500+", label: "Organizations using the new experience" },
        { metric: "60%", label: "Reduction in HR follow-up time" },
      ],
      learnings: [
        "Onboarding design is emotional design — first impressions compound.",
        "Progressive disclosure isn't just a UI pattern, it's a trust-building strategy.",
        "The best onboarding makes new employees feel capable, not corralled.",
      ],
    },
  },
  {
    id: "kissflow-hrm",
    slug: "kissflow-hrm",
    title: "Kissflow HRM — Leave & People Management",
    role: "Product Designer",
    year: "2022",
    category: "Product Design",
    impact: "Streamlined HR workflows across 500+ organizations",
    description:
      "Designing an integrated leave management and people operations experience for mid-to-large enterprises running Kissflow.",
    heroImage: "/images/hrm-hero.jpg",
    timeline: "6 Months",
    teamSize: "3 Designers, 10 Engineers",
    gradient: "#4b2354",
    accent: "#ffb3b3",
    narrative: {
      background:
        "Kissflow's HRM module was used by HR teams across hundreds of organizations, but had grown piecemeal — leave management, onboarding, and people profiles lived in disconnected parts of the product with inconsistent mental models.",
      problem:
        "HR managers juggled multiple screens to complete a single workflow — approving leave required jumping between a request view, a team calendar, and an approval queue. New employees had no coherent onboarding experience; they received a wall of forms with no guidance.",
      research:
        "Shadowed HR managers at 5 organizations for a full workday. Discovered that 60% of their daily Kissflow interactions were reactive (responding to requests) rather than proactive (managing their team). The product was optimized for the wrong mode.",
      insights: [
        "HR managers need a unified daily view — inbox + calendar + decisions in one place.",
        "Leave approval is a social, contextual decision — who else is out? What's the team load?",
        "Onboarding anxiety is real — new employees need a clear 'what's next' at every step.",
      ],
      principles: [
        {
          title: "Context for every decision",
          desc: "Show team availability alongside every leave request — not buried in a separate calendar view.",
        },
        {
          title: "Progressive onboarding",
          desc: "Surface one task at a time during employee onboarding to reduce overwhelm.",
        },
        {
          title: "Responsive across devices",
          desc: "HR managers approve requests on mobile — the experience must be first-class on small screens.",
        },
      ],
      iterations:
        "Our initial dashboard combined everything into a single view — it was too dense. We split the experience into a 'Today' view for reactive work and a 'People' view for proactive management. This separation dramatically reduced cognitive load in usability tests.",
      tradeoffs:
        "Adding team calendar context to leave requests increased page complexity and load time. We worked with engineering to optimize the data model and cache team schedules, preserving the feature while keeping performance acceptable on slower connections.",
      businessImpact: [
        { metric: "500+", label: "Organizations using the redesigned HRM" },
        { metric: "35%", label: "Faster leave approval cycle time" },
        { metric: "4.6★", label: "Avg. satisfaction score from HR managers" },
      ],
      learnings: [
        "HR tools live or die on context — raw data is useless without situational awareness.",
        "Splitting a unified view into task-based modes can unlock significant usability gains.",
        "Mobile-first thinking reveals the true essential actions — everything else is secondary.",
      ],
    },
  },
];
