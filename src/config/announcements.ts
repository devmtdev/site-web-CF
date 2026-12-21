import { siteConfig } from '@/config/site';
import type { Locale } from '@/i18n/config';
import { formatMoney } from '@/lib/format';

export interface Announcement {
  text: string;
  href?: string;
  link?: string;
}

export function getAnnouncements(locale: Locale): Announcement[] {
  const amount = formatMoney(siteConfig.freeShippingThreshold, locale);
  if (locale === 'en') {
    return [
      { text: `Free shipping from ${amount}.`, href: '/collections/nouveautes', link: 'Shop now' },
      { text: 'Free returns within 30 days.' },
      { text: 'The new season has arrived.', href: '/collections/nouveautes', link: 'See it' },
      { text: 'Pieces made to last, cut in short runs.' },
    ];
  }
  return [
    { text: `Livraison offerte dès ${amount}.`, href: '/collections/nouveautes', link: 'Découvrir' },
    { text: 'Retours offerts sous 30 jours.' },
    { text: 'Les nouveautés de la saison sont arrivées.', href: '/collections/nouveautes', link: 'Voir' },
    { text: 'Des pièces pensées pour durer, en séries courtes.' },
  ];
}
