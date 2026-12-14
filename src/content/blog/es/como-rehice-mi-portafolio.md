---
title: Cómo rehice mi portafolio con Astro
description: Rutas bilingües, imágenes optimizadas, accesibilidad y algunos detalles interactivos. Lo que cambié y por qué.
date: 2026-12-12
updated: 2026-12-14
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

## Actualización: contar mejor los proyectos

Unas semanas después de publicarlo me di cuenta de que el portafolio se veía bien, pero los proyectos se quedaban cortos. Tenían una descripción y un par de imágenes, y nada más. Esto fue lo que agregué.

### Decisiones técnicas en cada proyecto

Cada página de proyecto ahora tiene una sección de "Por qué está construido así": seis o siete decisiones con su razón. Por ejemplo, por qué WELLTUR es un módulo dentro de SMARTUR y no otra app, o por qué en MDSystems cada tienda tiene su propia base de datos. Creo que dice más de cómo trabajo que cualquier lista de tecnologías.

### Demos grabadas desde el sistema real

El servidor de SMARTUR ya no está en línea, así que levanté todo en local con Docker (API, base de datos, motor de IA y la app de Flutter compilada para web) y grabé la demo de WELLTUR directo del navegador con el protocolo de depuración de Chrome. Las imágenes del panel de KALEV salieron igual: reconstruí su base de datos a partir del código y la llené con datos ficticios.

Ningún correo o nombre real aparece en las capturas. Los usuarios de prueba existen solo en mi máquina.

### Imágenes que no rompen el diseño

Los diagramas y gráficas tenían fondos blancos o crema que en modo oscuro se veían como parches. Les quité el fondo con un script que rellena desde los bordes y suaviza el contorno, y en modo oscuro se invierten con un filtro de CSS para que sigan siendo legibles:

```css
:root[data-theme='dark'] .shot-invert img {
  filter: invert(0.92) hue-rotate(180deg);
}
```

El `hue-rotate` es el truco: invertir cambia también los colores, y girar el tono 180 grados los regresa a algo parecido al original.

### Una imagen para compartir por artículo

Cuando compartes un artículo en WhatsApp o LinkedIn aparece una tarjeta. Antes todas usaban la misma imagen. Ahora cada artículo genera la suya durante la compilación con [Satori](https://github.com/vercel/satori), que convierte un árbol tipo JSX en SVG, y `resvg`, que lo pasa a PNG. Lleva el título, la descripción, la fecha y el color de acento del artículo.

### Analítica sin cookies

Quería saber qué proyectos se visitan y cuántas veces se descarga el CV, pero sin poner un banner de cookies ni mandar datos a terceros que los usen para anuncios. Elegí GoatCounter: no usa cookies, no guarda datos personales y es de código abierto. Además de las visitas, registra eventos como descargar el CV o abrir WhatsApp.

## Lo que sigue

Este blog es parte de lo nuevo. Aquí voy a escribir sobre lo que aprendo construyendo proyectos como WELLTUR y SMARTUR, y sobre la vida alrededor del código.

Si quieres probar algo, presiona <kbd>Ctrl</kbd> + <kbd>K</kbd> en cualquier página.
