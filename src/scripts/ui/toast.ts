import { duration, easing, settled } from '@/scripts/utils/motion';

export type ToastVariant = 'info' | 'success' | 'error';

export interface ToastOptions {
  variant?: ToastVariant;
  /** Durée d'affichage en millisecondes ; 0 pour un toast persistant. */
  timeout?: number;
}

const DEFAULT_TIMEOUT = 4000;

/** Affiche une notification dans la zone `#toaster` (annoncée aux lecteurs d'écran). */
export function showToast(
  message: string,
  { variant = 'info', timeout = DEFAULT_TIMEOUT }: ToastOptions = {},
): void {
  const toaster = document.getElementById('toaster');
  if (!toaster) return;

  const toast = document.createElement('div');
  toast.className = `toast toast--${variant}`;
  if (variant === 'error') toast.setAttribute('role', 'alert');

  const dot = document.createElement('span');
  dot.className = 'toast__dot';
  dot.setAttribute('aria-hidden', 'true');

  const text = document.createElement('p');
  text.className = 'toast__message';
  text.textContent = message;

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'icon-btn icon-btn--sm';
  close.setAttribute('aria-label', toaster.dataset.dismissLabel ?? 'Close');
  close.innerHTML =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';

  toast.append(dot, text, close);
  toaster.append(toast);
  toast.animate(
    [
      { opacity: 0, transform: 'translateY(12px)' },
      { opacity: 1, transform: 'none' },
    ],
    { duration: duration(300), easing: easing.outCubic },
  );

  let timer = 0;
  const dismiss = async (): Promise<void> => {
    window.clearTimeout(timer);
    close.removeEventListener('click', dismiss);
    await settled(
      toast.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(8px)' }], {
        duration: duration(200),
        easing: easing.standard,
        fill: 'forwards',
      }),
    );
    toast.remove();
  };
  const schedule = (): void => {
    if (timeout > 0) timer = window.setTimeout(dismiss, timeout);
  };

  close.addEventListener('click', dismiss);
  toast.addEventListener('pointerenter', () => window.clearTimeout(timer));
  toast.addEventListener('pointerleave', schedule);
  toast.addEventListener('focusin', () => window.clearTimeout(timer));
  schedule();
}
