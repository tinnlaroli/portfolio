import type { APIRoute } from 'astro';
import { blogPaths, languages, locales, paths, site, type Lang } from '../i18n/content';
import { getPosts, getTranslation, postLang, postUrl } from '../lib/blog';
import { projectIds, projectUrl } from '../lib/projects';

type Entry = { loc: string; lastmod: Date; alternates: Partial<Record<Lang, string>> };

const xmlEntry = ({ loc, lastmod, alternates }: Entry) => {
  const links = languages
    .filter((l) => alternates[l])
    .map((l) => `    <xhtml:link rel="alternate" hreflang="${locales[l]}" href="${site.url}${alternates[l]}"/>`);
  if (alternates.es) links.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${site.url}${alternates.es}"/>`);
  return `  <url>\n    <loc>${site.url}${loc}</loc>\n    <lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod>\n${links.join('\n')}\n  </url>`;
};

export const GET: APIRoute = async () => {
  const now = new Date();
  const entries: Entry[] = [
    ...languages.map((l) => ({ loc: paths[l], lastmod: now, alternates: paths })),
    ...languages.map((l) => ({ loc: blogPaths[l], lastmod: now, alternates: blogPaths })),
    ...projectIds.flatMap((id) => {
      const alternates = Object.fromEntries(languages.map((l) => [l, projectUrl(l, id)])) as Record<Lang, string>;
      return languages.map((l) => ({ loc: projectUrl(l, id), lastmod: now, alternates }));
    }),
  ];
  for (const lang of languages) {
    for (const post of await getPosts(lang)) {
      const translation = await getTranslation(post);
      const alternates: Partial<Record<Lang, string>> = { [postLang(post)]: postUrl(post) };
      if (translation) alternates[postLang(translation)] = postUrl(translation);
      entries.push({ loc: postUrl(post), lastmod: post.data.updated ?? post.data.date, alternates });
    }
  }
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.map(xmlEntry).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
