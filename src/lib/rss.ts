import { blogPaths, locales, site, type Lang } from '../i18n/content';
import { ui } from '../i18n/ui';
import { getPosts, postUrl } from './blog';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function rss(lang: Lang) {
  const b = ui[lang].blog;
  const posts = await getPosts(lang);
  const items = posts
    .map((p) => {
      const url = `${site.url}${postUrl(p)}`;
      return `    <item>
      <title>${escape(p.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escape(p.data.description)}</description>
      <pubDate>${p.data.date.toUTCString()}</pubDate>
${p.data.tags.map((t) => `      <category>${escape(t)}</category>`).join('\n')}
    </item>`;
    })
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(b.metaTitle)}</title>
    <link>${site.url}${blogPaths[lang]}</link>
    <description>${escape(b.metaDescription)}</description>
    <language>${locales[lang]}</language>
    <atom:link href="${site.url}${blogPaths[lang]}rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
