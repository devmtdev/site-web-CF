import { localeFromLanguage, t } from '@/i18n/utils';
import {
  cartExtraHtml,
  cartHeading,
  cartLinesHtml,
  cartOptionsHtml,
  cartSummaryHtml,
} from '@/scripts/cart/render';
import {
  add,
  getCart,
  remove,
  setGiftBox,
  setGiftNote,
  setGiftNoteEnabled,
  setQuantity,
  subscribe,
} from '@/scripts/cart/store';
import { CfDialog } from '@/scripts/ui/dialog';
import { showToast } from '@/scripts/ui/toast';
import { prefersReducedMotion } from '@/scripts/utils/motion';

function locale() {
  return localeFromLanguage(document.documentElement.lang);
}

function render(): void {
  const current = locale();
  const typing =
    document.activeElement instanceof HTMLTextAreaElement &&
    document.activeElement.hasAttribute('data-gift-note');
  document.querySelectorAll<HTMLElement>('[data-cart-lines]').forEach((region) => {
    region.innerHTML = cartLinesHtml(current);
  });
  document.querySelectorAll<HTMLElement>('[data-cart-summary]').forEach((region) => {
    const html = cartSummaryHtml(current);
    region.innerHTML = html;
    region.hidden = html === '';
  });
  document.querySelectorAll<HTMLElement>('[data-cart-extra]').forEach((region) => {
    region.innerHTML = cartExtraHtml(current);
  });
  if (!typing) {
    document.querySelectorAll<HTMLElement>('[data-cart-options]').forEach((region) => {
      region.innerHTML = cartOptionsHtml(current);
    });
  }
  const heading = cartHeading(current);
  document.querySelectorAll('[data-cart-heading]').forEach((region) => {
    region.textContent = heading;
  });
}

function lineQuantity(control: Element): number {
  const input = control.closest('.cart-line')?.querySelector<HTMLInputElement>('[data-qty-input]');
  return Number(input?.value ?? 1);
}

document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const decrease = target.closest<HTMLElement>('[data-qty-dec]');
  const decreaseId = decrease?.getAttribute('data-qty-dec');
  if (decrease && decreaseId) {
    setQuantity(decreaseId, lineQuantity(decrease) - 1);
    return;
  }
  const increase = target.closest<HTMLElement>('[data-qty-inc]');
  const increaseId = increase?.getAttribute('data-qty-inc');
  if (increase && increaseId) {
    const before = lineQuantity(increase);
    setQuantity(increaseId, before + 1);
    const after = getCart().lines.find((line) => line.variantId === increaseId)?.quantity;
    if (after === before) showToast(t(locale(), 'cart.max'));
    return;
  }
  const removeId = target.closest<HTMLElement>('[data-remove]')?.getAttribute('data-remove');
  if (removeId) {
    remove(removeId);
    return;
  }
  const addId = target.closest<HTMLElement>('[data-add-variant]')?.getAttribute('data-add-variant');
  if (addId) {
    const result = add(addId, 1);
    if (result.added > 0) document.dispatchEvent(new CustomEvent('cart:open'));
    if (result.status === 'missing') showToast(t(locale(), 'cart.unavailable'), { variant: 'error' });
    else if (result.status === 'stock') showToast(t(locale(), 'cart.max'));
    return;
  }
  const scrollButton = target.closest<HTMLElement>('[data-rec-prev], [data-rec-next]');
  const track = scrollButton?.closest('[data-cart-extra]')?.querySelector<HTMLElement>('[data-rec-track]');
  if (scrollButton && track) {
    const direction = scrollButton.hasAttribute('data-rec-prev') ? -1 : 1;
    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }
});

document.addEventListener('change', (event) => {
  const target = event.target;
  if (target instanceof HTMLInputElement && target.hasAttribute('data-qty-input')) {
    const id = target.getAttribute('data-qty-input');
    if (id) setQuantity(id, Number(target.value));
  }
  if (target instanceof HTMLInputElement && target.hasAttribute('data-gift-box')) setGiftBox(target.checked);
  if (target instanceof HTMLInputElement && target.hasAttribute('data-gift-note-toggle')) {
    setGiftNoteEnabled(target.checked);
  }
});

document.addEventListener('input', (event) => {
  const target = event.target;
  if (target instanceof HTMLTextAreaElement && target.hasAttribute('data-gift-note'))
    setGiftNote(target.value);
});

document.addEventListener('cart:open', () => {
  const host = document.getElementById('cart-drawer');
  if (host instanceof CfDialog) void host.show();
});

subscribe(render);
render();
