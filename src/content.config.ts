import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Artículos del blog.
 * Crea un archivo en `src/content/blog/es/` o `src/content/blog/en/`;
 * el nombre del archivo es la URL (p. ej. `mi-articulo.md` → /blog/mi-articulo/).
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Mismo valor en la versión es/en de un artículo para enlazarlas entre sí. */
    translationKey: z.string().optional(),
    /** Color de acento de la tarjeta. */
    accent: z.enum(['pink', 'purple', 'cyan', 'green', 'orange']).default('purple'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
