import { localeFromLanguage, localizePath, t } from '@/i18n/utils';
import { productCardHtml } from '@/lib/product-card';
import { escapeHtml } from '@/lib/text';
import { getCatalog } from '@/services/catalog';
import type { Collection, Product } from '@/types/catalog';

function locale() {
  return localeFromLanguage(document.documentElement.lang);
}

function highlight(text: string, query: string): string {
  const needle = query.trim();
  if (!needle) return escapeHtml(text);
  const pattern = new RegExp(needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'ig');
  let html = '';
  let cursor = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    html += escapeHtml(text.slice(cursor, index));
    html += `<mark>${escapeHtml(match[0])}</mark>`;
    cursor = index + match[0].length;
  }
  return html + escapeHtml(text.slice(cursor));
}

function resultsHtml(query: string, tab: 'products' | 'collections'): string {
  const current = locale();
  const catalog = getCatalog();
  const result = catalog.search(query, current);
  const noun = (count: number, one: string, many: string) => `${count} ${count > 1 ? many : one}`;
  const status = `${noun(result.products.length, current === 'fr' ? 'produit' : 'product', current === 'fr' ? 'produits' : 'products')}, ${noun(result.collections.length, 'collection', 'collections')}`;
  const suggestions = result.suggestions
    .map(
      (suggestion: string) =>
        `<button type="button" class="search-chip" data-search-suggest="${escapeHtml(suggestion)}">${highlight(suggestion, query)}</button>`,
    )
    .join('');
  const productGrid = result.products
    .slice(0, 10)
    .map((product: Product) => `<div class="search-grid__item">${productCardHtml(product, current)}</div>`)
    .join('');
  const collectionList = result.collections
    .map((collection: Collection) => {
      const count = catalog.productsInCollection(collection.handle).length;
      return `<a class="search-collection" href="${escapeHtml(localizePath(`/collections/${collection.handle}`, current))}"><span class="heading-6">${highlight(collection.title[current], query)}</span><span class="opacity-60">${count}</span></a>`;
    })
    .join('');
  const viewAll = `<a class="link-animated text-xs uppercase" href="${escapeHtml(localizePath(`/search?q=${encodeURIComponent(query)}`, current))}">${escapeHtml(t(current, 'search.viewAll'))}</a>`;
  const productsPanel =
    result.products.length === 0
      ? `<p class="py-6">${escapeHtml(t(current, 'search.empty', { query }))}</p>`
      : `<div class="search-grid">${productGrid}</div><p class="py-4">${viewAll}</p>`;
  const collectionsPanel =
    result.collections.length === 0
      ? `<p class="py-6">${escapeHtml(t(current, 'search.empty', { query }))}</p>`
      : `<div class="grid">${collectionList}</div>`;

  return `<p class="sr-only">${escapeHtml(status)}</p>
    <div class="search-suggestions" aria-label="${escapeHtml(t(current, 'search.suggestions'))}">${suggestions}</div>
    <div class="tabs__list mt-4" role="tablist">
      <button type="button" class="tabs__tab subheading" role="tab" data-search-tab="products" aria-selected="${tab === 'products'}">${escapeHtml(t(current, 'search.products'))}</button>
      <button type="button" class="tabs__tab subheading" role="tab" data-search-tab="collections" aria-selected="${tab === 'collections'}">${escapeHtml(t(current, 'search.collections'))}</button>
    </div>
    <div class="mt-2">${tab === 'products' ? productsPanel : collectionsPanel}</div>`;
}

/** Recherche instantanée dans un conteneur (tiroir ou page). */
export function mountSearch(root: HTMLElement, { navigateOnType = false } = {}): void {
  const input = root.querySelector<HTMLInputElement>('input[name="q"]');
  const idle = root.querySelector<HTMLElement>('[data-search-idle]');
  const active = root.querySelector<HTMLElement>('[data-search-active]');
  const heading = root.querySelector<HTMLElement>('[data-search-heading]');
  if (!input || !active) return;

  let tab: 'products' | 'collections' = 'products';
  let timer = 0;

  const paint = (query: string) => {
    const value = query.trim();
    if (!value) {
      if (idle) idle.hidden = false;
      active.hidden = true;
      active.innerHTML = '';
      if (heading) heading.textContent = t(locale(), 'search.title');
      return;
    }
    if (idle) idle.hidden = true;
    active.hidden = false;
    active.innerHTML = resultsHtml(value, tab);
    if (heading) heading.textContent = value;
  };

  const schedule = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => paint(input.value), navigateOnType ? 0 : 160);
  };

  input.addEventListener('input', schedule);
  root.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const suggestion = target.closest<HTMLElement>('[data-search-suggest]');
    const suggested = suggestion?.getAttribute('data-search-suggest');
    if (suggestion && suggested) {
      input.value = suggested;
      paint(suggested);
      input.focus();
      return;
    }
    const nextTab = target.closest<HTMLElement>('[data-search-tab]')?.getAttribute('data-search-tab');
    if (nextTab === 'products' || nextTab === 'collections') {
      tab = nextTab;
      paint(input.value);
    }
  });

  const initial = new URLSearchParams(window.location.search).get('q') ?? '';
  if (root.hasAttribute('data-search-page') && initial) {
    input.value = initial;
    paint(initial);
  }
}

const drawer = document.getElementById('search-drawer');
if (drawer) {
  mountSearch(drawer);
  drawer.addEventListener('dialog:open', () => {
    drawer.querySelector<HTMLInputElement>('input[name="q"]')?.focus();
  });
}

const page = document.querySelector<HTMLElement>('[data-search-page]');
if (page) mountSearch(page);
