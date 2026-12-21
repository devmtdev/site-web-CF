import { localeFromLanguage, t } from '@/i18n/utils';
import type { Locale } from '@/i18n/config';
import { formatCount, formatMoney } from '@/lib/format';

interface QuickVariant {
  id: string;
  size: string;
  available: boolean;
}

interface QuickProduct {
  handle: string;
  title: string;
  price: number;
  compareAt: number | null;
  image: string;
  variants: QuickVariant[];
}

interface BrowseState {
  sort: string;
  tags: string[];
  sizes: string[];
  stock: boolean;
}

const sorts = new Set(['featured', 'title-asc', 'title-desc', 'price-asc', 'price-desc']);

function readState(form: HTMLFormElement): BrowseState {
  const data = new FormData(form);
  const sort = String(data.get('sort') ?? 'featured');
  return {
    sort: sorts.has(sort) ? sort : 'featured',
    tags: data.getAll('tag').map(String),
    sizes: data.getAll('size').map(String),
    stock: data.get('stock') === '1',
  };
}

function stateFromUrl(): BrowseState {
  const params = new URLSearchParams(location.search);
  const sort = params.get('sort') ?? 'featured';
  return {
    sort: sorts.has(sort) ? sort : 'featured',
    tags: (params.get('tag') ?? '').split(',').filter(Boolean),
    sizes: (params.get('size') ?? '').split(',').filter(Boolean),
    stock: params.get('stock') === '1',
  };
}

function writeUrl(state: BrowseState): void {
  const params = new URLSearchParams();
  if (state.sort !== 'featured') params.set('sort', state.sort);
  if (state.tags.length > 0) params.set('tag', state.tags.join(','));
  if (state.sizes.length > 0) params.set('size', state.sizes.join(','));
  if (state.stock) params.set('stock', '1');
  const query = params.toString();
  history.replaceState(null, '', query ? `${location.pathname}?${query}` : location.pathname);
}

function writeForm(form: HTMLFormElement, state: BrowseState): void {
  form.querySelectorAll<HTMLInputElement>('input[name="sort"]').forEach((input) => {
    input.checked = input.value === state.sort;
  });
  form.querySelectorAll<HTMLInputElement>('input[name="tag"]').forEach((input) => {
    input.checked = state.tags.includes(input.value);
  });
  form.querySelectorAll<HTMLInputElement>('input[name="size"]').forEach((input) => {
    input.checked = state.sizes.includes(input.value);
  });
  const stock = form.querySelector<HTMLInputElement>('input[name="stock"]');
  if (stock) stock.checked = state.stock;
}

function compareText(a: string, b: string, locale: Locale): number {
  return a.localeCompare(b, locale, { sensitivity: 'base' });
}

