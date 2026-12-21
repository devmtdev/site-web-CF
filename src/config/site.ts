/**
 * Configuration de la marque et de la boutique.
 * Valeurs provisoires : à remplacer par les informations du client.
 */
export const siteConfig = {
  name: 'CF Boutique',
  tagline: {
    fr: 'Classy & Fabulous',
    en: 'Classy & Fabulous',
  },
  description: {
    fr: 'CF Boutique : manteaux, robes, ensembles et pièces classy, livrés en Algérie.',
    en: 'CF Boutique: coats, dresses, sets and classy pieces, delivered in Algeria.',
  },
  currency: {
    code: 'DZD',
    symbol: 'DA',
  },
  /** Seuil de livraison offerte, en dinars. */
  freeShippingThreshold: 15000,
  /** Livraison à domicile en dessous du seuil, en dinars. */
  shippingHome: 800,
  /** Livraison au bureau en dessous du seuil, en dinars. */
  shippingDesk: 500,
  /** Boîte cadeau optionnelle, en dinars. */
  giftBoxPrice: 500,
  contact: {
    email: 'contact@cf-boutique.example',
    phone: '+213 000 00 00 00',
  },
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    pinterest: 'https://www.pinterest.com/',
    youtube: 'https://www.youtube.com/',
    tiktok: 'https://www.tiktok.com/',
  },
} as const;

export type SiteConfig = typeof siteConfig;
