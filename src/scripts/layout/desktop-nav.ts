import { hasFinePointer } from '@/scripts/utils/motion';

const nav = document.querySelector<HTMLElement>('[data-desktop-nav]');
const header = document.querySelector<HTMLElement>('[data-site-header]');

function sync(): void {
  const open = Boolean(nav?.querySelector('.nav-item > .nav-panel:not([hidden])'));
  header?.toggleAttribute('data-nav-open', open);
  document.dispatchEvent(new CustomEvent('header:sync'));
}

if (nav && header) {
  const items = [...nav.querySelectorAll<HTMLElement>(':scope > .nav-item')];
  let closeTimer = 0;

  function panelOf(item: HTMLElement): HTMLElement | null {
    return item.querySelector(':scope > .nav-panel');
  }

  function forceClose(item: HTMLElement): void {
    const panel = panelOf(item);
    if (!panel) return;
    panel.hidden = true;
    item.querySelector('[aria-expanded]')?.setAttribute('aria-expanded', 'false');
  }

  function place(panel: HTMLElement): void {
    panel.style.marginLeft = '0px';
    const overflow = panel.getBoundingClientRect().right - (window.innerWidth - 12);
    if (overflow > 0) panel.style.marginLeft = `${-overflow}px`;
  }

  function open(item: HTMLElement): void {
    window.clearTimeout(closeTimer);
    for (const other of items) {
      if (other !== item) forceClose(other);
    }
    const panel = panelOf(item);
    if (!panel) return;
    panel.hidden = false;
    item.querySelector('[aria-expanded]')?.setAttribute('aria-expanded', 'true');
    place(panel);
    sync();
  }

  function scheduleClose(item: HTMLElement): void {
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      forceClose(item);
      sync();
    }, 160);
  }

  for (const item of items) {
    const link = item.querySelector<HTMLAnchorElement>(':scope > a');
    item.addEventListener('pointerenter', () => {
      if (hasFinePointer()) open(item);
    });
    item.addEventListener('pointerleave', () => {
      if (hasFinePointer()) scheduleClose(item);
    });
    item.addEventListener('focusin', () => open(item));
    item.addEventListener('focusout', (event) => {
      if (!item.contains(event.relatedTarget as Node)) scheduleClose(item);
    });
    link?.addEventListener('click', (event) => {
      if (hasFinePointer() || !panelOf(item)) return;
      if (link.getAttribute('aria-expanded') !== 'true') {
        event.preventDefault();
        open(item);
      }
    });
    link?.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        open(item);
        panelOf(item)?.querySelector('a')?.focus();
      }
      if (event.key === 'Escape') {
        forceClose(item);
        sync();
        link.focus();
      }
    });
    panelOf(item)?.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      forceClose(item);
      sync();
      link?.focus();
    });
  }

  nav.querySelectorAll<HTMLElement>('.nav-entry').forEach((entry) => {
    const sub = entry.querySelector<HTMLElement>(':scope > .nav-panel--sub');
    if (!sub) return;
    const show = () => {
      sub.hidden = false;
      entry.classList.remove('is-flip');
      if (sub.getBoundingClientRect().right > window.innerWidth - 8) entry.classList.add('is-flip');
    };
    const hide = () => {
      sub.hidden = true;
    };
    entry.addEventListener('pointerenter', show);
    entry.addEventListener('pointerleave', hide);
    entry.addEventListener('focusin', show);
    entry.addEventListener('focusout', (event) => {
      if (!entry.contains(event.relatedTarget as Node)) hide();
    });
  });

  document.addEventListener('click', (event) => {
    if (event.target instanceof Node && nav.contains(event.target)) return;
    for (const item of items) forceClose(item);
    sync();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    for (const item of items) forceClose(item);
    sync();
  });
}
