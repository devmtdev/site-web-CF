/**
 * Sélecteur de quantité : boutons −/+, saisie bornée par `min`/`max`.
 * Émet un `change` natif sur le champ et `quantity:change` (detail.value) sur l'élément.
 */
export class CfQuantity extends HTMLElement {
  #input: HTMLInputElement | null = null;
  #decrease: HTMLButtonElement | null = null;
  #increase: HTMLButtonElement | null = null;

  connectedCallback(): void {
    this.#input = this.querySelector('input');
    this.#decrease = this.querySelector('[data-quantity-decrease]');
    this.#increase = this.querySelector('[data-quantity-increase]');
    this.#decrease?.addEventListener('click', this.#onDecrease);
    this.#increase?.addEventListener('click', this.#onIncrease);
    this.#input?.addEventListener('change', this.#onInputChange);
    this.#syncButtons();
  }

  disconnectedCallback(): void {
    this.#decrease?.removeEventListener('click', this.#onDecrease);
    this.#increase?.removeEventListener('click', this.#onIncrease);
    this.#input?.removeEventListener('change', this.#onInputChange);
  }

  get min(): number {
    return Number(this.#input?.min || 1);
  }

  get max(): number {
    const max = Number(this.#input?.max);
    return Number.isFinite(max) && max > 0 ? max : Infinity;
  }

  get value(): number {
    return this.#clamp(Number(this.#input?.value));
  }

  set value(next: number) {
    if (!this.#input) return;
    const value = this.#clamp(next);
    if (Number(this.#input.value) === value) return;
    this.#input.value = String(value);
    this.#input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  #clamp(value: number): number {
    if (!Number.isFinite(value)) return this.min;
    return Math.min(Math.max(Math.round(value), this.min), this.max);
  }

  #syncButtons(): void {
    const value = this.value;
    if (this.#decrease) this.#decrease.disabled = value <= this.min;
    if (this.#increase) this.#increase.disabled = value >= this.max;
  }

  #onDecrease = (): void => {
    this.value = this.value - 1;
  };

  #onIncrease = (): void => {
    this.value = this.value + 1;
  };

  #onInputChange = (): void => {
    const input = this.#input;
    if (!input) return;
    const value = this.#clamp(Number(input.value));
    if (input.value !== String(value)) input.value = String(value);
    this.#syncButtons();
    this.dispatchEvent(new CustomEvent('quantity:change', { bubbles: true, detail: { value } }));
  };
}

if (!customElements.get('cf-quantity')) {
  customElements.define('cf-quantity', CfQuantity);
}

declare global {
  interface HTMLElementTagNameMap {
    'cf-quantity': CfQuantity;
  }
}
