---
title: Cómo rehice mi portafolio con Astro
description: Rutas bilingües, imágenes optimizadas, accesibilidad y algunos detalles interactivos. Lo que cambié y por qué.
date: 2026-12-12
tags: [Astro, Web, Accesibilidad]
translationKey: rebuilding-portfolio
accent: purple
---

Mi portafolio anterior funcionaba, pero tenía varios problemas que no se ven a simple vista: el inglés se cambiaba con JavaScript (así que Google nunca lo veía), las imágenes pesaban más de un megabyte y había textos de 9 px que casi nadie podía leer cómodamente.

Así que decidí rehacerlo pensando en tres cosas: **que se encuentre**, **que cargue rápido** y **que se sienta bien usarlo**.

## Un idioma, una URL

Antes, el cambio de idioma reemplazaba los textos en el navegador. Ahora cada idioma es una página estática: español en `/` e inglés en `/en/`, conectadas con `hreflang` para que los buscadores sepan que son la misma página.

Todo el texto vive en un solo archivo tipado, lo que hace muy fácil mantener las dos versiones sincronizadas:

```ts
export const content = {
  es: { hero: { titleA: 'Tecnología', titleB: 'que conecta' } },
  en: { hero: { titleA: 'Technology', titleB: 'that connects' } },
};
```

## Imágenes y fuentes

Las fotos pasaron por `astro:assets`, que genera versiones AVIF y WebP en varios tamaños. La foto de ExpoCiencias pasó de **1.2 MB a unos 33 KB** sin que se note la diferencia.

Las fuentes ahora se descargan durante la compilación y se sirven desde el mismo dominio, así que ya no hay una petición extra a Google Fonts que bloquee el render.

## Accesibilidad primero

Algunas reglas que seguí:

- Ningún texto por debajo de 12 px.
- Áreas táctiles de al menos 44 px (ley de Fitts).
- Contraste AA en los colores de acento.
- Todas las animaciones respetan `prefers-reduced-motion`.

### El detalle que no esperaba

Al revisar el logo descubrí que el punto rosa de "m." se salía del círculo. La causa: `display: grid` convertía la letra y el punto en dos filas. Cambiarlo a `flex` lo resolvió.

## Lo que sigue

Este blog es parte de lo nuevo. Aquí voy a escribir sobre lo que aprendo construyendo proyectos como WELLTUR y SMARTUR, y sobre la vida alrededor del código.

Si quieres probar algo, presiona <kbd>Ctrl</kbd> + <kbd>K</kbd> en cualquier página.
