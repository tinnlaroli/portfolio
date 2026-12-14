import { $, $$, copyText, reducedMotion, root, toast } from './dom';
import { initTheme } from './theme';
import { initHero, initIntro } from './hero';
import { initAnalytics } from './analytics';
import { initTerminal } from './terminal';
import { initPalette } from './palette';
import { initBlog } from './blog';
import { initKonami } from './effects';

initIntro();
initTheme();

/* ---------- Header ---------- */
const header = $('[data-header]');
let ticking = false;
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    header?.classList.toggle('is-scrolled', scrollY > 24);
    ticking = false;
  });
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Menú móvil ---------- */
const menuButton = $<HTMLButtonElement>('[data-menu-toggle]');
const nav = $('[data-nav]');
const setMenu = (open: boolean, focusButton = false) => {
  if (!menuButton || !nav) return;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', (open ? menuButton.dataset.labelClose : menuButton.dataset.labelOpen) ?? '');
  nav.classList.toggle('is-open', open);
  header?.classList.toggle('menu-open', open);
  if (open) $('a', nav)?.focus();
  else if (focusButton) menuButton.focus();
};
menuButton?.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
nav?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav?.classList.contains('is-open')) setMenu(false, true);
});
document.addEventListener('click', (e) => {
  if (nav?.classList.contains('is-open') && !header?.contains(e.target as Node)) setMenu(false);
});
matchMedia('(min-width: 761px)').addEventListener('change', (e) => e.matches && setMenu(false));

/* ---------- Scrollspy ---------- */
let activeSection: string | null = null;
const navLinks = $$<HTMLAnchorElement>('[data-nav-link]');
const spyTargets = navLinks
  .map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))))
  .filter((el): el is HTMLElement => !!el);
const setActive = (id: string | null) => {
  activeSection = id;
  navLinks.forEach((a) => {
    const on = !!id && a.hash === `#${id}`;
    a.classList.toggle('is-active', on);
    if (on) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
};
if (spyTargets.length) {
  addEventListener('scroll', () => {
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) setActive(spyTargets.at(-1)?.id ?? null);
    else if (scrollY < innerHeight * 0.5) setActive(null);
  }, { passive: true });
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
    { rootMargin: '-45% 0px -50% 0px' },
  );
  spyTargets.forEach((el) => spy.observe(el));
}

/* ---------- El cambio de idioma conserva la sección ---------- */
$$<HTMLAnchorElement>('[data-lang-link]').forEach((link) => {
  link.addEventListener('click', () => {
    if (!link.dataset.hashMap) return;
    const map = JSON.parse(link.dataset.hashMap) as Record<string, string>;
    const hash = (location.hash || `#${activeSection ?? ''}`).slice(1);
    if (map[hash]) link.hash = map[hash];
  });
});

/* ---------- Contadores ---------- */
/** Espera a que la pantalla de carga se vaya, para que el conteo se vea. */
const afterIntro = (fn: () => void) => {
  if (!root.classList.contains('intro-on') || root.classList.contains('intro-done')) return fn();
  const mo = new MutationObserver(() => {
    if (!root.classList.contains('intro-on') || root.classList.contains('intro-done')) {
      mo.disconnect();
      setTimeout(fn, 250);
    }
  });
  mo.observe(root, { attributes: true, attributeFilter: ['class'] });
};

const countUp = (el: HTMLElement) => {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target) || reducedMotion.matches || el.dataset.counted) return;
  el.dataset.counted = '1';
  const decimals = Number(el.dataset.decimals || 0);
  const suffix = el.dataset.suffix ?? '';
  const fmt = new Intl.NumberFormat('en-US', { // igual que el texto final (9.74, 1,121)
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const final = el.textContent;
  el.style.minWidth = `${el.offsetWidth}px`;
  if (getComputedStyle(el).display === 'inline') el.style.display = 'inline-block';
  el.textContent = fmt.format(0) + suffix;
  // Números chicos suben de uno en uno, con un pequeño salto en cada paso.
  const small = decimals === 0 && target <= 12;
  const duration = small ? 350 + target * 230 : 1600;
  let last = '';
  afterIntro(() => {
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(Math.max((now - start) / duration, 0), 1);
      const eased = small ? p : 1 - Math.pow(1 - p, 4);
      const value = small ? Math.round(target * eased) : target * eased;
      const text = fmt.format(value) + suffix;
      if (text !== last) {
        el.textContent = text;
        if (small) {
          el.classList.remove('count-tick');
          void el.offsetWidth;
          el.classList.add('count-tick');
        }
        last = text;
      }
      if (p < 1) requestAnimationFrame(step);
      else {
        el.textContent = final;
        el.classList.add('count-done');
      }
    };
    requestAnimationFrame(step);
  });
};

/* ---------- Aparición al hacer scroll ---------- */
// Listas que aparecen en cascada: cada hijo recibe su retraso.
const staggerEls = $$('.tag-row, .decision-list, .project-post-list, .project-stats, .skill-cloud, .terminal-hints, .contact-socials, .gamer-tags, .blog-topics, .article-tags, .education-list, .cert-list, .interest-tags, .contact-row, .footer-top, .lang-meter, .footer-socials');
staggerEls.forEach((list) => {
  list.setAttribute('data-stagger', '');
  Array.from(list.children).forEach((child, i) => (child as HTMLElement).style.setProperty('--i', String(i)));
});
const revealEls = [...$$('[data-reveal]'), ...staggerEls, ...$$('[data-drop]')];
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        el.classList.add('is-visible');
        $$('[data-count]', el).forEach(countUp);
        if (el.matches('[data-count]')) countUp(el);
        obs.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  );
  revealEls.forEach((el) => io.observe(el));
  $$('[data-count]').filter((c) => !c.closest('[data-reveal]')).forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

/* ---------- Lightbox ---------- */
const dialog = $<HTMLDialogElement>('[data-lightbox-dialog]');
const dialogImg = $<HTMLImageElement>('[data-lightbox-img]');
const dialogCaption = $('[data-lightbox-caption]');
let lastTrigger: HTMLElement | null = null;
$$<HTMLButtonElement>('[data-lightbox]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!dialog || !dialogImg || !dialogCaption) return;
    lastTrigger = btn;
    dialogImg.src = btn.dataset.lightbox!;
    dialogImg.alt = btn.dataset.alt ?? '';
    dialogCaption.textContent = btn.dataset.caption ?? '';
    dialog.classList.toggle('is-invert', !!btn.closest('.shot-invert'));
    dialog.showModal();
  });
});
dialog?.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
dialog?.addEventListener('close', () => lastTrigger?.focus());

/* ---------- Copiar al portapapeles ---------- */
$$<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    if (!(await copyText(btn.dataset.copy ?? ''))) return;
    btn.classList.add('is-copied');
    toast(btn.dataset.copied ?? '');
    setTimeout(() => btn.classList.remove('is-copied'), 2600);
  });
});

initHero();
initAnalytics();
initTerminal();
initPalette();
initBlog();
initKonami();
