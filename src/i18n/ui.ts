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

  'ui.close': 'Fermer',
  'ui.previous': 'Précédent',
  'ui.next': 'Suivant',
  'ui.loading': 'Chargement…',
  'ui.carousel': 'Carrousel',
  'ui.dismiss': 'Masquer la notification',
  'ui.notifications': 'Notifications',

  'quantity.label': 'Quantité',
  'quantity.decrease': 'Diminuer la quantité',
  'quantity.increase': 'Augmenter la quantité',

  'price.regular': 'Prix normal',
  'price.sale': 'Prix soldé',
  'price.from': 'À partir de',

  'badge.sale': '-{percent} %',
  'badge.soldOut': 'Épuisé',
  'badge.new': 'Nouveau',

  'breadcrumb.label': "Fil d'Ariane",
  'breadcrumb.home': 'Accueil',

  'form.required': 'obligatoire',
  'form.optional': 'facultatif',
  'option.unavailable': 'indisponible',
} as const;

export type UiKey = keyof typeof fr;

const en: Record<UiKey, string> = {
  'a11y.skipToContent': 'Skip to content',
  'notFound.title': 'Page not found',
  'notFound.text': "The page you are looking for doesn't exist or has been moved.",
  'notFound.cta': 'Back to home',

  'ui.close': 'Close',
  'ui.previous': 'Previous',
  'ui.next': 'Next',
  'ui.loading': 'Loading…',
  'ui.carousel': 'Carousel',
  'ui.dismiss': 'Dismiss notification',
  'ui.notifications': 'Notifications',

  'quantity.label': 'Quantity',
  'quantity.decrease': 'Decrease quantity',
  'quantity.increase': 'Increase quantity',

  'price.regular': 'Regular price',
  'price.sale': 'Sale price',
  'price.from': 'From',

  'badge.sale': 'Save {percent}%',
  'badge.soldOut': 'Sold out',
  'badge.new': 'New',

  'breadcrumb.label': 'Breadcrumb',
  'breadcrumb.home': 'Home',

  'form.required': 'required',
  'form.optional': 'optional',
  'option.unavailable': 'unavailable',
};

export const ui: Record<Locale, Record<UiKey, string>> = { fr, en };
