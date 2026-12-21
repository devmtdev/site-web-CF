import { siteConfig } from '@/config/site';
import type { Locale } from '@/i18n/config';
import { localizePath, t } from '@/i18n/utils';
import { formatMoney } from '@/lib/format';
import { escapeHtml } from '@/lib/text';
import { getCatalog } from '@/services/catalog';
import { getCart } from '@/scripts/cart/store';

export interface CartTotals {
  count: number;
  subtotal: number;
  compareAt: number;
  savings: number;
  gift: number;
  total: number;
  /** 0 à 1, calculé sur le sous-total des articles disponibles. */
  progress: number;
}

export function cartTotals(): CartTotals {
  const catalog = getCatalog();
  let count = 0;
  let subtotal = 0;
  let compareAt = 0;
  for (const line of getCart().lines) {
    const found = catalog.findVariant(line.variantId);
    if (!found || !found.variant.available) continue;
    count += line.quantity;
    subtotal += found.variant.price * line.quantity;
    compareAt += (found.variant.compareAtPrice ?? found.variant.price) * line.quantity;
  }
  const cart = getCart();
  const gift = cart.giftBox && count > 0 ? siteConfig.giftBoxPrice : 0;
  return {
    count,
    subtotal,
    compareAt,
    savings: Math.max(0, compareAt - subtotal),
    gift,
    total: subtotal + gift,
    progress: Math.min(1, subtotal / siteConfig.freeShippingThreshold),
  };
}

function money(amount: number, locale: Locale): string {
  return escapeHtml(formatMoney(amount, locale));
}

export function cartLinesHtml(locale: Locale): string {
  const catalog = getCatalog();
  const lines = getCart().lines;
  if (lines.length === 0) {
    return `<div class="cart-empty"><p class="heading-5">${escapeHtml(t(locale, 'cart.empty'))}</p><a class="btn btn--pill" href="${escapeHtml(localizePath('/collections/nouveautes', locale))}">${escapeHtml(t(locale, 'cart.continue'))}</a></div>`;
  }
  return lines
    .map((line) => {
      const found = catalog.findVariant(line.variantId);
      if (!found) return '';
      const { product, variant } = found;
      const href = escapeHtml(localizePath(`/products/${product.handle}`, locale));
      const unavailable = !variant.available || variant.inventory <= 0;
      const maxed = !unavailable && line.quantity >= variant.inventory;
      const photo = product.images[0]
        ? `<img src="${escapeHtml(product.images[0])}" alt="" />`
        : '';
      return `<article class="cart-line"><a class="cart-line__media" href="${href}">${photo}</a><div class="cart-line__info"><a class="cart-line__title" href="${href}">${escapeHtml(product.title[locale])}</a><p class="mt-1 opacity-70">${escapeHtml(t(locale, 'cart.size', { size: variant.size }))}</p>${unavailable ? `<p class="mt-2 text-sale">${escapeHtml(t(locale, 'product.soldOut'))}</p>` : ''}<div class="mt-3 flex flex-wrap items-center gap-4"><div class="quantity quantity--sm"><button type="button" class="quantity__btn" data-qty-dec="${escapeHtml(variant.id)}" aria-label="${escapeHtml(t(locale, 'quantity.decrease'))}" ${unavailable || line.quantity <= 1 ? 'disabled' : ''}>−</button><input class="quantity__input" type="number" data-qty-input="${escapeHtml(variant.id)}" value="${line.quantity}" min="1" ${variant.inventory > 0 ? `max="${variant.inventory}"` : ''} inputmode="numeric" aria-label="${escapeHtml(t(locale, 'quantity.label'))}" ${unavailable ? 'disabled' : ''} /><button type="button" class="quantity__btn" data-qty-inc="${escapeHtml(variant.id)}" aria-label="${escapeHtml(t(locale, 'quantity.increase'))}" ${unavailable || maxed ? `disabled title="${escapeHtml(t(locale, 'cart.max'))}"` : ''}>+</button></div><button type="button" class="link-animated text-xs uppercase" data-remove="${escapeHtml(variant.id)}">${escapeHtml(t(locale, 'cart.remove'))}</button></div><p class="mt-3">${variant.compareAtPrice && variant.compareAtPrice > variant.price ? `<span class="text-sale">${money(variant.price, locale)}</span> <s class="price__compare">${money(variant.compareAtPrice, locale)}</s>` : money(variant.price, locale)}</p></div></article>`;
    })
    .join('');
}

