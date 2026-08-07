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
    principles: Array<{ title: string; desc: string }>;
    iterations: string;
    tradeoffs: string;
    businessImpact: Array<{ metric: string; label: string }>;
    learnings: string[];
  };
}

export const projects: Project[] = [
  {
    id: "aya",
    slug: "aya",
    title: "Aya — AI Companion for Islamic Banking",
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
    id: "kissflow-app-builder",
    slug: "kissflow-app-builder",
    title: "Kissflow App Builder Revamp",
    role: "Product Designer",
    year: "2023",
    category: "Enterprise UX",
    impact: "Improved UI/UX customization for 10,000+ enterprise users",
    description:
      "Redesigning Kissflow's App Builder to give enterprise users deep UI customization power without requiring technical expertise.",
    heroImage: "/images/kissflow-hero.jpg",
    timeline: "5 Months",
    teamSize: "2 Designers, 8 Engineers",
    gradient: "#1a1a2e",
    accent: "#6b9fff",
    narrative: {
      background:
        "Kissflow's App Builder lets enterprise teams build internal tools without code. As the customer base scaled to larger organizations, the gap between what users wanted to customize and what the builder allowed them to do grew into a major retention risk.",
      problem:
        "Enterprise admins were hitting walls when trying to brand and customize their internal apps. They needed pixel-level control over layouts, components, and styles — but the existing builder was built for simplicity, not power.",
      research:
        "Ran structured interviews with 20+ enterprise admins and power users across different industries. Identified a clear spectrum from 'configurers' (want presets) to 'builders' (want raw control), and mapped current builder usage against their actual workflow needs.",
      insights: [
        "Enterprise admins think in terms of brand standards, not UI components.",
        "The most requested feature was visual — not functional.",
        "Power users would accept complexity if it was organized and predictable.",
      ],
      principles: [
        {
          title: "Layered complexity",
          desc: "Simple defaults for most users, deep controls exposed progressively for power users.",
        },
        {
          title: "Brand as a first-class concept",
          desc: "Design the system around brand tokens, not individual component settings.",
        },
        {
          title: "What you see is what you get",
          desc: "Every change previewed live — no mental model required.",
        },
      ],
      iterations:
        "First round of testing showed that a settings panel approach overwhelmed users. We moved to an in-canvas property inspector — click a component, see its properties, edit in place. This single change reduced the time-to-first-customization from 8 minutes to under 90 seconds in usability testing.",
      tradeoffs:
        "Deep customization created consistency risks — users could break their own apps by misapplying styles. We introduced a light constraint system (token-based theming) to guide rather than restrict, preserving freedom while reducing support surface.",
      businessImpact: [
        { metric: "90s", label: "Time-to-first-customization (down from 8 min)" },
        { metric: "10K+", label: "Enterprise users impacted" },
        { metric: "40%", label: "Reduction in customization-related support tickets" },
      ],
      learnings: [
        "Enterprise users need power, but they need it organized — not raw.",
        "In-canvas editing beats settings panels for visual tools, every time.",
        "Token-based design systems are the right abstraction for enterprise customization.",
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
