# tinnlaroli — portafolio personal

Portafolio de Martín Lara Olivares, construido con [Astro](https://astro.build). Presenta proyectos de software, datos y turismo inteligente, trayectoria, formación y contacto.

- Español en `/` e inglés en `/en/`: páginas estáticas indexables con `hreflang`.
- SEO: canonical, Open Graph y Twitter Card por idioma, JSON-LD (`Person`, `ProfilePage`, `WebSite`), `sitemap.xml` y `robots.txt`.
- Imágenes optimizadas con `astro:assets` (AVIF/WebP responsivas) y fuentes autoalojadas con la Fonts API de Astro.
- Tema claro/oscuro, animaciones que respetan `prefers-reduced-motion`, navegación accesible por teclado.

## Estructura

```
src/
  i18n/content.ts      Todo el texto (es/en), enlaces y datos del sitio
  components/          Secciones de la página (Hero, Projects, About, ...)
  layouts/BaseLayout   <head>, SEO y datos estructurados
  scripts/main.ts      Interacciones (tema, menú, scrollspy, contadores, lightbox)
  styles/global.css    Tokens de diseño y estilos
  assets/images/       Imágenes fuente (Astro genera las versiones optimizadas)
scripts/generate-assets.mjs   Favicon, iconos e imágenes Open Graph
```

Para editar textos, proyectos o trayectoria basta con modificar `src/i18n/content.ts`.

## Desarrollo local

```bash
npm ci
npm run dev        # servidor de desarrollo
npm run check      # verificación de tipos
npm run build      # compilación estática en dist/
npm run preview    # sirve dist/ localmente
```

Si cambias el retrato o el texto de la tarjeta para redes, regenera los recursos con `npm run assets:generate`.

## Despliegue

El workflow de GitHub Actions compila y publica `dist/` en GitHub Pages al actualizar `main`. El dominio personalizado es `tinnlaroli.dev` (`public/CNAME`).

## Blog

Los artículos viven en `src/content/blog/es/` y `src/content/blog/en/` como archivos `.md`. El nombre del archivo es la URL (`mi-post.md` → `/blog/mi-post/`).

```md
---
title: Título del artículo
description: Resumen corto (máx. 200 caracteres), se usa en la lista, SEO y RSS.
date: 2026-12-12
tags: [astro, web]
accent: purple          # pink | purple | cyan | green | orange
translationKey: mi-post # igual en la versión en inglés para enlazarlas
draft: false            # true = solo visible en `npm run dev`
---

Contenido en Markdown. Los `##` y `###` forman el índice lateral.
```

El sitemap, el RSS (`/blog/rss.xml`, `/en/blog/rss.xml`) y el contador de lectura se generan solos.

## Gaming

Los IDs de juego están en `site.gaming` dentro de `src/i18n/content.ts`. Se muestran en "Sobre mí", el pie, la paleta (Ctrl+K) y el comando `games` de la terminal.
