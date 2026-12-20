import type { Locale } from './config';

/**
 * Libellés d'interface. Le dictionnaire français fait référence :
 * chaque clé doit exister dans toutes les langues.
 */
const fr = {
  'a11y.skipToContent': 'Aller au contenu',
  'notFound.title': 'Page introuvable',
  'notFound.text': "La page que vous cherchez n'existe pas ou a été déplacée.",
  'notFound.cta': "Retour à l'accueil",
} as const;

export type UiKey = keyof typeof fr;

const en: Record<UiKey, string> = {
  'a11y.skipToContent': 'Skip to content',
  'notFound.title': 'Page not found',
  'notFound.text': "The page you are looking for doesn't exist or has been moved.",
  'notFound.cta': 'Back to home',
};

export const ui: Record<Locale, Record<UiKey, string>> = { fr, en };
