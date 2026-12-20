import { duration, easing } from '@/scripts/utils/motion';

/**
 * Onglets accessibles (motif ARIA « tabs », activation automatique) :
 * flèches gauche/droite, Début/Fin, soulignement animé. Émet `tabs:change`.
 */
export class CfTabs extends HTMLElement {
  #list: HTMLElement | null = null;
  #tabs: HTMLElement[] = [];
  #resizeObserver: ResizeObserver | null = null;

  connectedCallback(): void {
    this.#list = this.#own('[role="tablist"]')[0] ?? null;
    this.#tabs = this.#own('[role="tab"]');
    this.#list?.addEventListener('click', this.#onClick);
    this.#list?.addEventListener('keydown', this.#onKeydown);

    if (this.#list) {
      this.#resizeObserver = new ResizeObserver(() => this.#updateIndicator());
      this.#resizeObserver.observe(this.#list);
    }
    void document.fonts.ready.then(() => this.#updateIndicator());
    this.#updateIndicator();
  }

  disconnectedCallback(): void {
    this.#list?.removeEventListener('click', this.#onClick);
    this.#list?.removeEventListener('keydown', this.#onKeydown);
    this.#resizeObserver?.disconnect();
  }

  get selectedTab(): HTMLElement | undefined {
    return this.#tabs.find((tab) => tab.getAttribute('aria-selected') === 'true');
  }

  select(tab: HTMLElement, { focus = false } = {}): void {
    if (tab === this.selectedTab) {
      if (focus) tab.focus();
      return;
    }

    for (const item of this.#tabs) {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(item.getAttribute('aria-controls') ?? '');
      if (!panel) continue;
      panel.hidden = !selected;
      if (selected) {
        panel.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: duration(300),
          easing: easing.standard,
        });
      }
    }

    if (focus) tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    this.#updateIndicator();
    this.dispatchEvent(new CustomEvent('tabs:change', { bubbles: true, detail: { id: tab.dataset.tabId } }));
  }

  #own(selector: string): HTMLElement[] {
    return [...this.querySelectorAll<HTMLElement>(selector)].filter((el) => el.closest('cf-tabs') === this);
  }

  #updateIndicator(): void {
    const tab = this.selectedTab;
    if (!this.#list || !tab) return;
    this.#list.style.setProperty('--indicator-left', `${tab.offsetLeft}px`);
    this.#list.style.setProperty('--indicator-width', `${tab.offsetWidth}px`);
  }

  #onClick = (event: MouseEvent): void => {
    const tab = event.target instanceof Element ? event.target.closest<HTMLElement>('[role="tab"]') : null;
    if (tab && this.#tabs.includes(tab)) this.select(tab);
  };

  #onKeydown = (event: KeyboardEvent): void => {
    const current = this.#tabs.indexOf(event.target as HTMLElement);
    if (current === -1) return;
    const last = this.#tabs.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    };
    const index = targets[event.key];
    const tab = index === undefined ? undefined : this.#tabs[index];
    if (!tab) return;
    event.preventDefault();
    this.select(tab, { focus: true });
  };
}

if (!customElements.get('cf-tabs')) {
  customElements.define('cf-tabs', CfTabs);
}

declare global {
  interface HTMLElementTagNameMap {
    'cf-tabs': CfTabs;
  }
}
