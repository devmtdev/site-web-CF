/**
 * Configuration de la marque et de la boutique.
 * Valeurs provisoires : à remplacer par les informations du client.
 */
export const siteConfig = {
  name: 'CF Boutique',
  tagline: {
    fr: 'Mode pudique et hijabs',
    en: 'Modest fashion & hijabs',
  },
  description: {
    fr: 'CF Boutique : robes, abayas, hijabs et accessoires de mode pudique, pensés pour durer.',
    en: 'CF Boutique: modest dresses, abayas, hijabs and accessories designed to last.',
  },
  currency: {
    code: 'DZD',
    symbol: 'DA',
  },
  /** Seuil de livraison offerte, en dinars. */
  freeShippingThreshold: 15000,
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
