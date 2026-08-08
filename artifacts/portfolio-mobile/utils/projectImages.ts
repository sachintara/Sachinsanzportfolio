/**
 * Static image map for project hero images.
 * React Native requires static require() calls — dynamic paths aren't resolved at bundle time.
 * Local asset requires resolve to a `number` at runtime (the registered asset id).
 */
const projectImages: Record<string, number> = {
  '/images/aya-hero.jpg': require('../assets/images/aya-hero.jpg') as number,
  '/images/kissflow-hero.jpg': require('../assets/images/kissflow-hero.jpg') as number,
  '/images/onboarding-hero.jpg': require('../assets/images/onboarding-hero.jpg') as number,
  '/images/hrm-hero.jpg': require('../assets/images/hrm-hero.jpg') as number,
  '/images/atlas-hero.jpg': require('../assets/images/atlas-hero.jpg') as number,
  '/images/compass-hero.jpg': require('../assets/images/compass-hero.jpg') as number,
  '/images/meridian-hero.jpg': require('../assets/images/meridian-hero.jpg') as number,
};

/**
 * Returns the local asset source for a given heroImage path.
 * Falls back to null if the image isn't bundled (e.g. a new project not yet added here).
 */
export function getProjectImage(heroImagePath: string): number | null {
  return projectImages[heroImagePath] ?? null;
}