export function cartOptionsHtml(locale: Locale): string {
  const cart = getCart();
  if (cart.lines.length === 0) return '';
  const gift = formatMoney(siteConfig.giftBoxPrice, locale);
  return `<div class="grid gap-3 border-t border-line py-4"><label class="checkbox"><input type="checkbox" class="checkbox__input" data-gift-box ${cart.giftBox ? 'checked' : ''} /><span>${escapeHtml(t(locale, 'cart.giftBox', { amount: gift }))}</span></label><label class="checkbox"><input type="checkbox" class="checkbox__input" data-gift-note-toggle ${cart.giftNoteEnabled ? 'checked' : ''} /><span>${escapeHtml(t(locale, 'cart.giftNote'))}</span></label>${cart.giftNoteEnabled ? `<textarea class="input" rows="3" maxlength="400" data-gift-note placeholder="${escapeHtml(t(locale, 'cart.giftPlaceholder'))}">${escapeHtml(cart.giftNote)}</textarea>` : ''}</div>`;
}

export function cartExtraHtml(locale: Locale): string {
  const cart = getCart();
  if (cart.lines.length === 0) return '';
  const products = getCatalog().recommendations(cart.lines.map((line) => line.variantId));
  if (products.length === 0) return '';
  const cards = products
    .map((product) => {
      const variant = product.variants.find((item) => item.available);
      if (!variant) return '';
      const { price, compareAtPrice } = getCatalog().displayPrice(product);
      const href = escapeHtml(localizePath(`/products/${product.handle}`, locale));
      const photo = product.images[0]
        ? `<img src="${escapeHtml(product.images[0])}" alt="" />`
        : '';
      return `<div class="cart-rec"><a href="${href}"><span class="cart-rec__media">${photo}</span><span class="card-title mt-2 block">${escapeHtml(product.title[locale])}</span><span class="mt-1 block text-xs">${escapeHtml(formatMoney(price, locale))}${compareAtPrice && compareAtPrice > price ? ` <s class="price__compare">${escapeHtml(formatMoney(compareAtPrice, locale))}</s>` : ''}</span></a><button type="button" class="link-animated mt-2 text-xs uppercase" data-add-variant="${escapeHtml(variant.id)}">${escapeHtml(t(locale, 'cart.add'))}</button></div>`;
    })
    .join('');
  return `<section class="border-t border-line py-4"><div class="mb-3 flex items-center justify-between gap-3"><h3 class="subheading">${escapeHtml(t(locale, 'cart.complete'))}</h3><div class="flex"><button type="button" class="icon-btn icon-btn--sm" data-rec-prev aria-label="${escapeHtml(t(locale, 'ui.previous'))}">‹</button><button type="button" class="icon-btn icon-btn--sm" data-rec-next aria-label="${escapeHtml(t(locale, 'ui.next'))}">›</button></div></div><div class="cart-rec__track" data-rec-track>${cards}</div></section>`;
}

export function cartSummaryHtml(locale: Locale): string {
  const totals = cartTotals();
  if (totals.count === 0 && getCart().lines.length === 0) return '';
  const threshold = formatMoney(siteConfig.freeShippingThreshold, locale);
  const remaining = Math.max(0, siteConfig.freeShippingThreshold - totals.subtotal);
  const shipping =
    totals.progress >= 1
      ? escapeHtml(t(locale, 'cart.reached'))
      : `${escapeHtml(t(locale, 'cart.freeShipping', { amount: threshold }))} ${escapeHtml(t(locale, 'cart.remaining', { amount: formatMoney(remaining, locale) }))}`;
  return `<div class="grid gap-3"><p class="text-xs">${shipping}</p><div class="h-px bg-line" aria-hidden="true"><div class="h-px bg-ink transition-[width] duration-300" style="width:${Math.round(totals.progress * 100)}%"></div></div><div class="mt-2 flex items-baseline justify-between gap-3"><span class="subheading">${escapeHtml(t(locale, 'cart.total'))}</span><span>${totals.savings > 0 ? `<s class="price__compare me-2">${money(totals.compareAt + totals.gift, locale)}</s>` : ''}<strong>${money(totals.total, locale)}</strong></span></div>${totals.savings > 0 ? `<p class="text-sale">${escapeHtml(t(locale, 'cart.saving', { amount: formatMoney(totals.savings, locale) }))}</p>` : ''}<div class="grid grid-cols-2 gap-2"><a class="btn btn--outline btn--pill btn--sm" href="${escapeHtml(localizePath('/cart', locale))}">${escapeHtml(t(locale, 'cart.view'))}</a><a class="btn btn--pill btn--sm" href="${escapeHtml(localizePath('/checkout', locale))}">${escapeHtml(t(locale, 'cart.checkout'))}</a></div><p class="text-center text-xs opacity-60">${escapeHtml(t(locale, 'cart.note'))}</p></div>`;
}

export function cartHeading(locale: Locale): string {
  return t(locale, 'cart.heading', { count: cartTotals().count });
}
