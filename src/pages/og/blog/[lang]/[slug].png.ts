import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { clip, renderOg } from '../../../../lib/og';
import { formatDate, postLang, postSlug, readingTime, type Post } from '../../../../lib/blog';

export const getStaticPaths = (async () => {
  const posts = await getCollection('blog', (p) => !p.data.draft);
  return posts.map((post) => ({ params: { lang: postLang(post), slug: postSlug(post) }, props: { post } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const post = (props as { post: Post }).post;
  const lang = postLang(post);
  const png = await renderOg({
    kicker: lang === 'es' ? 'Blog' : 'Blog',
    title: post.data.title,
    description: clip(post.data.description),
    meta: [formatDate(post.data.date, lang), `${readingTime(post.body)} min`],
    accent: post.data.accent,
  });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
