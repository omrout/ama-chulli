/**
 * Resolves a public asset path against Vite's configured BASE_URL
 * so assets load cleanly both in local dev (`/`) and on GitHub Pages (`/ama-chulli/`).
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}
