import { localeFromLanguage, t } from '@/i18n/utils';
import { lockScroll, unlockScroll } from '@/scripts/utils/scroll-lock';

const header = document.querySelector<HTMLElement>('[data-site-header]');
const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const label = toggle?.querySelector('[data-menu-label]');

if (header && menu && toggle) {
  const headerEl = header;
  const menuEl = menu;
  const toggleEl = toggle;
  let open = false;

  function show(next: boolean): void {
    if (next === open) return;
    open = next;
    menuEl.hidden = !next;
    toggleEl.setAttribute('aria-expanded', String(next));
    headerEl.toggleAttribute('data-menu-open', next);
    if (label) {
      label.textContent = t(
        localeFromLanguage(document.documentElement.lang),
        next ? 'nav.closeMenu' : 'nav.openMenu',
      );
    }
    document.dispatchEvent(new CustomEvent('header:sync'));
    if (next) {
      lockScroll();
      menuEl.querySelector<HTMLElement>('a')?.focus();
      return;
    }
    unlockScroll();
    toggleEl.focus();
  }

  toggle.addEventListener('click', () => show(!open));
  menu.addEventListener('click', (event) => {
    const target = event.target;
    if (target instanceof Element && target.closest('a')) show(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && open) show(false);
  });
  window.addEventListener('resize', () => {
    if (open && window.innerWidth >= 1000) show(false);
  });
}
