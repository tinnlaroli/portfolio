/**
 * Eventos de analítica (GoatCounter). Solo hace algo si el script de GoatCounter
 * está cargado, es decir, si `site.analytics.goatcounter` tiene un código.
 * Registra clics en lo que más interesa: CV, WhatsApp, correo, redes y demos.
 */
type GoatCounter = { count: (opts: { path: string; title?: string; event?: boolean }) => void };

const classify = (a: HTMLAnchorElement): string | null => {
  const href = a.getAttribute('href') ?? '';
  if (href.endsWith('.pdf')) return 'cv-descarga';
  if (href.startsWith('https://wa.me/')) return 'whatsapp';
  if (href.startsWith('mailto:')) return 'correo';
  if (a.dataset.track) return a.dataset.track;
  try {
    const url = new URL(href, location.href);
    if (url.origin === location.origin) return null;
    return `salida-${url.hostname.replace(/^www\./, '')}`;
  } catch {
    return null;
  }
};

export function initAnalytics() {
  document.addEventListener(
    'click',
    (e) => {
      const gc = (window as unknown as { goatcounter?: GoatCounter }).goatcounter;
      if (!gc?.count) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a) return;
      const name = classify(a);
      if (name) gc.count({ path: name, title: a.textContent?.trim().slice(0, 60) || name, event: true });
    },
    { capture: true },
  );
}
