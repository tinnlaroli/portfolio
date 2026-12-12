---
title: How I rebuilt my portfolio with Astro
description: Bilingual routes, optimized images, accessibility and a few interactive touches. What I changed and why.
date: 2026-12-12
tags: [Astro, Web, Accessibility]
translationKey: rebuilding-portfolio
accent: purple
---

My previous portfolio worked, but it had problems you couldn't see at first glance: English was swapped in with JavaScript (so Google never saw it), images weighed over a megabyte, and some text was 9 px — hard for almost anyone to read.

So I rebuilt it around three goals: **easy to find**, **fast to load** and **pleasant to use**.

## One language, one URL

Before, switching languages replaced text in the browser. Now each language is a static page: Spanish at `/` and English at `/en/`, linked with `hreflang` so search engines know they are the same page.

All copy lives in a single typed file, which makes it easy to keep both versions in sync:

```ts
export const content = {
  es: { hero: { titleA: 'Tecnología', titleB: 'que conecta' } },
  en: { hero: { titleA: 'Technology', titleB: 'that connects' } },
};
```

## Images and fonts

Photos now go through `astro:assets`, which generates AVIF and WebP versions in several sizes. The ExpoCiencias photo went from **1.2 MB to about 33 KB** with no visible difference.

Fonts are downloaded at build time and served from the same domain, so there's no extra render-blocking request to Google Fonts.

## Accessibility first

A few rules I followed:

- No text below 12 px.
- Touch targets of at least 44 px (Fitts's law).
- AA contrast for accent colors.
- Every animation respects `prefers-reduced-motion`.

### The detail I didn't expect

While reviewing the logo I found the pink dot in "m." was falling outside the circle. The cause: `display: grid` turned the letter and the dot into two rows. Switching to `flex` fixed it.

## What's next

This blog is part of what's new. I'll write about what I learn building projects like WELLTUR and SMARTUR, and about life around the code.

If you want to try something, press <kbd>Ctrl</kbd> + <kbd>K</kbd> on any page.
