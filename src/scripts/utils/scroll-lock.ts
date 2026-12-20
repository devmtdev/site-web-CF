let locks = 0;

/** Bloque le défilement de la page ; les appels s'empilent (drawers imbriqués). */
export function lockScroll(): void {
  if (locks++ > 0) return;
  const root = document.documentElement;
  const scrollbarWidth = window.innerWidth - root.clientWidth;
  root.style.setProperty('--scrollbar-width', `${scrollbarWidth}px`);
  root.classList.add('is-scroll-locked');
}

export function unlockScroll(): void {
  if (locks === 0 || --locks > 0) return;
  const root = document.documentElement;
  root.classList.remove('is-scroll-locked');
  root.style.removeProperty('--scrollbar-width');
}
