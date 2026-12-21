const STORAGE_KEY = 'cf-account';

export function getSession(): string | null {
  if (typeof localStorage === 'undefined') return null;
  const value = localStorage.getItem(STORAGE_KEY);
  return value && value.includes('@') ? value : null;
}

export function setSession(email: string): void {
  localStorage.setItem(STORAGE_KEY, email);
}

export function clearSession(): void {
  localStorage.removeItem(STORAGE_KEY);
}
