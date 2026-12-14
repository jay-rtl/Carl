import type { APIRoute } from 'astro';
import { navigation, books, films, articles } from '../data/site';
import { absoluteSiteUrl, indexableSite } from '../utils/site-url';
export const GET: APIRoute = () => {
  const paths = [
    ...navigation.map(([, path]) => path),
    ...books.map((book) => `/book-${book.slug}/`),
    ...films.map((film) => `/featured-book-to-film/${film.slug}/`),
    ...articles.map((article) => `/journal-${article.slug}/`),
    '/privacy/',
  ];
  const escape = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${indexableSite ? paths.map((path) => `<url><loc>${escape(absoluteSiteUrl(path) || '')}</loc></url>`).join('') : ''}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
