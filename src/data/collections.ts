import type { Locale } from '@/i18n/config';
import type { Collection } from '@/types/catalog';

export const collections: Collection[] = [
  {
    handle: 'nouveautes',
    title: { fr: 'Nouveautés', en: 'New in' },
    description: {
      fr: 'Les dernières pièces arrivées en boutique.',
      en: 'The latest pieces to arrive in the boutique.',
    },
    color: '#321e1e',
  },
  {
    handle: 'soldes',
    title: { fr: 'Promos', en: 'Sale' },
    description: {
      fr: 'Quelques pièces de la saison, proposées à prix réduit.',
      en: 'A few pieces from the season, offered at a reduced price.',
    },
    color: '#6a121e',
  },
  {
    handle: 'manteaux',
    title: { fr: 'Manteaux', en: 'Coats' },
    description: {
      fr: 'Manteaux longs, lainages et coupes structurées.',
      en: 'Long coats, wool blends and structured cuts.',
    },
    color: '#cfc6b8',
  },
  {
    handle: 'trenchs',
    title: { fr: 'Trenchs', en: 'Trenches' },
    description: {
      fr: 'Trenchs et parkas, de la mi-saison aux jours froids.',
      en: 'Trenches and parkas, from mid-season to cold days.',
    },
    color: '#b7aa9c',
  },
  {
    handle: 'robes',
    title: { fr: 'Robes', en: 'Dresses' },
    description: {
      fr: 'Robes fluides et habillées, à porter seul ou sous un manteau.',
      en: 'Fluid and dressed styles, worn alone or under a coat.',
    },
    color: '#e7d7c3',
  },
  {
    handle: 'pulls',
    title: { fr: 'Pulls', en: 'Knits' },
    description: {
      fr: 'Pulls, cardigans et mailles douces.',
      en: 'Sweaters, cardigans and soft knits.',
    },
    color: '#d9c7ae',
  },
  {
    handle: 'vestes',
    title: { fr: 'Vestes', en: 'Jackets' },
    description: {
      fr: 'Vestes courtes et coupes cosy.',
      en: 'Short jackets and cosy cuts.',
    },
    color: '#a89888',
  },
  {
    handle: 'chemises',
    title: { fr: 'Chemises', en: 'Shirts' },
    description: {
      fr: 'Chemises et liquettes, des basiques bien coupés.',
      en: 'Shirts and long shirts, well-cut basics.',
    },
    color: '#f3eee4',
  },
  {
    handle: 'pantalons',
    title: { fr: 'Pantalons', en: 'Trousers' },
    description: {
      fr: 'Pantalons droits, à pinces et jeans longs.',
      en: 'Straight trousers, pleated pants and long jeans.',
    },
    color: '#1c1c1c',
  },
  {
    handle: 'jupes',
    title: { fr: 'Jupes', en: 'Skirts' },
    description: {
      fr: 'Jupes longues, du jean au scuba.',
      en: 'Long skirts, from denim to scuba.',
    },
    color: '#cbbba4',
  },
  {
    handle: 'ensembles',
    title: { fr: 'Ensembles', en: 'Sets' },
    description: {
      fr: 'Haut et bas assortis, prêts à porter ensemble.',
      en: 'Matching tops and bottoms, ready to wear together.',
    },
    color: '#efe8dc',
  },
];

export const tagLabels: Record<string, Record<Locale, string>> = {
  manteau: { fr: 'Manteau', en: 'Coat' },
  trench: { fr: 'Trench', en: 'Trench' },
  robe: { fr: 'Robe', en: 'Dress' },
  pull: { fr: 'Pull', en: 'Knit' },
  veste: { fr: 'Veste', en: 'Jacket' },
  pantalon: { fr: 'Pantalon', en: 'Trousers' },
  jupe: { fr: 'Jupe', en: 'Skirt' },
  ensemble: { fr: 'Ensemble', en: 'Set' },
  blazer: { fr: 'Blazer', en: 'Blazer' },
  chemise: { fr: 'Chemise', en: 'Shirt' },
};
