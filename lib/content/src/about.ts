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

export const ABOUT_BIO_1 =
  'I have over nine years of experience across graphic, UI and product design. I started in graphic design at a 3D visualisation studio, moved into mobile UI, and began working in product design in 2019.';

export const ABOUT_BIO_2 =
  'I’m drawn to software people rely on to get their work done. I spent nearly six years at Kissflow designing low-code tools, then moved to SuperOps, where I worked on software for IT service teams. Today, I design and prototype products for clients at Techie Bag.';

export const ABOUT_BIO_3 =
  'I like getting involved before the requirements are set and staying close through implementation. I’m equally comfortable setting the design direction and doing the work myself.';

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
    title: 'Start with the task',
    desc: 'I look at what people already do, including the workarounds. On Runbooks, that meant bringing the procedure into the ticket so technicians could follow the steps without switching back to a separate document.',
  },
  {
    title: 'Build something we can try',
    desc: 'When we’re choosing between two directions, I’d rather put a real task in a prototype than compare static screens. It gives clients and engineers something specific to react to.',
  },
  {
    title: 'Make room for critique',
    desc: 'At Kissflow I started Thought Jams, a monthly session for sharing work and learning from guest speakers. I also mentored four designers in research, prototyping and critique.',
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
    role: 'Freelance Product Designer',
    company: 'Techie Bag',
    year: 'September 2026 to Present',
    desc: 'I turn client briefs into interfaces and working prototypes so clients can try the flows and give feedback early.',
  },
  {
    role: 'Lead Product Designer',
    company: 'SuperOps',
    year: 'Jun 2025 to Mar 2026',
    desc: 'I led design across ticketing, contracts, reporting and automation. For Runbooks, I designed how managers set up procedures and how technicians followed them inside a ticket.',
  },
  {
    role: 'Senior Product Designer',
    company: 'Kissflow',
    year: 'Aug 2019 to Apr 2025',
    desc: 'I led work on App Builder and helped build a shared design system across products. The builder had to work for teams creating their first app and developers who needed more control.',
  },
  {
    role: 'UI Designer',
    company: 'Tranxit Technology',
    year: 'Oct 2017 to Aug 2019',
    desc: 'I designed mobile flows for a ride-hailing app and worked on making digital wallet transactions easier to follow.',
  },
  {
    role: 'Graphic Designer',
    company: 'Pamz3D',
    year: 'Oct 2015 to Nov 2016',
    desc: 'I worked on colour grading, catalogues and marketing materials for a 3D visualisation studio.',
  },
];
