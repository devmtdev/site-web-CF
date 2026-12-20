import { prefersReducedMotion } from '@/scripts/utils/motion';

const DRAG_THRESHOLD = 6;

/**
 * Carrousel horizontal à base de scroll-snap natif (swipe tactile natif),
 * avec flèches, glisser à la souris, barre de progression et clavier (zone défilante focusable).
 */
export class CfCarousel extends HTMLElement {
  #track: HTMLElement | null = null;
  #prev: HTMLButtonElement | null = null;
  #next: HTMLButtonElement | null = null;
  #frame = 0;
  #resizeObserver: ResizeObserver | null = null;
  #drag: { pointerId: number; startX: number; startScroll: number; moved: boolean } | null = null;
  #suppressClick = false;

  connectedCallback(): void {
    this.#track = this.querySelector(':scope [data-carousel-track]');
    this.#prev = this.querySelector(':scope [data-carousel-prev]');
    this.#next = this.querySelector(':scope [data-carousel-next]');
    const track = this.#track;
    if (!track) return;

    this.#prev?.addEventListener('click', this.#onPrev);
    this.#next?.addEventListener('click', this.#onNext);
    track.addEventListener('scroll', this.#scheduleUpdate, { passive: true });
    track.addEventListener('pointerdown', this.#onPointerDown);
    track.addEventListener('click', this.#onClickCapture, true);
    track.addEventListener('dragstart', this.#onDragStart);
    this.#resizeObserver = new ResizeObserver(this.#scheduleUpdate);
    this.#resizeObserver.observe(track);
    this.#update();
  }

  disconnectedCallback(): void {
    const track = this.#track;
    this.#prev?.removeEventListener('click', this.#onPrev);
    this.#next?.removeEventListener('click', this.#onNext);
    track?.removeEventListener('scroll', this.#scheduleUpdate);
    track?.removeEventListener('pointerdown', this.#onPointerDown);
    track?.removeEventListener('click', this.#onClickCapture, true);
    track?.removeEventListener('dragstart', this.#onDragStart);
    this.#resizeObserver?.disconnect();
    cancelAnimationFrame(this.#frame);
  }

  /** Fait défiler d'une « page » (largeur visible) dans la direction donnée. */
  page(direction: 1 | -1): void {
    const track = this.#track;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth, behavior: this.#behavior() });
  }

  #items(): HTMLElement[] {
    const list = this.#track?.querySelector(':scope > [data-carousel-list]');
    return list
      ? [...list.children].filter((child): child is HTMLElement => child instanceof HTMLElement)
      : [];
  }

  scrollToIndex(index: number): void {
    const track = this.#track;
    const item = this.#items()[index];
    if (!track || !(item instanceof HTMLElement)) return;
    track.scrollTo({ left: item.offsetLeft, behavior: this.#behavior() });
  }

  #behavior(): ScrollBehavior {
    return prefersReducedMotion() ? 'auto' : 'smooth';
  }

  #scheduleUpdate = (): void => {
    cancelAnimationFrame(this.#frame);
    this.#frame = requestAnimationFrame(() => this.#update());
  };

  #update(): void {
    const track = this.#track;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const position = Math.min(Math.max(track.scrollLeft, 0), max);
    this.toggleAttribute('data-scrollable', max > 1);
    if (this.#prev) this.#prev.disabled = position <= 1;
    if (this.#next) this.#next.disabled = position >= max - 1;

    const visible = track.scrollWidth ? track.clientWidth / track.scrollWidth : 1;
    const ratio = max > 0 ? position / max : 0;
    this.style.setProperty('--progress-size', `${visible * 100}%`);
    this.style.setProperty('--progress-offset', `${(ratio * (1 - visible) * 100) / visible}%`);
  }

  #onPrev = (): void => this.page(-1);
  #onNext = (): void => this.page(1);

  #onPointerDown = (event: PointerEvent): void => {
    const track = this.#track;
    if (!track || event.pointerType !== 'mouse' || event.button !== 0) return;
    if (track.scrollWidth <= track.clientWidth) return;
    this.#drag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: track.scrollLeft,
      moved: false,
    };
    window.addEventListener('pointermove', this.#onPointerMove);
    window.addEventListener('pointerup', this.#onPointerUp);
    window.addEventListener('pointercancel', this.#onPointerUp);
  };

  #onPointerMove = (event: PointerEvent): void => {
    const drag = this.#drag;
    const track = this.#track;
    if (!drag || !track || event.pointerId !== drag.pointerId) return;
    const delta = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(delta) < DRAG_THRESHOLD) return;
    if (!drag.moved) {
      drag.moved = true;
      this.classList.add('is-dragging');
    }
    track.scrollLeft = drag.startScroll - delta;
  };

  #onPointerUp = (event: PointerEvent): void => {
    const drag = this.#drag;
    const track = this.#track;
    if (!drag || event.pointerId !== drag.pointerId) return;
    window.removeEventListener('pointermove', this.#onPointerMove);
    window.removeEventListener('pointerup', this.#onPointerUp);
    window.removeEventListener('pointercancel', this.#onPointerUp);
    this.#drag = null;
    if (!drag.moved || !track) return;

    this.#suppressClick = true;
    const direction = Math.sign(drag.startScroll - track.scrollLeft) || 0;
    const target = this.#snapTarget(direction);
    this.classList.remove('is-dragging');
    track.scrollTo({ left: target, behavior: this.#behavior() });
    window.setTimeout(() => (this.#suppressClick = false), 0);
  };

  /** Position d'accroche la plus proche dans le sens du glissé. */
  #snapTarget(direction: number): number {
    const track = this.#track;
    if (!track) return 0;
    const positions = this.#items().map((item) => item.offsetLeft);
    const current = track.scrollLeft;
    const max = track.scrollWidth - track.clientWidth;
    const candidates =
      direction < 0
        ? positions.filter((p) => p >= current - 1)
        : direction > 0
          ? positions.filter((p) => p <= current + 1)
          : positions;
    const pool = candidates.length ? candidates : positions;
    const nearest = pool.reduce(
      (best, p) => (Math.abs(p - current) < Math.abs(best - current) ? p : best),
      pool[0] ?? 0,
    );
    return Math.min(nearest, max);
  }

  #onClickCapture = (event: MouseEvent): void => {
    if (!this.#suppressClick) return;
    event.preventDefault();
    event.stopPropagation();
    this.#suppressClick = false;
  };

  #onDragStart = (event: DragEvent): void => {
    event.preventDefault();
  };
}

if (!customElements.get('cf-carousel')) {
  customElements.define('cf-carousel', CfCarousel);
}

declare global {
  interface HTMLElementTagNameMap {
    'cf-carousel': CfCarousel;
  }
}
