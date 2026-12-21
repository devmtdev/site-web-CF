import { defaultLocale, isLocale, locales, type Locale } from './config';
import { ui, type UiKey } from './ui';

export function resolveLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

/** `fr-DZ` → `fr`, `en-US` → `en`. Sert aux scripts qui lisent `<html lang>`. */
export function localeFromLanguage(language: string | undefined): Locale {
  return language?.toLowerCase().startsWith('en') ? 'en' : defaultLocale;
}

/** Traduit une clé ; `{name}` dans le libellé est remplacé par `params.name`. */
export function t(locale: Locale, key: UiKey, params?: Record<string, string | number>): string {
  const template = ui[locale][key];
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match,
  );
}

export function useTranslations(locale: Locale) {
  return (key: UiKey, params?: Record<string, string | number>) => t(locale, key, params);
}

/** Préfixe un chemin interne avec la langue (la langue par défaut n'a pas de préfixe). */
export function localizePath(path: string, locale: Locale): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === defaultLocale) return normalized;
  return normalized === '/' ? `/${locale}` : `/${locale}${normalized}`;
}

/** Forme canonique d'un chemin : sans slash final, sans `.html` ni `index`. */
export function normalizePath(pathname: string): string {
  const cleaned = pathname
    .replace(/\/index(\.html)?$/, '')
    .replace(/\.html$/, '')
    .replace(/\/+$/, '');
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

/** Retire le préfixe de langue d'un chemin. */
export function stripLocale(pathname: string): string {
  const normalized = normalizePath(pathname);
  const [, first, ...rest] = normalized.split('/');
  if (isLocale(first) && first !== defaultLocale) {
    return `/${rest.join('/')}`;
  }
  return normalized;
}

export function alternatePaths(pathname: string): Record<Locale, string> {
  const base = stripLocale(pathname);
  return Object.fromEntries(locales.map((locale) => [locale, localizePath(base, locale)])) as Record<
    Locale,
    string
  >;
}
