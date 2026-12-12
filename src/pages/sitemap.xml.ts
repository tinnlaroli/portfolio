import type { APIRoute } from 'astro';
import { languages, paths, locales, site } from '../i18n/content';

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const alternates = languages
    .map((l) => `    <xhtml:link rel="alternate" hreflang="${locales[l]}" href="${site.url}${paths[l]}"/>`)
    .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${site.url}/"/>`)
    .join('\n');
  const urls = languages
    .map((l) => `  <url>\n    <loc>${site.url}${paths[l]}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
