import type { Locale } from '@/i18n/config';

export interface NavLink {
  label: Record<Locale, string>;
  href: string;
  children?: NavLink[];
}

export interface NavGroup {
  title?: Record<Locale, string>;
  items: NavLink[];
}

export interface NavEntry {
  id: string;
  label: Record<Locale, string>;
  href: string;
  highlight?: boolean;
  groups?: NavGroup[];
}

/** Navigation principale, pilotée par la configuration. */
export const mainNavigation: NavEntry[] = [
  {
    id: 'soldes',
    label: { fr: 'Promos', en: 'Sale' },
    href: '/collections/soldes',
    highlight: true,
    groups: [
      {
        items: [
          { label: { fr: 'Manteaux', en: 'Coats' }, href: '/collections/soldes?tag=manteau' },
          { label: { fr: 'Jupes', en: 'Skirts' }, href: '/collections/soldes?tag=jupe' },
          { label: { fr: 'Toutes les promos', en: 'Shop all sale' }, href: '/collections/soldes' },
        ],
      },
    ],
  },
  {
    id: 'nouveautes',
    label: { fr: 'Nouveautés', en: 'New in' },
    href: '/collections/nouveautes',
    groups: [
      {
        items: [
          { label: { fr: 'Manteaux', en: 'Coats' }, href: '/collections/nouveautes?tag=manteau' },
          { label: { fr: 'Robes', en: 'Dresses' }, href: '/collections/nouveautes?tag=robe' },
          { label: { fr: 'Ensembles', en: 'Sets' }, href: '/collections/nouveautes?tag=ensemble' },
          { label: { fr: 'Tout voir', en: 'Shop all' }, href: '/collections/nouveautes' },
        ],
      },
    ],
  },
  {
    id: 'manteaux',
    label: { fr: 'Manteaux', en: 'Coats' },
    href: '/collections/manteaux',
    groups: [
      {
        title: { fr: 'Coupes', en: 'Cuts' },
        items: [
          { label: { fr: 'Manteaux longs', en: 'Long coats' }, href: '/collections/manteaux' },
          { label: { fr: 'Trenchs', en: 'Trenches' }, href: '/collections/trenchs' },
          { label: { fr: 'Vestes', en: 'Jackets' }, href: '/collections/vestes' },
        ],
      },
    ],
  },
  {
    id: 'robes',
    label: { fr: 'Robes', en: 'Dresses' },
    href: '/collections/robes',
    groups: [
      {
        items: [{ label: { fr: 'Toutes les robes', en: 'All dresses' }, href: '/collections/robes' }],
      },
    ],
  },
  {
    id: 'mailles',
    label: { fr: 'Mailles', en: 'Knits' },
    href: '/collections/pulls',
    groups: [
      {
        items: [
          { label: { fr: 'Pulls', en: 'Sweaters' }, href: '/collections/pulls' },
          { label: { fr: 'Vestes', en: 'Jackets' }, href: '/collections/vestes' },
          { label: { fr: 'Chemises', en: 'Shirts' }, href: '/collections/chemises' },
        ],
      },
    ],
  },
  {
    id: 'bas',
    label: { fr: 'Pantalons & jupes', en: 'Trousers & skirts' },
    href: '/collections/pantalons',
    groups: [
      {
        items: [
          { label: { fr: 'Pantalons', en: 'Trousers' }, href: '/collections/pantalons' },
          { label: { fr: 'Jupes', en: 'Skirts' }, href: '/collections/jupes' },
        ],
      },
    ],
  },
  {
    id: 'ensembles',
    label: { fr: 'Ensembles', en: 'Sets' },
    href: '/collections/ensembles',
    groups: [
      {
        items: [{ label: { fr: 'Tous les ensembles', en: 'All sets' }, href: '/collections/ensembles' }],
      },
    ],
  },
];

export const utilityNavigation: NavLink[] = [
  { label: { fr: 'Mon compte', en: 'Account' }, href: '/account/login' },
  { label: { fr: 'Guide des tailles', en: 'Size guide' }, href: '/pages/size-guide' },
  { label: { fr: 'Livraison & retours', en: 'Shipping & returns' }, href: '/pages/shipping-delivery' },
  { label: { fr: 'Questions fréquentes', en: 'FAQs' }, href: '/pages/faq' },
  { label: { fr: 'Contact', en: 'Contact' }, href: '/pages/contact-us' },
  { label: { fr: 'Panier', en: 'Cart' }, href: '/cart' },
];
