import { collections, tagLabels } from '@/data/collections';
import { products } from '@/data/products';
import { env } from '@/lib/env';
import { fold } from '@/lib/text';
import type { Locale } from '@/i18n/config';
import type { Collection, Product, ProductVariant, SearchResult } from '@/types/catalog';

export interface CatalogService {
  listProducts(): readonly Product[];
  getProduct(handle: string): Product | undefined;
  listCollections(): readonly Collection[];
  getCollection(handle: string): Collection | undefined;
  productsInCollection(handle: string): Product[];
  search(query: string, locale: Locale): SearchResult;
  findVariant(variantId: string): { product: Product; variant: ProductVariant } | undefined;
  recommendations(variantIdsInCart: readonly string[], limit?: number): Product[];
  tagLabel(tag: string, locale: Locale): string;
  displayPrice(product: Product): { price: number; compareAtPrice: number | null };
}

const productsByHandle = new Map(products.map((product) => [product.handle, product]));
const collectionsByHandle = new Map(collections.map((collection) => [collection.handle, collection]));
const variantsById = new Map<string, { product: Product; variant: ProductVariant }>();
for (const product of products) {
  for (const variant of product.variants) variantsById.set(variant.id, { product, variant });
}

function displayPrice(product: Product): { price: number; compareAtPrice: number | null } {
  const variant = product.variants.find((item) => item.available) ?? product.variants[0];
  if (!variant) return { price: 0, compareAtPrice: null };
  return { price: variant.price, compareAtPrice: variant.compareAtPrice };
}

function suggestionRank(text: string, query: string): number {
  const folded = fold(text);
  if (folded.startsWith(query)) return 0;
  if (folded.includes(query)) return 1;
  return 2;
}

const mockCatalog: CatalogService = {
  listProducts() {
    return products;
  },
  getProduct(handle) {
    return productsByHandle.get(handle);
  },
  listCollections() {
    return collections;
  },
  getCollection(handle) {
    return collectionsByHandle.get(handle);
  },
  productsInCollection(handle) {
    return products.filter((product) => product.collections.includes(handle));
  },
  search(query, locale) {
    const folded = fold(query.trim());
    if (!folded) return { products: [], collections: [], suggestions: [] };

    const matched = products
      .map((product) => {
        const title = fold(product.title[locale]);
        const other = fold(product.title[locale === 'fr' ? 'en' : 'fr']);
        const tags = product.tags.some(
          (tag) => fold(tag).includes(folded) || fold(tagLabels[tag]?.[locale] ?? '').includes(folded),
        );
        const described = fold(product.description[locale]).includes(folded);
        const score = title.startsWith(folded)
          ? 0
          : title.includes(folded)
            ? 1
            : tags
              ? 2
              : other.includes(folded)
                ? 3
                : described
                  ? 4
                  : 99;
        return { product, score };
      })
      .filter((item) => item.score < 99)
      .sort((a, b) => a.score - b.score || a.product.title[locale].localeCompare(b.product.title[locale]));

    const matchedCollections = collections.filter(
      (collection) =>
        fold(collection.title[locale]).includes(folded) || fold(collection.handle).includes(folded),
    );

    const suggestions = [
      ...matched.map((item) => item.product.title[locale]),
      ...matchedCollections.map((collection) => collection.title[locale]),
    ]
      .filter((value, index, all) => all.indexOf(value) === index)
      .sort((a, b) => suggestionRank(a, folded) - suggestionRank(b, folded))
      .slice(0, 8);

    return { products: matched.map((item) => item.product), collections: matchedCollections, suggestions };
  },
  findVariant(variantId) {
    return variantsById.get(variantId);
  },
  recommendations(variantIdsInCart, limit = 8) {
    const inCart = new Set<string>();
    for (const variantId of variantIdsInCart) {
      const found = variantsById.get(variantId);
      if (found) inCart.add(found.product.handle);
    }
    const handles: string[] = [];
    for (const handle of inCart) {
      for (const related of productsByHandle.get(handle)?.completeTheLook ?? []) {
        if (!inCart.has(related) && !handles.includes(related)) handles.push(related);
      }
    }
    const picked: Product[] = [];
    for (const handle of handles) {
      const product = productsByHandle.get(handle);
      if (product) picked.push(product);
    }
    for (const product of products) {
      if (picked.length >= limit) break;
      if (inCart.has(product.handle) || picked.some((item) => item.handle === product.handle)) continue;
      if (product.collections.includes('nouveautes') || product.collections.includes('manteaux'))
        picked.push(product);
    }
    return picked.slice(0, limit);
  },
  tagLabel(tag, locale) {
    return tagLabels[tag]?.[locale] ?? tag;
  },
  displayPrice,
};

function unavailable(): never {
  throw new Error('ApiCatalogService : le catalogue distant n’est pas encore connecté.');
}

/** Présent pour le branchement futur. Aucune requête n’est émise. */
export const apiCatalog: CatalogService = {
  listProducts: unavailable,
  getProduct: unavailable,
  listCollections: unavailable,
  getCollection: unavailable,
  productsInCollection: unavailable,
  search: unavailable,
  findVariant: unavailable,
  recommendations: unavailable,
  tagLabel: unavailable,
  displayPrice: unavailable,
};

export function getCatalog(): CatalogService {
  return env.catalogSource === 'api' ? apiCatalog : mockCatalog;
}
