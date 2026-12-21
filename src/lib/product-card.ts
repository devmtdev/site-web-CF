import { localizePath, t } from '@/i18n/utils';
import type { Locale } from '@/i18n/config';
import { formatDiscountPercent, formatMoney } from '@/lib/format';
import { escapeHtml } from '@/lib/text';
import { getCatalog } from '@/services/catalog';
import type { Product } from '@/types/catalog';

function priceHtml(price: number, compareAtPrice: number | null, locale: Locale): string {
  if (compareAtPrice != null && compareAtPrice > price) {
    return `<span class="price text-xs"><span class="sr-only">${escapeHtml(t(locale, 'price.sale'))}</span><span class="text-sale">${escapeHtml(formatMoney(price, locale))}</span><span class="sr-only">${escapeHtml(t(locale, 'price.regular'))}</span><s class="price__compare">${escapeHtml(formatMoney(compareAtPrice, locale))}</s></span>`;
  }
  return `<span class="price text-xs">${escapeHtml(formatMoney(price, locale))}</span>`;
}

export interface CardOptions {
  /** `grid` : carte de collection, avec défilement des photos. */
  layout?: 'default' | 'grid';
}

function badgeHtml(product: Product, price: number, compareAtPrice: number | null, locale: Locale, vertical: boolean): string {
  const soldOut = product.variants.length > 0 && product.variants.every((variant) => !variant.available);
  const onSale = compareAtPrice != null && compareAtPrice > price;
  const orientation = vertical ? ' badge--vertical' : '';
  if (soldOut) return `<span class="badge badge--sold-out${orientation}">${escapeHtml(t(locale, 'product.soldOut'))}</span>`;
  if (onSale) {
    return `<span class="badge badge--sale${orientation}">${escapeHtml(t(locale, 'badge.sale', { percent: formatDiscountPercent(price, compareAtPrice) }))}</span>`;
  }
  if (product.collections.includes('nouveautes')) return `<span class="badge${orientation}">${escapeHtml(t(locale, 'badge.new'))}</span>`;
  return '';
}

/** Carte produit partagée par le rendu serveur et la recherche instantanée. */
export function productCardHtml(product: Product, locale: Locale, options: CardOptions = {}): string {
  const { price, compareAtPrice } = getCatalog().displayPrice(product);
  const href = escapeHtml(localizePath(`/products/${product.handle}`, locale));
  const alt = escapeHtml(product.title[locale]);
  const body = `<span class="card-title">${alt}</span>${priceHtml(price, compareAtPrice, locale)}`;

  if (options.layout !== 'grid') {
    const main = product.images[0];
    const hover = product.images[1];
    const media = main
      ? `<img class="product-card__img" src="${escapeHtml(main)}" alt="${alt}" />${hover ? `<img class="product-card__img product-card__img--hover" src="${escapeHtml(hover)}" alt="" />` : ''}`
      : '';
    return `<a class="product-card" href="${href}"><span class="product-card__media">${media}${badgeHtml(product, price, compareAtPrice, locale, false)}</span><span class="product-card__body">${body}</span></a>`;
  }

  const frames = product.images
    .map((src, index) => `<img src="${escapeHtml(src)}" alt="${index === 0 ? alt : ''}" />`)
    .join('');
  const dots =
    product.images.length > 1
      ? `<span class="card-dots">${product.images
          .map(
            (_, index) =>
              `<button type="button" class="${index === 0 ? 'is-active' : ''}" aria-label="${escapeHtml(t(locale, 'collection.photo', { n: index + 1 }))}"></button>`,
          )
          .join('')}</span>`
      : '';
  return `<article class="product-card product-card--grid"><div class="product-card__media"><a class="card-track" href="${href}">${frames}</a>${dots}${badgeHtml(product, price, compareAtPrice, locale, true)}<button type="button" class="card-quick" data-quick="${escapeHtml(product.handle)}" data-dialog-open="quick-buy"><span class="card-quick__label">${escapeHtml(t(locale, 'product.add'))}</span></button></div><a class="product-card__body" href="${href}">${body}</a></article>`;
}
