/**
 * Resolves a public asset path against Vite's configured `BASE_URL`
 * (e.g. `/niko-tower-hotel/` on GitHub Pages) without producing double slashes.
 */
export function assetUrl(path: string): string {
  if (/^(?:https?:|data:|blob:)/i.test(path)) {
    return path
  }
  const base = import.meta.env.BASE_URL || '/'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  const normalizedPath = path.replace(/^\/+/, '')
  return `${normalizedBase}${normalizedPath}`
}
