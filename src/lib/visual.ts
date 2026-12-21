import type { ProductType } from '@/types/catalog';

function strokeFor(color: string): string {
  const hex = color.replace('#', '');
  if (hex.length < 6) return 'rgba(0,0,0,.28)';
  const red = Number.parseInt(hex.slice(0, 2), 16);
  const green = Number.parseInt(hex.slice(2, 4), 16);
  const blue = Number.parseInt(hex.slice(4, 6), 16);
  if (![red, green, blue].every((channel) => Number.isFinite(channel))) return 'rgba(0,0,0,.28)';
  const luminance = (0.299 * red + 0.587 * green + 0.114 * blue) / 255;
  return luminance > 0.62 ? 'rgba(0,0,0,.28)' : 'rgba(255,255,255,.55)';
}

const shapes: Record<ProductType, string> = {
  hijab: '<ellipse cx="150" cy="175" rx="72" ry="96"/>',
  dress: '<path d="M118 88h64l36 246H82z"/>',
  abaya: '<rect x="108" y="64" width="84" height="286" rx="42"/>',
  top: '<path d="M104 96h92l18 70-28 10v78H114V176l-28-10z"/>',
  skirt: '<path d="M116 96h68l34 210H82z"/>',
  pants: '<path d="M112 90h76v250H150l-8-160-8 160H112z"/>',
  set: '<path d="M116 78h68v70H116zM104 168h92l24 168H80z"/>',
  outerwear: '<path d="M96 90h108l16 230H150l-6-120-6 120H80z"/>',
  accessory: '<circle cx="150" cy="190" r="46"/>',
  gift: '<rect x="92" y="130" width="116" height="96"/><path d="M150 130v96M92 166h116M150 130c-16-24-40-20-40-4s24 4 40 4 24-8 40-4-24-20-40-4z"/>',
};

/** Illustration originale teintée, en attendant les photos du catalogue. */
export function productVisual(color: string, type: ProductType): string {
  const fill = /^#[0-9a-fA-F]{6}$/.test(color) ? color : '#e7e1d6';
  return `<svg class="product-visual" viewBox="0 0 300 400" aria-hidden="true" focusable="false"><rect width="300" height="400" fill="${fill}"/><g fill="none" stroke="${strokeFor(fill)}" stroke-width="1.4">${shapes[type]}</g></svg>`;
}
