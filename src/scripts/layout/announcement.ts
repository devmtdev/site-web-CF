import { duration, settled } from '@/scripts/utils/motion';

const root = document.querySelector<HTMLElement>('[data-announcement]');
const slides = root ? [...root.querySelectorAll<HTMLElement>('[data-slide]')] : [];

if (root && slides.length > 1) {
  let index = 0;
  let timer = 0;
  let paused = false;
  let busy = false;

  async function go(next: number): Promise<void> {
    if (busy || next === index) return;
    busy = true;
    const current = slides[index];
    const incoming = slides[next];
    if (!current || !incoming) {
      busy = false;
      return;
    }
    incoming.hidden = false;
    await Promise.all([
      settled(
        current.animate(
          [
            { opacity: 1, transform: 'none' },
            { opacity: 0, transform: 'translateY(-10px)' },
          ],
          { duration: duration(250), easing: 'cubic-bezier(.55,.055,.675,.19)', fill: 'forwards' },
        ),
      ),
      settled(
        incoming.animate(
          [
            { opacity: 0, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: duration(400), easing: 'cubic-bezier(.215,.61,.355,1)', fill: 'forwards' },
        ),
      ),
    ]);
    current.hidden = true;
    current.style.transform = '';
    index = next;
    busy = false;
  }

  function step(direction: 1 | -1): void {
    const next = (index + direction + slides.length) % slides.length;
    void go(next);
    start();
  }

  function start(): void {
    window.clearInterval(timer);
    if (paused) return;
    timer = window.setInterval(() => step(1), 5000);
  }

  root.querySelector('[data-announcement-prev]')?.addEventListener('click', () => step(-1));
  root.querySelector('[data-announcement-next]')?.addEventListener('click', () => step(1));
  root.addEventListener('pointerenter', () => {
    paused = true;
    window.clearInterval(timer);
  });
  root.addEventListener('pointerleave', () => {
    paused = false;
    start();
  });
  root.addEventListener('focusin', () => {
    paused = true;
    window.clearInterval(timer);
  });
  root.addEventListener('focusout', (event) => {
    if (root.contains(event.relatedTarget as Node)) return;
    paused = false;
    start();
  });

  let startX = 0;
  let pointer = 0;
  root.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    startX = event.clientX;
    pointer = event.pointerId;
  });
  root.addEventListener('pointerup', (event) => {
    if (event.pointerId !== pointer) return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 40) step(delta < 0 ? 1 : -1);
  });

  start();
}
