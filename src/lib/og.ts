/**
 * Imágenes para compartir (Open Graph) generadas al compilar con satori + resvg.
 * Se usan en los artículos del blog y en las páginas de proyecto.
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const require = createRequire(join(process.cwd(), 'package.json'));
const font = (pkg: string, file: string) => readFileSync(require.resolve(`${pkg}/files/${file}`));

const fonts = [
  { name: 'Bricolage', data: font('@fontsource/bricolage-grotesque', 'bricolage-grotesque-latin-800-normal.woff'), weight: 800 as const, style: 'normal' as const },
  { name: 'Bricolage', data: font('@fontsource/bricolage-grotesque', 'bricolage-grotesque-latin-700-normal.woff'), weight: 700 as const, style: 'normal' as const },
  { name: 'Mono', data: font('@fontsource/geist-mono', 'geist-mono-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
  { name: 'Mono', data: font('@fontsource/geist-mono', 'geist-mono-latin-500-normal.woff'), weight: 500 as const, style: 'normal' as const },
];

const logo = `data:image/png;base64,${readFileSync(join(process.cwd(), 'public', 'icon-512.png')).toString('base64')}`;

export const accents = {
  pink: '#bc8cff',
  purple: '#58a6ff',
  cyan: '#39c5cf',
  green: '#3fb950',
  orange: '#d29922',
} as const;
export type Accent = keyof typeof accents;

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node => ({
  type,
  props: { style: { display: 'flex', ...style }, children, ...extra },
});

export interface OgCard {
  kicker: string;
  title: string;
  description?: string;
  meta: string[];
  accent: Accent;
}

export async function renderOg({ kicker, title, description, meta, accent }: OgCard) {
  const c = accents[accent];
  const titleSize = title.length > 70 ? 54 : title.length > 48 ? 62 : 72;
  const tree = h(
    'div',
    {
      width: 1200,
      height: 630,
      boxSizing: 'border-box',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '64px 72px',
      background: '#0d1117',
      backgroundImage: `radial-gradient(circle at 88% 12%, ${c}33 0%, transparent 42%), linear-gradient(#ffffff0a 1px, transparent 1px), linear-gradient(90deg, #ffffff0a 1px, transparent 1px)`,
      backgroundSize: '100% 100%, 48px 48px, 48px 48px',
      color: '#e6edf3',
      fontFamily: 'Bricolage',
    },
    [
      h('div', { alignItems: 'center', justifyContent: 'space-between' }, [
        h('div', { alignItems: 'center', gap: 18 }, [
          { type: 'img', props: { src: logo, width: 64, height: 64, style: { borderRadius: 14 } } },
          h('div', { fontSize: 30, fontWeight: 800, letterSpacing: -0.5 }, [
            h('span', {}, 'tinnlaroli'),
            h('span', { color: c }, '.dev'),
          ]),
        ]),
        h('div', { fontFamily: 'Mono', fontSize: 22, fontWeight: 500, color: c, border: `2px solid ${c}66`, borderRadius: 999, padding: '8px 20px' }, kicker),
      ]),
      h('div', { flexDirection: 'column', gap: 22 }, [
        h('div', { width: 96, height: 8, borderRadius: 8, background: c }),
        h('div', { fontSize: titleSize, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 1040 }, title),
        description ? h('div', { fontFamily: 'Mono', fontSize: 24, color: '#9198a1', lineHeight: 1.45, maxWidth: 980 }, description) : null,
      ].filter(Boolean)),
      h('div', { alignItems: 'center', justifyContent: 'space-between', fontFamily: 'Mono', fontSize: 22, color: '#9198a1' }, [
        h('div', { color: '#e6edf3', fontWeight: 500 }, 'Martín Lara Olivares · @tinnlaroli'),
        h('div', { gap: 14 }, meta.flatMap((m, i) => (i ? [h('span', { color: '#3d444d' }, '·'), h('span', {}, m)] : [h('span', {}, m)]))),
      ]),
    ],
  );
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}

/** Recorta la descripción para que quepa en dos o tres líneas. */
export const clip = (text: string, max = 130) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:·]$/, '')}…`;
};
