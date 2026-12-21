import type { Locale } from '@/i18n/config';

export type ProductType =
  'hijab' | 'dress' | 'abaya' | 'top' | 'skirt' | 'pants' | 'set' | 'outerwear' | 'accessory' | 'gift';

export interface ProductVariant {
  id: string;
  sku: string;
  size: string;
  price: number;
  compareAtPrice: number | null;
  available: boolean;
  inventory: number;
}

export interface Product {
  id: string;
  handle: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  type: ProductType;
  tags: string[];
  collections: string[];
  /** Teinte de repli si aucune photo n'est disponible. */
  color: string;
  /** Photos locales, la première sert de visuel principal. */
  images: string[];
  variants: ProductVariant[];
  /** Handles proposés dans « Compléter le look ». */
  completeTheLook: string[];
}

export interface Collection {
  handle: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  color: string;
}

export interface SearchResult {
  products: Product[];
  collections: Collection[];
  suggestions: string[];
}
