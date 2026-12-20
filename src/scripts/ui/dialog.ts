import { duration, easing, settled } from '@/scripts/utils/motion';
import { lockScroll, unlockScroll } from '@/scripts/utils/scroll-lock';

type DialogState = 'closed' | 'opening' | 'open' | 'closing';

/**
 * Drawer / modale basé sur `<dialog>` (piège du focus, Échap, couche supérieure natifs).
 * Ouverture : tout élément `[data-dialog-open="<id>"]` ; fermeture : `[data-dialog-close]`,
 * clic sur l'overlay ou Échap. Émet `dialog:open` et `dialog:close`.
 */
export class CfDialog extends HTMLElement {
  #dialog: HTMLDialogElement | null = null;
  #overlay: HTMLElement | null = null;
  #panel: HTMLElement | null = null;
  #trigger: HTMLElement | null = null;
  #state: DialogState = 'closed';
  #animations: Animation[] = [];

  connectedCallback(): void {
    this.#dialog = this.querySelector(':scope > dialog');
    this.#overlay = this.#dialog?.querySelector(':scope > .dialog__overlay') ?? null;
    this.#panel = this.#dialog?.querySelector(':scope > .dialog__panel') ?? null;
    this.#dialog?.addEventListener('cancel', this.#onCancel);
    this.addEventListener('click', this.#onClick);
  }

  disconnectedCallback(): void {
    this.#dialog?.removeEventListener('cancel', this.#onCancel);
    this.removeEventListener('click', this.#onClick);
    if (this.#state !== 'closed') unlockScroll();
  }

  get isOpen(): boolean {
    return this.#state === 'open' || this.#state === 'opening';
  }

  async show(trigger?: HTMLElement | null): Promise<void> {
    const dialog = this.#dialog;
    if (!dialog || this.isOpen) return;

    const wasClosing = this.#state === 'closing';
    this.#state = 'opening';
    this.#trigger =
      trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    if (!wasClosing) lockScroll();
    if (!dialog.open) dialog.showModal();
    this.#setExpanded(true);
    this.dispatchEvent(new CustomEvent('dialog:open', { bubbles: true }));

    await this.#animate('in');
    if (this.#state === 'opening') this.#state = 'open';
  }

  async hide(): Promise<void> {
    const dialog = this.#dialog;
    if (!dialog || !this.isOpen) return;

    this.#state = 'closing';
    await this.#animate('out');
    if (this.#state !== 'closing') return;

    dialog.close();
    this.#state = 'closed';
    unlockScroll();
    this.#setExpanded(false);
    if (this.#trigger?.isConnected) this.#trigger.focus({ preventScroll: true });
    this.#trigger = null;
    this.dispatchEvent(new CustomEvent('dialog:close', { bubbles: true }));
  }

  toggle(trigger?: HTMLElement | null): Promise<void> {
    return this.isOpen ? this.hide() : this.show(trigger);
  }

  async #animate(direction: 'in' | 'out'): Promise<void> {
    this.#animations.forEach((animation) => animation.cancel());
    if (!this.#overlay || !this.#panel) return;

    const from = getComputedStyle(this.#panel).getPropertyValue('--panel-from').trim() || 'none';
    const playback: KeyframeAnimationOptions = {
      direction: direction === 'in' ? 'normal' : 'reverse',
      fill: 'both',
    };
    this.#animations = [
      this.#overlay.animate([{ opacity: 0 }, { opacity: 1 }], {
        ...playback,
        duration: duration(250),
        easing: easing.standard,
      }),
      this.#panel.animate(
        [
          { transform: from, opacity: 0 },
          { transform: 'none', opacity: 1 },
        ],
        { ...playback, duration: duration(450), easing: easing.drawer },
      ),
    ];
    await Promise.all(this.#animations.map(settled));
  }

  #setExpanded(expanded: boolean): void {
    if (!this.id) return;
    document
      .querySelectorAll(`[data-dialog-open="${CSS.escape(this.id)}"]`)
      .forEach((opener) => opener.setAttribute('aria-expanded', String(expanded)));
  }

  #onCancel = (event: Event): void => {
    event.preventDefault();
    void this.hide();
  };

  #onClick = (event: MouseEvent): void => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target === this.#overlay || target.closest('[data-dialog-close]')) {
      void this.hide();
    }
  };
}

if (!customElements.get('cf-dialog')) {
  customElements.define('cf-dialog', CfDialog);

  document.addEventListener('click', (event) => {
    const opener =
      event.target instanceof Element ? event.target.closest<HTMLElement>('[data-dialog-open]') : null;
    if (!opener) return;
    const dialog = document.getElementById(opener.dataset.dialogOpen ?? '');
    if (!(dialog instanceof CfDialog)) return;
    event.preventDefault();
    void dialog.toggle(opener);
  });
}

declare global {
  interface HTMLElementTagNameMap {
    'cf-dialog': CfDialog;
  }
}