/** Filtre, tri, densité et achat rapide de la grille de collection. */
export function bindCollection(): void {
  const grid = document.querySelector<HTMLElement>('[data-collection-grid]');
  const form = document.querySelector<HTMLFormElement>('[data-collection-form]');
  if (!grid || !form) return;

  const locale = localeFromLanguage(document.documentElement.lang);
  const count = document.querySelector<HTMLElement>('[data-collection-count]');
  const filterCount = document.querySelector<HTMLElement>('[data-filter-count]');
  const empty = document.querySelector<HTMLElement>('[data-collection-empty]');
  const chips = document.querySelector<HTMLElement>('[data-active-filters]');
  const labels = readLabels();
  let applied = stateFromUrl();

  const render = () => {
    const items = [...grid.querySelectorAll<HTMLElement>('[data-collection-item]')];
    const visible = items.filter((item) => {
      const tags = (item.dataset.tags ?? '').split(' ').filter(Boolean);
      const sizes = (item.dataset.sizes ?? '').split(' ').filter(Boolean);
      const tagOk = applied.tags.length === 0 || applied.tags.some((tag) => tags.includes(tag));
      const sizeOk = applied.sizes.length === 0 || applied.sizes.some((size) => sizes.includes(size));
      const stockOk = !applied.stock || item.dataset.stock === '1';
      return tagOk && sizeOk && stockOk;
    });
    visible.sort((a, b) => {
      if (applied.sort === 'title-asc' || applied.sort === 'title-desc') {
        const order = compareText(a.dataset.title ?? '', b.dataset.title ?? '', locale);
        return applied.sort === 'title-asc' ? order : -order;
      }
      if (applied.sort === 'price-asc' || applied.sort === 'price-desc') {
        const order = Number(a.dataset.price ?? 0) - Number(b.dataset.price ?? 0);
        return applied.sort === 'price-asc' ? order : -order;
      }
      return Number(a.dataset.index ?? 0) - Number(b.dataset.index ?? 0);
    });
    const shown = new Set(visible);
    for (const item of items) item.toggleAttribute('hidden', !shown.has(item));
    for (const item of visible) grid.appendChild(item);
    const text = formatCount(visible.length, locale);
    if (count) count.textContent = text;
    if (filterCount) filterCount.textContent = `(${visible.length})`;
    if (empty) empty.toggleAttribute('hidden', visible.length !== 0);
    renderChips();
    renderPills();
  };

  const renderChips = () => {
    if (!chips) return;
    const parts: string[] = [];
    for (const tag of applied.tags) {
      parts.push(chip(labels[tag]?.[locale] ?? tag, 'tag', tag));
    }
    for (const size of applied.sizes) parts.push(chip(size, 'size', size));
    if (applied.stock) parts.push(chip(t(locale, 'collection.inStock'), 'stock', '1'));
    chips.innerHTML = parts.join('');
    chips.toggleAttribute('hidden', parts.length === 0);
  };

  const renderPills = () => {
    document.querySelectorAll<HTMLAnchorElement>('[data-pill-tag]').forEach((pill) => {
      const tag = pill.dataset.pillTag ?? '';
      const active = tag === '' ? applied.tags.length === 0 : applied.tags.length === 1 && applied.tags[0] === tag;
      pill.classList.toggle('is-active', active);
      if (active) pill.setAttribute('aria-current', 'page');
      else pill.removeAttribute('aria-current');
    });
  };

  const commit = (state: BrowseState) => {
    applied = state;
    writeForm(form, applied);
    writeUrl(applied);
    render();
  };

  writeForm(form, applied);
  render();
  bindDensity(grid);
  bindTracks(grid);
  bindQuick(locale);
  bindSticky();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    commit(readState(form));
    closeDialog('collection-filters');
  });
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element) || !target.closest('[data-filter-clear]')) return;
    commit({ sort: 'featured', tags: [], sizes: [], stock: false });
  });
  chips?.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('[data-chip]') : null;
    if (!button) return;
    const kind = button.dataset.chip;
    const value = button.dataset.value ?? '';
    commit({
      ...applied,
      tags: kind === 'tag' ? applied.tags.filter((tag) => tag !== value) : applied.tags,
      sizes: kind === 'size' ? applied.sizes.filter((size) => size !== value) : applied.sizes,
      stock: kind === 'stock' ? false : applied.stock,
    });
  });
  document.getElementById('collection-filters')?.addEventListener('dialog:open', () => {
    writeForm(form, applied);
  });
}

function chip(label: string, kind: string, value: string): string {
  return `<button type="button" class="collection-chip" data-chip="${kind}" data-value="${escapeAttr(value)}">${escapeText(label)} ×</button>`;
}

function closeDialog(id: string): void {
  const host = document.getElementById(id);
  if (host && 'hide' in host && typeof host.hide === 'function') void host.hide();
}

function readLabels(): Record<string, Record<Locale, string>> {
  const source = document.getElementById('collection-tags');
  if (!source?.textContent) return {};
  return JSON.parse(source.textContent) as Record<string, Record<Locale, string>>;
}

