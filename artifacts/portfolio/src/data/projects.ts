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
    id: "compass",
    slug: "compass",
    title: "Compass",
    role: "Lead Designer",
    year: "2024",
    category: "Product Design",
    impact: "34% reduction in task completion time",
    description: "Redesigned the core navigation system for a 10M-user B2B SaaS platform.",
    heroImage: "/images/compass-hero.jpg",
    timeline: "6 Months",
    teamSize: "4 Designers, 12 Engineers",
    narrative: {
      background: "Compass had grown organically over 8 years, accumulating features until its navigation became a labyrinth. Users reported feeling 'lost' and 'overwhelmed' in quarterly surveys. The product was incredibly powerful, but its power was hidden behind a brutal learning curve.",
      problem: "The legacy architecture relied on deep nesting and hidden menus. Power users created elaborate workaround rituals, while new users churned within the first week due to navigational friction.",
      research: "We conducted 40 contextual inquiries with enterprise users, mapping their daily workflows. We discovered that 80% of users only accessed 20% of the platform, but that 20% varied wildly between different roles.",
      insights: [
        "Users rely on spatial memory, not just text labels.",
        "Role-based contexts matter more than feature-based grouping.",
        "Search is often a fallback for failed navigation."
      ],
      principles: [
        { title: "Predictable, not just logical", desc: "System structure should match the user's mental model, not the engineering database schema." },
        { title: "Progressive disclosure", desc: "Show what's needed now. Hide the complexity until it's asked for." },
        { title: "Keyboard first", desc: "Power users shouldn't have to reach for their mouse to navigate." }
      ],
      iterations: "Our first approach was a mega-menu, but testing showed it overwhelmed users. We pivoted to a contextual sidebar paired with a robust command palette (Cmd+K). This satisfied both discoverability for novices and speed for experts.",
      tradeoffs: "We sacrificed some immediate feature visibility for a cleaner interface. This initially caused friction with internal stakeholders who wanted their features 'above the fold', but user testing proved the contextual approach yielded higher task success.",
      businessImpact: [
        { metric: "34%", label: "Reduction in task completion time" },
        { metric: "2.1x", label: "Increase in feature discovery" },
        { metric: "18%", label: "Drop in support tickets related to navigation" }
      ],
      learnings: [
        "Never underestimate the cost of changing muscle memory.",
        "Internal organizational structure often dictates the UI—breaking that mirror is the designer's job.",
        "A command palette isn't a band-aid for bad navigation, it's a parallel highway."
      ]
    }
  },
  {
    id: "meridian",
    slug: "meridian",
    title: "Meridian",
    role: "Principal Designer",
    year: "2023",
    category: "Interaction Design",
    impact: "2.4× improvement in 30-day activation",
    description: "AI-first onboarding for a complex fintech product.",
    heroImage: "/images/meridian-hero.jpg",
    timeline: "4 Months",
    teamSize: "2 Designers, 6 Engineers",
    narrative: {
      background: "Meridian's fintech platform offered unprecedented financial forecasting, but required users to connect multiple accounts and configure complex models before seeing any value.",
      problem: "The 'Time to Value' (TTV) was over 45 minutes. Users were abandoning the onboarding flow at the account connection step because the cognitive load was too high and the payoff too distant.",
      research: "We analyzed drop-off metrics and ran moderated onboarding sessions. The turning point was realizing users didn't trust the system enough to invest 45 minutes without a 'preview' of what they would get.",
      insights: [
        "Trust is earned through micro-interactions.",
        "Users need a 'quick win' within the first 3 minutes.",
        "AI can simulate the end-state before all data is connected."
      ],
      principles: [
        { title: "Show, then ask", desc: "Provide immediate simulated value before asking for heavy data commitments." },
        { title: "Conversational, not transactional", desc: "Frame data collection as a dialogue rather than a form to fill." },
        { title: "Graceful degradation", desc: "The experience must still feel premium even with incomplete data." }
      ],
      iterations: "We replaced the 10-step wizard with a conversational AI interface that generated a sample forecast based on just three questions. Once users saw the potential, they were highly motivated to connect their real accounts.",
      tradeoffs: "We had to build a 'mock' engine that could generate realistic data, which added engineering scope. We traded engineering time upfront for massive gains in user activation.",
      businessImpact: [
        { metric: "2.4x", label: "Improvement in 30-day activation" },
        { metric: "65%", label: "Completion rate of account connection" },
        { metric: "$4.2M", label: "Attributed ARR from recovered signups" }
      ],
      learnings: [
        "Time to Value is the most critical metric in SaaS.",
        "AI is best used as a bridge over friction, not just as a feature.",
        "Sometimes the best design solution is to change the sequence of events, not the interface itself."
      ]
    }
  },
  {
    id: "atlas",
    slug: "atlas",
    title: "Atlas",
    role: "Design Systems Lead",
    year: "2022",
    category: "Design Systems",
    impact: "Reduced design-dev handoff time by 60%",
    description: "Design system and token architecture for a 200-person engineering org.",
    heroImage: "/images/atlas-hero.jpg",
    timeline: "8 Months",
    teamSize: "3 Designers, 4 Engineers",
    narrative: {
      background: "As the company scaled from 50 to 200 engineers, UI inconsistencies multiplied. We had 14 different shades of gray, 6 different button styles, and every new feature felt disjointed from the rest.",
      problem: "Designers were spending 40% of their time redrawing standard components. Engineers were guessing at specs. Handoff was a chaotic negotiation rather than a seamless transition.",
      research: "I audited the entire product ecosystem, cataloging every component. I also interviewed engineers about their friction points with design handoffs.",
      insights: [
        "The gap isn't tools, it's vocabulary.",
        "Static design systems die; they must be treated as living products.",
        "Adoption is driven by developer experience (DX), not just visual perfection."
      ],
      principles: [
        { title: "Shared language", desc: "A token is a decision, not just a value." },
        { title: "Built for change", desc: "The system should anticipate its own evolution." },
        { title: "Invisible constraints", desc: "Make the right way the easiest way." }
      ],
      iterations: "We started with a massive Figma library, but realized it didn't solve the code problem. We pivoted to building a robust design token architecture using Style Dictionary, connecting Figma directly to our React codebase via CI/CD.",
      tradeoffs: "We halted all new feature UI development for a sprint to refactor the core. It was politically expensive but necessary to stop the bleeding of technical and design debt.",
      businessImpact: [
        { metric: "60%", label: "Reduction in handoff time" },
        { metric: "100%", label: "Token adoption across new features" },
        { metric: "0", label: "Visual QA tickets for standard components" }
      ],
      learnings: [
        "A design system is 80% communication and 20% components.",
        "If engineers don't love using the system, it will fail.",
        "Start small, prove value, then scale."
      ]
    }
  }
];
