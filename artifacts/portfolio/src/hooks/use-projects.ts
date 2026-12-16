import { useQuery } from "@tanstack/react-query";
import { projects as defaultProjects } from "@/data/projects";

type Project = (typeof defaultProjects)[number];
type Overrides = Record<string, Partial<Project>>;

async function fetchProjectConfig(): Promise<{ order: string[] | null; overrides: Overrides }> {
  try {
    const res = await fetch("/api/projects/config");
    if (!res.ok) return { order: null, overrides: {} };
    return res.json();
  } catch {
    return { order: null, overrides: {} };
  }
}

export function useProjects(): Project[] {
  const { data } = useQuery({
    queryKey: ["projects-config"],
    queryFn: fetchProjectConfig,
    staleTime: 1000 * 60 * 5,
    // Always return default immediately so there's no flash
    placeholderData: { order: null, overrides: {} },
  });

  const order = data?.order ?? null;
  const overrides: Overrides = (data?.overrides as Overrides) ?? {};

  // Sort by saved order (unsaved projects fall to the end)
  const sorted = order
    ? [...defaultProjects].sort((a, b) => {
        const ai = order.indexOf(a.id);
        const bi = order.indexOf(b.id);
        if (ai === -1 && bi === -1) return 0;
        if (ai === -1) return 1;
        if (bi === -1) return -1;
        return ai - bi;
      })
    : defaultProjects;

  // Merge field overrides (title, description, impact, thumbnail, etc.)
  return sorted.map((p) => ({
    ...p,
    ...(overrides[p.id] ?? {}),
  }));
}

// Keep the featured order in sync on the homepage and Work page.
const FEATURED_PROJECT_SLUGS = ["aya", "kissflow-app-builder", "superops-runbooks", "shift"];

export function useFeaturedProjects(): Project[] {
  const projects = useProjects();
  return [
    ...FEATURED_PROJECT_SLUGS.flatMap((slug) => projects.filter((project) => project.slug === slug)),
    ...projects.filter((project) => !FEATURED_PROJECT_SLUGS.includes(project.slug)),
  ];
}
