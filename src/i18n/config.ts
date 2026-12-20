export const locales = ['fr', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'fr';

/** Codes utilisés pour `<html lang>`, `hreflang` et `Intl`. */
export const localeTags: Record<Locale, string> = {
  fr: 'fr-DZ',
  en: 'en',
};

export const localeLabels: Record<Locale, string> = {
  fr: 'Français',
  en: 'English',
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}
