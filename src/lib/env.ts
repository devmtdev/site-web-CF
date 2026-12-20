import { PUBLIC_API_BASE_URL, PUBLIC_CATALOG_SOURCE, PUBLIC_SITE_URL } from 'astro:env/client';

/** Point d'accès unique aux variables d'environnement publiques (validées par `astro.config.mjs`). */
export const env = {
  siteUrl: PUBLIC_SITE_URL,
  apiBaseUrl: PUBLIC_API_BASE_URL,
  catalogSource: PUBLIC_CATALOG_SOURCE,
} as const;
