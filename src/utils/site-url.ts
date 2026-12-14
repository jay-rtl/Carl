export function pagePath(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  if (base && path === base) return '/';
  return base && path.startsWith(`${base}/`) ? path.slice(base.length) : path;
}

export function absoluteSiteUrl(path: string): string | undefined {
  const site = import.meta.env.PUBLIC_SITE_URL;
  if (!site) return undefined;
  const root = site.endsWith('/') ? site : `${site}/`;
  return new URL(pagePath(path).replace(/^\//, ''), root).href;
}

export const indexableSite =
  Boolean(import.meta.env.PUBLIC_SITE_URL) && import.meta.env.PUBLIC_INDEXABLE === 'true';
