import { getCatalog } from '@/services/catalog';
import type { AddResult, CartData } from '@/types/cart';

const STORAGE_KEY = 'cf-cart';

function emptyCart(): CartData {
  return { lines: [], giftBox: false, giftNoteEnabled: false, giftNote: '' };
}

function sanitize(raw: unknown): CartData {
  if (!raw || typeof raw !== 'object') return emptyCart();
  const value = raw as Partial<CartData>;
  const catalog = getCatalog();
  const lines = Array.isArray(value.lines)
    ? value.lines.flatMap((line) => {
        if (!line || typeof line.variantId !== 'string' || typeof line.quantity !== 'number') return [];
        const found = catalog.findVariant(line.variantId);
        if (!found) return [];
        const quantity = Math.max(1, Math.round(line.quantity));
        const max = found.variant.inventory;
        return [{ variantId: line.variantId, quantity: max > 0 ? Math.min(quantity, max) : quantity }];
      })
    : [];
  return {
    lines,
    giftBox: Boolean(value.giftBox),
    giftNoteEnabled: Boolean(value.giftNoteEnabled),
    giftNote: typeof value.giftNote === 'string' ? value.giftNote.slice(0, 400) : '',
  };
}

function read(): CartData {
  if (typeof localStorage === 'undefined') return emptyCart();
  try {
    return sanitize(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null'));
  } catch {
    return emptyCart();
  }
}

let data: CartData = read();
const listeners = new Set<() => void>();

function save(): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function emit(): void {
  for (const listener of listeners) listener();
}

function commit(): void {
  save();
  emit();
}

export function getCart(): CartData {
  return {
    lines: data.lines.map((line) => ({ ...line })),
    giftBox: data.giftBox,
    giftNoteEnabled: data.giftNoteEnabled,
    giftNote: data.giftNote,
  };
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function add(variantId: string, quantity = 1): AddResult {
  const found = getCatalog().findVariant(variantId);
  if (!found || !found.variant.available || found.variant.inventory <= 0)
    return { status: 'missing', added: 0 };
  const current = data.lines.find((line) => line.variantId === variantId);
  const room = found.variant.inventory - (current?.quantity ?? 0);
  const added = Math.min(Math.max(1, Math.round(quantity)), Math.max(room, 0));
  if (added <= 0) return { status: 'stock', added: 0 };
  if (current) current.quantity += added;
  else data.lines.push({ variantId, quantity: added });
  commit();
  return { status: added < quantity ? 'stock' : 'ok', added };
}

export function setQuantity(variantId: string, quantity: number): void {
  const line = data.lines.find((item) => item.variantId === variantId);
  if (!line) return;
  if (quantity <= 0) {
    remove(variantId);
    return;
  }
  const max = getCatalog().findVariant(variantId)?.variant.inventory ?? 0;
  if (max <= 0) return;
  const next = Math.min(Math.max(1, Math.round(quantity)), max);
  if (next === line.quantity) return;
  line.quantity = Math.max(1, next);
  commit();
}

export function remove(variantId: string): void {
  const next = data.lines.filter((line) => line.variantId !== variantId);
  if (next.length === data.lines.length) return;
  data.lines = next;
  commit();
}

export function setGiftBox(enabled: boolean): void {
  if (data.giftBox === enabled) return;
  data.giftBox = enabled;
  commit();
}

export function setGiftNoteEnabled(enabled: boolean): void {
  if (data.giftNoteEnabled === enabled && (enabled || data.giftNote === '')) return;
  data.giftNoteEnabled = enabled;
  if (!enabled) data.giftNote = '';
  commit();
}

export function setGiftNote(note: string): void {
  const next = note.slice(0, 400);
  if (data.giftNote === next) return;
  data.giftNote = next;
  data.giftNoteEnabled = true;
  commit();
}

export function clearCart(): void {
  data = emptyCart();
  commit();
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return;
    data = read();
    emit();
  });
}
