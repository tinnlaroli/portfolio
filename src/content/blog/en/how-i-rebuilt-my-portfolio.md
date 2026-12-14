---
title: How I rebuilt my portfolio with Astro
description: Bilingual routes, optimized images, accessibility and a few interactive touches. What I changed and why.
date: 2026-12-12
updated: 2026-12-14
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

## Update: telling the projects better

A few weeks after publishing this I realized the portfolio looked good, but the projects fell short. They had a description and a couple of images, and nothing else. This is what I added.

### Technical decisions on every project

Each project page now has a "Why it is built this way" section: six or seven decisions with their reasoning. For example, why WELLTUR is a module inside SMARTUR rather than another app, or why every MDSystems store has its own database. I think it says more about how I work than any list of technologies.

### Demos recorded from the real system

The SMARTUR server is no longer online, so I brought everything up locally with Docker (API, database, AI engine and the Flutter app built for web) and recorded the WELLTUR demo straight from the browser using the Chrome DevTools Protocol. The KALEV panel screenshots came the same way: I rebuilt its database from the code and filled it with made-up data.

No real email or name appears in the screenshots. The test users exist only on my machine.

### Images that do not break the design

The diagrams and charts had white or cream backgrounds that looked like patches in dark mode. I removed the backgrounds with a script that flood-fills from the edges and softens the outline, and in dark mode a CSS filter inverts them so they stay readable:

```css
:root[data-theme='dark'] .shot-invert img {
  filter: invert(0.92) hue-rotate(180deg);
}
```

The `hue-rotate` is the trick: inverting also flips the colors, and rotating the hue 180 degrees brings them back close to the original.

### A share image per post

When you share a post on WhatsApp or LinkedIn a card shows up. Before, every post used the same image. Now each post generates its own at build time with [Satori](https://github.com/vercel/satori), which turns a JSX-like tree into SVG, and `resvg`, which turns that into PNG. It carries the post's title, description, date and accent color.

### Cookie-free analytics

I wanted to know which projects get visited and how often the CV is downloaded, without a cookie banner or sending data to third parties that use it for ads. I chose GoatCounter: no cookies, no personal data and open source. Besides page views, it records events like downloading the CV or opening WhatsApp.

## What's next

This blog is part of what's new. I'll write about what I learn building projects like WELLTUR and SMARTUR, and about life around the code.

If you want to try something, press <kbd>Ctrl</kbd> + <kbd>K</kbd> on any page.
