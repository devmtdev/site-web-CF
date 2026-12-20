/** Courbes et durées partagées avec `global.css` (tokens `--ease-*`). */
export const easing = {
  standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
  outCubic: 'cubic-bezier(0.33, 1, 0.68, 1)',
  drawer: 'cubic-bezier(0.86, 0, 0.07, 1)',
  curtain: 'cubic-bezier(0.77, 0, 0.175, 1)',
} as const;

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

export function prefersReducedMotion(): boolean {
  return reducedMotionQuery.matches;
}

export function hasFinePointer(): boolean {
  return finePointerQuery.matches;
}

/** Durée effective : 0 si l'utilisateur a demandé à réduire les animations. */
export function duration(ms: number): number {
  return prefersReducedMotion() ? 0 : ms;
}

/** Attend la fin d'une animation sans rejeter si elle est annulée. */
export async function settled(animation: Animation): Promise<void> {
  try {
    await animation.finished;
  } catch {
    // Animation annulée : rien à faire.
  }
}
