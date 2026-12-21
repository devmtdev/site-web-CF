import { localeTags, type Locale } from '@/i18n/config';
import { siteConfig } from '@/config/site';

const numberFormatters = new Map<Locale, Intl.NumberFormat>();

function numberFormatter(locale: Locale): Intl.NumberFormat {
  let formatter = numberFormatters.get(locale);
  if (!formatter) {
    formatter = new Intl.NumberFormat(localeTags[locale], { maximumFractionDigits: 0 });
    numberFormatters.set(locale, formatter);
  }
  return formatter;
}

/** Montant en dinars : « 13 300 DA » (fr) / « DA 13,300 » (en). */
export function formatMoney(amount: number, locale: Locale): string {
  const value = numberFormatter(locale).format(amount);
  const { symbol } = siteConfig.currency;
  return locale === 'fr' ? `${value} ${symbol}` : `${symbol} ${value}`;
}

/** « 2 articles » / « 2 items ». */
export function formatCount(count: number, locale: Locale): string {
  const noun = locale === 'fr' ? (count > 1 ? 'articles' : 'article') : count === 1 ? 'item' : 'items';
  return `${count} ${noun}`;
}

export function formatDiscountPercent(price: number, compareAtPrice: number): number {
  if (compareAtPrice <= price || compareAtPrice <= 0) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}
