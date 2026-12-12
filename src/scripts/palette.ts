import { $, $$, copyText, isMac, toast } from './dom';
import { toggleTheme } from './theme';

export function initPalette() {
  const dialog = $<HTMLDialogElement>('[data-palette]');
  // Muestra ⌘ en Mac y Ctrl en el resto.
  $$('[data-mod-key]').forEach((k) => (k.textContent = isMac ? '⌘' : 'Ctrl'));
  if (!dialog) return;

  const input = $<HTMLInputElement>('[data-palette-input]', dialog)!;
  const items = $$<HTMLAnchorElement>('[data-palette-item]', dialog);
  const empty = $('[data-palette-empty]', dialog);
  let visible = items;
  let active = 0;

  const highlight = (i: number) => {
    active = (i + visible.length) % Math.max(visible.length, 1);
    items.forEach((it) => it.setAttribute('aria-selected', 'false'));
    const el = visible[active];
    if (el) {
      el.setAttribute('aria-selected', 'true');
      el.scrollIntoView({ block: 'nearest' });
      input.setAttribute('aria-activedescendant', (el.id ||= `palette-item-${items.indexOf(el)}`));
    }
  };

  const filter = () => {
    const q = input.value.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    visible = items.filter((it) => {
      const match = !q || (it.dataset.keywords ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').includes(q);
      it.hidden = !match;
      return match;
    });
    $$('.palette-group', dialog).forEach((g) => (g.hidden = !$$('[data-palette-item]', g).some((it) => !it.hidden)));
    if (empty) empty.hidden = visible.length > 0;
    highlight(0);
  };

  const open = () => {
    if (dialog.open) return;
    input.value = '';
    filter();
    dialog.showModal();
    input.focus();
  };
  const close = () => dialog.open && dialog.close();

  const runItem = async (item: HTMLAnchorElement, e?: Event) => {
    const action = item.dataset.action;
    if (!action) {
      close();
      return;
    }
    e?.preventDefault();
    close();
    if (action === 'theme') toggleTheme();
    if (action === 'copy-email') {
      const email = item.dataset.value ?? '';
      if (await copyText(email)) toast(item.dataset.done ?? email);
    }
  };

  addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      dialog.open ? close() : open();
    }
  });
  $$('[data-palette-open]').forEach((b) => b.addEventListener('click', open));
  input.addEventListener('input', filter);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); highlight(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); highlight(active - 1); }
    else if (e.key === 'Enter' && visible[active]) {
      e.preventDefault();
      const item = visible[active];
      if (item.dataset.action) runItem(item);
      else { close(); item.click(); }
    }
  });
  items.forEach((item) => {
    item.addEventListener('click', (e) => runItem(item, e));
    item.addEventListener('pointermove', () => {
      const i = visible.indexOf(item);
      if (i !== active) highlight(i);
    });
  });
  dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
}
