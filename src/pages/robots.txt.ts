import type { APIRoute } from 'astro';
import { absoluteSiteUrl, indexableSite } from '../utils/site-url';
export const GET: APIRoute = () => {
  return new Response(
    indexableSite
      ? `User-agent: *\nAllow: /\nSitemap: ${absoluteSiteUrl('/sitemap.xml')}\n`
      : 'User-agent: *\nDisallow: /\n',
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
};
