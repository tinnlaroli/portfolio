import { getCollection, type CollectionEntry } from 'astro:content';
import { blogPaths, locales, type Lang } from '../i18n/content';

export type Post = CollectionEntry<'blog'>;

export const postLang = (post: Post): Lang => (post.id.startsWith('en/') ? 'en' : 'es');
export const postSlug = (post: Post) => post.id.split('/').pop()!;
export const postUrl = (post: Post) => `${blogPaths[postLang(post)]}${postSlug(post)}/`;

/** Artículos publicados de un idioma, del más reciente al más antiguo. */
export async function getPosts(lang: Lang) {
  const posts = await getCollection('blog', (p) => postLang(p) === lang && (import.meta.env.DEV || !p.data.draft));
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** La versión del artículo en el otro idioma, si existe. */
export async function getTranslation(post: Post) {
  if (!post.data.translationKey) return undefined;
  const all = await getCollection('blog', (p) => !p.data.draft);
  return all.find((p) => p.data.translationKey === post.data.translationKey && postLang(p) !== postLang(post));
}

export function readingTime(text = '') {
  const words = text.replace(/```[\s\S]*?```/g, ' ').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export const formatDate = (date: Date, lang: Lang) =>
  new Intl.DateTimeFormat(locales[lang], { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);

export const tagSlug = (tag: string) =>
  tag.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