function bindDensity(grid: HTMLElement): void {
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-density]')];
  const apply = (mode: string) => {
    const compact = mode === 'compact';
    grid.classList.toggle('is-compact', compact);
    for (const button of buttons) button.setAttribute('aria-checked', String(button.dataset.density === mode));
  };
  let stored = 'comfy';
  try {
    stored = localStorage.getItem('cf-grid') === 'compact' ? 'compact' : 'comfy';
  } catch {
    stored = 'comfy';
  }
  apply(stored);
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const mode = button.dataset.density === 'compact' ? 'compact' : 'comfy';
      apply(mode);
      try {
        localStorage.setItem('cf-grid', mode);
      } catch {
        /* navigation privée */
      }
    });
  }
}

function bindTracks(grid: HTMLElement): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  grid.querySelectorAll<HTMLElement>('.card-track').forEach((track) => {
    const dots = [...(track.parentElement?.querySelectorAll<HTMLButtonElement>('.card-dots button') ?? [])];
    if (dots.length === 0) return;
    const mark = () => {
      const index = Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
      dots.forEach((dot, dotIndex) => dot.classList.toggle('is-active', dotIndex === index));
    };
    track.addEventListener('scroll', mark, { passive: true });
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        track.scrollTo({ left: index * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
      });
    });
  });
}

function bindQuick(locale: Locale): void {
  const source = document.getElementById('collection-quick');
  const body = document.querySelector<HTMLElement>('[data-quick-body]');
  const title = document.getElementById('quick-buy-title');
  const add = document.querySelector<HTMLButtonElement>('[data-quick-add]');
  if (!source?.textContent || !body || !add) return;
  const products = JSON.parse(source.textContent) as QuickProduct[];
  const byHandle = new Map(products.map((product) => [product.handle, product]));

  const fill = (handle: string) => {
    const product = byHandle.get(handle);
    if (!product) return;
    if (title) title.textContent = product.title;
    const compare =
      product.compareAt != null && product.compareAt > product.price
        ? `<s class="price__compare">${escapeText(formatMoney(product.compareAt, locale))}</s>`
        : '';
    const sizes = product.variants
      .map((variant, index) => {
        const available = product.variants.find((item) => item.available);
        const checked = variant.id === available?.id || (available == null && index === 0);
        return `<label class="pill${variant.available ? '' : ' pill--unavailable'}"><input type="radio" class="sr-only" name="quick-size" value="${escapeAttr(variant.id)}" ${checked ? 'checked' : ''} ${variant.available ? '' : 'disabled'} /><span class="pill__label">${escapeText(variant.size)}</span></label>`;
      })
      .join('');
    body.innerHTML = `<img src="${escapeAttr(product.image)}" alt="" /><div><p class="price">${escapeText(formatMoney(product.price, locale))}${compare}</p><div class="quick-buy__sizes">${sizes}</div></div>`;
    const selected = body.querySelector<HTMLInputElement>('input[name="quick-size"]:checked');
    add.dataset.addVariant = selected?.value ?? '';
    add.disabled = selected == null || selected.disabled;
  };

  document.addEventListener(
    'click',
    (event) => {
      const opener = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-quick]') : null;
      if (!opener?.dataset.quick) return;
      fill(opener.dataset.quick);
    },
    true,
  );
  body.addEventListener('change', () => {
    const selected = body.querySelector<HTMLInputElement>('input[name="quick-size"]:checked');
    add.dataset.addVariant = selected?.value ?? '';
    add.disabled = selected == null;
  });
}

function bindSticky(): void {
  const toolbar = document.querySelector('[data-collection-toolbar]');
  const sticky = document.querySelector('[data-collection-sticky]');
  if (!toolbar || !sticky) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry) sticky.classList.toggle('is-on', !entry.isIntersecting);
  });
  observer.observe(toolbar);
}

function escapeText(value: string): string {
  return value.replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char] ?? char);
}

function escapeAttr(value: string): string {
  return escapeText(value);
}
