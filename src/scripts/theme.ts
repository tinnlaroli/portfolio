import { $, $$, reducedMotion, root, storage } from './dom';

export type ThemeMode = 'light' | 'dark' | 'system';
const KEY = 'portfolio-theme';
const systemDark = matchMedia('(prefers-color-scheme: dark)');

const resolve = (mode: ThemeMode) => (mode === 'system' ? (systemDark.matches ? 'dark' : 'light') : mode);

function paint(mode: ThemeMode) {
  const theme = resolve(mode);
  root.dataset.theme = theme;
  root.dataset.themeMode = mode;
  const meta = $<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'dark' ? '#0f1419' : '#f8f7f3';
  $$('[data-theme-choice]').forEach((btn) => btn.setAttribute('aria-checked', String(btn.dataset.themeChoice === mode)));
}

/** Cambia el tema con una transición circular desde el punto (x, y). */
export function setTheme(mode: ThemeMode, origin?: { x: number; y: number }) {
  if (mode === 'system') storage.remove(KEY);
  else storage.set(KEY, mode);
  const changes = resolve(mode) !== root.dataset.theme;
  if (!changes || !document.startViewTransition || reducedMotion.matches) return paint(mode);
  root.style.setProperty('--vt-x', `${origin?.x ?? innerWidth - 60}px`);
  root.style.setProperty('--vt-y', `${origin?.y ?? 40}px`);
  document.startViewTransition(() => paint(mode));
}

export const toggleTheme = (origin?: { x: number; y: number }) =>
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', origin);

export function initTheme() {
  paint((root.dataset.themeMode as ThemeMode) || 'system');
  systemDark.addEventListener('change', () => {
    if ((root.dataset.themeMode || 'system') === 'system') paint('system');
  });

  const picker = $('[data-theme-picker]');
  const button = $<HTMLButtonElement>('[data-theme-button]', picker ?? document);
  const menu = $('#theme-menu');
  if (!picker || !button || !menu) return;

  const choices = $$<HTMLButtonElement>('[data-theme-choice]', menu);
  const setOpen = (open: boolean, focus = true) => {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    if (open && focus) (choices.find((c) => c.getAttribute('aria-checked') === 'true') ?? choices[0])?.focus();
  };

  button.addEventListener('click', () => setOpen(!!menu.hidden));
  choices.forEach((choice, i) => {
    choice.addEventListener('click', (e) => {
      const rect = button.getBoundingClientRect();
      setTheme(choice.dataset.themeChoice as ThemeMode, {
        x: e.clientX || rect.left + rect.width / 2,
        y: e.clientY || rect.top + rect.height / 2,
      });
      setOpen(false, false);
      button.focus();
    });
    choice.addEventListener('keydown', (e) => {
      const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (step) {
        e.preventDefault();
        choices[(i + step + choices.length) % choices.length].focus();
      }
    });
  });
  document.addEventListener('click', (e) => {
    if (!menu.hidden && !picker.contains(e.target as Node)) setOpen(false, false);
  });
  picker.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      e.stopPropagation();
      setOpen(false, false);
      button.focus();
    }
  });
}
