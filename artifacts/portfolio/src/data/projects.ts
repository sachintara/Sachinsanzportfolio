// Shift is a web case study. Other projects still use shared portfolio data.
import { projects as existingProjects, type Project } from "@workspace/portfolio-data";
export type { Project } from "@workspace/portfolio-data";

const shift: Project = {
  id: "shift",
  slug: "shift",
  title: "Shift",
  role: "Product Designer · Solo project",
  year: "2026",
  impact: "Independent product design · Figma prototype",
  description: "A survey analysis tool that helps teams trace an AI-assisted finding back to the answers behind it.",
  heroImage: "/images/shift/shift-cover.svg",
  timeline: "2026",
  teamSize: "Solo",
  category: "Research Tools",
  gradient: "#342449",
  accent: "#bda6e1",
  narrative: { background: "", problem: "", research: "", insights: [], principles: [], iterations: "", tradeoffs: "", businessImpact: [], learnings: [] },
};

export const projects = [...existingProjects, shift];
