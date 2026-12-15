/** Single source of truth for Sachin's About page content. */

/** Years of experience shown in eyebrow badges and bios across all screens. */
export const YEARS_OF_EXPERIENCE = '9+';

/**
 * Role title used in eyebrow badges and bios across all screens.
 * Update once here to keep all pages in sync.
 */
export const SACHIN_ROLE = `Lead Product Designer · ${YEARS_OF_EXPERIENCE} Years in Design`;

/** Eyebrow badge text used on the Home hero card. Derived from SACHIN_ROLE so both screens share one source of truth. */
export const HOME_EYEBROW_BADGE = SACHIN_ROLE.toUpperCase();

/**
 * Short hero bio shown on the Home screen.
 * References YEARS_OF_EXPERIENCE so both screens always agree.
 */
export const HOME_HERO_BIO =
  `I’m a product designer with ${YEARS_OF_EXPERIENCE} years of experience across graphic, UI, and product design. ` +
  `These days, I work closely with AI as I design, prototype, and build. ` +
  `I like working this way. It lets me move from thinking to something real, fast.`;

/** First bio paragraph shown on the About screen. */
export const ABOUT_BIO_1 =
  `I'm Sachin, a product designer with ${YEARS_OF_EXPERIENCE} years across graphic, UI, and product design. I turn complex, real-world problems into ` +
  `products people find obvious to use. I've worked across enterprise platforms, mobile apps, ` +
  `communities, and integrations, and most recently on AI products — where the hard part isn't ` +
  `the interface, it's making something intelligent feel clear and trustworthy.`;

/** Second bio paragraph shown on the About screen. */
export const ABOUT_BIO_2 =
  `Most recently, I designed AYA — a 0\u21921 AI-first banking concept for the UAE.`;

/** Third bio paragraph shown on the About screen. */
export const ABOUT_BIO_3 =
  `I start with context, not aesthetics: how people actually work, where they get stuck, what ` +
  `they\u2019re really trying to do. I believe intuitive design is earned through research, not ` +
  `assumed through polish \u2014 and the best compliment my work gets is that it feels obvious.`;

/** Feather icon names used by capability tiles. Extend this union when adding new tiles. */
export type ExperienceTileIcon = 'layers' | 'cpu' | 'briefcase' | 'smartphone';

export interface ExperienceTile {
  icon: ExperienceTileIcon;
  title: string;
  desc: string;
}

export const experienceTiles: ExperienceTile[] = [
  {
    icon: 'layers',
    title: 'End-to-End Design',
    desc: 'From early-stage research and strategy through to production-ready UI.',
  },
  {
    icon: 'cpu',
    title: 'AI-Augmented Work',
    desc: 'I design, prototype, and build with AI tools — moving from idea to real, fast.',
  },
  {
    icon: 'briefcase',
    title: 'Enterprise & Scale',
    desc: 'Deep experience shipping complex B2B products used by thousands of teams.',
  },
  {
    icon: 'smartphone',
    title: 'Mobile-First Thinking',
    desc: 'Built native and hybrid apps across consumer and business contexts.',
  },
];

export const disciplines = [
  'User Research',
  'Cross-functional Collaboration',
  'Human-centered Design',
  'Interaction Design',
  'Responsive Design',
  'Design Systems',
  'Prototyping',
  'No-code / Low-code',
  'Mobile App Design',
  'Enterprise UX',
];

export interface Principle {
  title: string;
  desc: string;
}

export const principles: Principle[] = [
  {
    title: 'Human-centered above all',
    desc: 'Every decision starts with the user. Not the stakeholder, not the metric — the person trying to get something done.',
  },
  {
    title: 'Reduce cognitive load',
    desc: "Every element on screen demands a fraction of the user's attention. Make sure it's earning its place.",
  },
  {
    title: 'Intuition is earned, not assumed',
    desc: "Something only feels obvious after you've done the research. Intuitive design is the result of understanding, not guessing.",
  },
];

export interface ExperienceEntry {
  role: string;
  company: string;
  year: string;
  desc: string;
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Product Designer',
    company: 'Techie Bag · Freelance',
    year: 'Sep 2026 — Present',
    desc: 'Independent product design work.',
  },
  {
    role: 'Lead Product Designer',
    company: 'SuperOps',
    year: 'Jun 2025 — Mar 2026',
    desc: 'Led design for Runbooks, bringing guided ticket resolution into the technician workflow.',
  },
  {
    role: 'Product Designer',
    company: 'AI Banking (Aya Project)',
    year: '2024',
    desc: 'Created an independent AI-first banking concept for the UAE, with an interactive prototype using simulated financial data.',
  },
  {
    role: 'Senior Product Designer',
    company: 'Kissflow',
    year: 'Aug 2019 — Apr 2025',
    desc: 'Led product design across the App Builder revamp and HRM suite. In the first 2–3 months after launch, 9,000–10,000 enterprise users signed up, logged in and began building apps.',
  },
  {
    role: 'Product Designer',
    company: 'Integrations & Communities',
    year: '2019 — 2022',
    desc: 'Designed intuitive integration flows and community-facing products, focused on reducing friction for non-technical users.',
  },
  {
    role: 'UX Designer',
    company: 'Mobile & No-Code Products',
    year: '2016 — 2019',
    desc: 'Built early career experience on mobile-first, no-code/low-code platforms — developing a deep appreciation for user-centric constraint.',
  },
];
