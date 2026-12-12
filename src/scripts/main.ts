const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const $ = <T extends Element = HTMLElement>(sel: string, ctx: ParentNode = document) => ctx.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, ctx: ParentNode = document) => [...ctx.querySelectorAll<T>(sel)];

/* ---------- Theme ---------- */
const themeButton = $<HTMLButtonElement>('[data-theme-toggle]');
const syncThemeButton = () => {
  if (!themeButton) return;
  const dark = root.dataset.theme === 'dark';
  themeButton.setAttribute('aria-label', (dark ? themeButton.dataset.labelLight : themeButton.dataset.labelDark) ?? '');
  themeButton.setAttribute('aria-pressed', String(dark));
};
syncThemeButton();

themeButton?.addEventListener('click', (event) => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  const apply = () => {
    root.dataset.theme = next;
    try { localStorage.setItem('portfolio-theme', next); } catch { /* storage unavailable */ }
    syncThemeButton();
  };
  if (!document.startViewTransition || reducedMotion.matches) return apply();
  const { clientX: x, clientY: y } = event;
  root.style.setProperty('--vt-x', `${x || innerWidth - 60}px`);
  root.style.setProperty('--vt-y', `${y || 40}px`);
  document.startViewTransition(apply);
});

matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  let stored: string | null = null;
  try { stored = localStorage.getItem('portfolio-theme'); } catch { /* noop */ }
  if (!stored) {
    root.dataset.theme = e.matches ? 'dark' : 'light';
    syncThemeButton();
  }
});

/* ---------- Header state ---------- */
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

/* ---------- Mobile menu ---------- */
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

/* ---------- Language switch keeps the current section ---------- */
$$<HTMLAnchorElement>('[data-lang-link]').forEach((link) => {
  link.addEventListener('click', () => {
    const map = JSON.parse(link.dataset.hashMap || '{}') as Record<string, string>;
    const hash = (location.hash || `#${activeSection ?? ''}`).slice(1);
    if (map[hash]) link.hash = map[hash];
  });
});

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
// La última sección puede no alcanzar el centro de la pantalla: se activa al llegar al final.
addEventListener('scroll', () => {
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) setActive(spyTargets.at(-1)?.id ?? null);
  else if (scrollY < innerHeight * 0.5) setActive(null);
}, { passive: true });
if ('IntersectionObserver' in window && spyTargets.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  spyTargets.forEach((el) => spy.observe(el));
}

/* ---------- Count-up numbers ---------- */
const formatter = (decimals: number) =>
  new Intl.NumberFormat(root.lang === 'en' ? 'en-US' : 'es-MX', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
const countUp = (el: HTMLElement) => {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target) || reducedMotion.matches) return;
  const decimals = Number(el.dataset.decimals || 0);
  const suffix = el.dataset.suffix ?? '';
  const fmt = formatter(decimals);
  const final = el.textContent;
  const duration = 1400;
  const start = performance.now();
  el.style.minWidth = `${el.offsetWidth}px`;
  const step = (now: number) => {
    // rAF puede entregar un timestamp anterior a `start`: se acota a [0, 1].
    const p = Math.min(Math.max((now - start) / duration, 0), 1);
    const eased = 1 - Math.pow(1 - p, 4);
    el.textContent = fmt.format(target * eased) + suffix;
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = final;
  };
  requestAnimationFrame(step);
};

/* ---------- Reveal on scroll ---------- */
const revealEls = $$('[data-reveal]');
const counters = $$('[data-count]');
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
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
  );
  revealEls.forEach((el) => io.observe(el));
  counters.filter((c) => !c.closest('[data-reveal]')).forEach((el) => io.observe(el));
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
    dialog.showModal();
  });
});
dialog?.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close();
});
dialog?.addEventListener('close', () => lastTrigger?.focus());

/* ---------- Copy email ---------- */
const toast = $('[data-toast]');
let toastTimer: number | undefined;
const showToast = (msg: string) => {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
};
$$<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.dataset.copy ?? '';
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const range = document.createRange();
      const target = $('.copy-email', btn);
      if (!target) return;
      range.selectNodeContents(target);
      getSelection()?.removeAllRanges();
      getSelection()?.addRange(range);
      document.execCommand('copy');
    }
    btn.classList.add('is-copied');
    showToast(btn.dataset.copied ?? '');
    setTimeout(() => btn.classList.remove('is-copied'), 2600);
  });
});
