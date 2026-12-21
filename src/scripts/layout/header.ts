import { localeFromLanguage, t } from '@/i18n/utils';
import { cartTotals } from '@/scripts/cart/render';
import { subscribe } from '@/scripts/cart/store';

const header = document.querySelector<HTMLElement>('[data-site-header]');

function updateChrome(): void {
  if (!header) return;
  const transparent = header.dataset.mode === 'transparent';
  const open = header.hasAttribute('data-menu-open') || header.hasAttribute('data-nav-open');
  const solid = !transparent || window.scrollY > 4 || header.matches(':hover') || Boolean(open);
  header.classList.toggle('is-solid', solid);
}

function updateCount(): void {
  const count = cartTotals().count;
  const locale = localeFromLanguage(document.documentElement.lang);
  document.querySelectorAll<HTMLElement>('[data-cart-count]').forEach((badge) => {
    badge.textContent = String(count);
    badge.classList.toggle('hidden', count === 0);
  });
  document.querySelectorAll('[data-cart-button]').forEach((button) => {
    button.setAttribute('aria-label', t(locale, 'nav.cartLabel', { count }));
  });
}

if (header) {
  updateChrome();
  window.addEventListener('scroll', updateChrome, { passive: true });
  header.addEventListener('pointerenter', updateChrome);
  header.addEventListener('pointerleave', updateChrome);
  document.addEventListener('header:sync', updateChrome);
}

subscribe(updateCount);
updateCount();
