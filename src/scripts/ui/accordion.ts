import { duration, easing, settled } from '@/scripts/utils/motion';

/**
 * Anime l'ouverture/fermeture d'un `<details>` natif.
 * `data-group` sur l'élément rend le groupe exclusif (un seul panneau ouvert).
 * Sans JavaScript, le `<details>` reste pleinement fonctionnel.
 */
export class CfAccordion extends HTMLElement {
  #details: HTMLDetailsElement | null = null;
  #summary: HTMLElement | null = null;
  #content: HTMLElement | null = null;
  #animation: Animation | null = null;
  #expanded = false;

  connectedCallback(): void {
    this.#details = this.querySelector(':scope > details');
    this.#summary = this.#details?.querySelector(':scope > summary') ?? null;
    this.#content = this.#details?.querySelector(':scope > .accordion__content') ?? null;
    this.#expanded = this.#details?.open ?? false;
    this.#summary?.addEventListener('click', this.#onToggle);
  }

  disconnectedCallback(): void {
    this.#summary?.removeEventListener('click', this.#onToggle);
  }

  get isOpen(): boolean {
    return this.#expanded;
  }

  async open(): Promise<void> {
    const details = this.#details;
    const content = this.#content;
    if (!details || !content || this.#expanded) return;

    this.#expanded = true;
    this.#closeGroupSiblings();
    const start = details.open ? content.offsetHeight : 0;
    this.#animation?.cancel();
    details.open = true;
    const animation = content.animate(
      [
        { height: `${start}px`, opacity: start ? 1 : 0 },
        { height: `${content.scrollHeight}px`, opacity: 1 },
      ],
      { duration: duration(350), easing: easing.outCubic },
    );
    this.#animation = animation;
    await settled(animation);
    if (this.#animation === animation) this.#animation = null;
  }

  async close(): Promise<void> {
    const details = this.#details;
    const content = this.#content;
    if (!details || !content || !this.#expanded) return;

    this.#expanded = false;
    const start = content.offsetHeight;
    this.#animation?.cancel();
    const animation = content.animate(
      [
        { height: `${start}px`, opacity: 1 },
        { height: '0px', opacity: 0 },
      ],
      { duration: duration(300), easing: easing.outCubic },
    );
    this.#animation = animation;
    await settled(animation);
    if (this.#animation !== animation) return;
    this.#animation = null;
    if (!this.#expanded) details.open = false;
  }

  #closeGroupSiblings(): void {
    const group = this.dataset.group;
    if (!group) return;
    document.querySelectorAll(`cf-accordion[data-group="${CSS.escape(group)}"]`).forEach((item) => {
      if (item !== this && item instanceof CfAccordion) void item.close();
    });
  }

  #onToggle = (event: Event): void => {
    event.preventDefault();
    void (this.#expanded ? this.close() : this.open());
  };
}

if (!customElements.get('cf-accordion')) {
  customElements.define('cf-accordion', CfAccordion);
}

declare global {
  interface HTMLElementTagNameMap {
    'cf-accordion': CfAccordion;
  }
}
