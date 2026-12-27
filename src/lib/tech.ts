import {
  siCloudinary, siFastify, siTailwindcss, siAndroid, siAngular, siGoogleappsscript, siKotlin, siSqlite, siPwa, siCisco, siDatacamp, siGithub, siAstro, siDocker, siFastapi, siFlutter, siGithubactions, siLinux,
  siMercadopago, siMysql, siNodedotjs, siPandas, siPhp, siPostgresql, siPython, siReact,
  siScikitlearn, siTypescript, siUbuntu,
} from 'simple-icons';

type SimpleIcon = { path: string; hex: string };

/** Nombre visible de la tecnología → ícono de simple-icons. */
const map: Record<string, SimpleIcon> = {
  TypeScript: siTypescript, React: siReact, Astro: siAstro, Python: siPython, Flutter: siFlutter,
  'Node.js': siNodedotjs, FastAPI: siFastapi, PostgreSQL: siPostgresql, Docker: siDocker,
  'scikit-learn': siScikitlearn, Linux: siLinux, 'GitHub Actions': siGithubactions, pandas: siPandas,
  PHP: siPhp, MySQL: siMysql, 'Mercado Pago': siMercadopago, 'Ubuntu VPS': siUbuntu, Ubuntu: siUbuntu,
  Fastify: siFastify, Cloudinary: siCloudinary, 'Tailwind CSS': siTailwindcss,
  Kotlin: siKotlin, 'Google Apps Script': siGoogleappsscript,
  Android: siAndroid, Angular: siAngular, SQLite: siSqlite, PWA: siPwa, Cisco: siCisco, DataCamp: siDatacamp, GitHub: siGithub,
};

/** Colores de marca muy oscuros no se verían en modo oscuro: se usa el color del texto. */
const tooDark = (hex: string) => {
  const n = parseInt(hex, 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 70;
};

export function techIcon(name: string) {
  const icon = map[name];
  if (!icon) return null;
  return { path: icon.path, color: tooDark(icon.hex) ? 'var(--text)' : `#${icon.hex}` };
}
