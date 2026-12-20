import { easing, hasFinePointer, prefersReducedMotion, settled } from '@/scripts/utils/motion';

/** Vitesse du texte défilant au survol des boutons, en pixels par seconde. */
const SPEED = 55;

interface Marquee {
  animation: Animation;
  distance: number;
}

const running = new WeakMap<HTMLElement, Marquee>();

function start(button: HTMLElement): void {
  if (!hasFinePointer() || prefersReducedMotion() || button.getAttribute('aria-busy') === 'true') return;
  const track = button.querySelector<HTMLElement>('.btn__marquee');
  const clone = button.querySelector<HTMLElement>('.btn__marquee-clone');
  if (!track || !clone) return;

  // La copie doit être hors du bouton au moment où la boucle recommence.
  const textWidth = track.offsetWidth;
  const gap = parseFloat(getComputedStyle(button).getPropertyValue('--btn-px')) || 24;
  const distance = Math.max(textWidth + gap, (button.offsetWidth + textWidth) / 2 + 1);
  clone.style.left = `${distance}px`;

  running.get(track)?.animation.cancel();
  button.classList.add('is-marquee');
  const animation = track.animate(
    [{ transform: 'translateX(0)' }, { transform: `translateX(${-distance}px)` }],
    { duration: (distance / SPEED) * 1000, iterations: Infinity, easing: 'linear' },
  );
  running.set(track, { animation, distance });
}

async function stop(button: HTMLElement): Promise<void> {
  const track = button.querySelector<HTMLElement>('.btn__marquee');
  const marquee = track ? running.get(track) : undefined;
  if (!track || !marquee) return;

  const offset = new DOMMatrixReadOnly(getComputedStyle(track).transform).m41;
  marquee.animation.cancel();
  running.delete(track);

  // Termine vers la position visuellement identique la plus proche (texte d'origine ou copie).
  const target = Math.abs(offset) > marquee.distance / 2 ? -marquee.distance : 0;
  await settled(
    track.animate([{ transform: `translateX(${offset}px)` }, { transform: `translateX(${target}px)` }], {
      duration: 200,
      easing: easing.outCubic,
    }),
  );
  if (!running.has(track)) button.classList.remove('is-marquee');
}

function marqueeButton(target: EventTarget | null): HTMLElement | null {
  return target instanceof Element ? target.closest<HTMLElement>('[data-marquee]') : null;
}

document.addEventListener('pointerover', (event) => {
  const button = marqueeButton(event.target);
  if (button && !button.contains(event.relatedTarget as Node | null)) start(button);
});

document.addEventListener('pointerout', (event) => {
  const button = marqueeButton(event.target);
  if (button && !button.contains(event.relatedTarget as Node | null)) void stop(button);
});
