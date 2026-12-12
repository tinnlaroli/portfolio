import { $, $$ } from './dom';
import { toggleTheme, setTheme } from './theme';
import { celebrate } from './effects';

interface TerminalData {
  lang: 'es' | 'en';
  strings: {
    welcome: string; notFound: string; tryHelp: string; about: string; contactLine: string;
    gamesIntro: string; cvLine: string; themeSet: string; hire: string; opening: string;
    help: Record<string, string>;
  };
  stack: string[];
  projects: { name: string; year: string; lead: string; href: string }[];
  gaming: { platform: string; id: string; href?: string }[];
  email: string;
  socials: Record<string, string>;
  blog: string;
  cv: string;
  ids: Record<string, string>;
}

type Line = string | { html: string };

export function initTerminal() {
  const term = $('[data-terminal]');
  if (!term) return;
  const data = JSON.parse(term.dataset.terminalData || '{}') as TerminalData;
  const s = data.strings;
  const output = $('[data-terminal-output]', term)!;
  const form = $<HTMLFormElement>('[data-terminal-form]', term)!;
  const input = $<HTMLInputElement>('input', form)!;
  const history: string[] = [];
  let cursor = 0;

  const esc = (v: string) => v.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
  const link = (href: string, label: string) => `<a href="${esc(href)}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(label)}</a>`;

  const print = (lines: Line[], cls = '') => {
    lines.forEach((line) => {
      const p = document.createElement('p');
      if (cls) p.className = cls;
      if (typeof line === 'string') p.textContent = line;
      else p.innerHTML = line.html;
      output.append(p);
    });
    output.scrollTop = output.scrollHeight;
  };

  const commands: Record<string, (args: string[]) => Line[] | void> = {
    help: () => Object.entries(s.help).map(([cmd, desc]) => ({ html: `<span class="t-cmd">${cmd.padEnd(9, ' ')}</span><span class="t-muted">${esc(desc)}</span>` })),
    about: () => [s.about],
    whoami: () => [s.about],
    skills: () => [{ html: data.stack.map((t, i) => `<span class="t-tag t-c${i % 5}">${esc(t)}</span>`).join(' ') }],
    stack: () => commands.skills([]),
    projects: () =>
      data.projects.map((p) => ({ html: `<span class="t-cmd">${esc(p.name)}</span> <span class="t-muted">${p.year}</span> — ${esc(p.lead)} ${link(p.href, '↗')}` })),
    games: () => [
      s.gamesIntro,
      ...data.gaming.map((g) => ({ html: `<span class="t-cmd">${esc(g.platform)}</span> ${g.href ? link(g.href, g.id) : esc(g.id)}` })),
    ],
    contact: () => [
      { html: `${s.contactLine}: ${link(`mailto:${data.email}`, data.email)}` },
      { html: Object.entries(data.socials).map(([k, v]) => link(v, k)).join(' · ') },
    ],
    theme: (args) => {
      const mode = args[0];
      if (mode === 'light' || mode === 'dark' || mode === 'system') setTheme(mode);
      else toggleTheme();
      return [`${s.themeSet} ${document.documentElement.dataset.theme}`];
    },
    blog: () => {
      setTimeout(() => (location.href = data.blog), 400);
      return [`${s.opening} ${data.blog}…`];
    },
    cv: () => {
      const a = Object.assign(document.createElement('a'), { href: data.cv, download: '' });
      a.click();
      return [{ html: `${esc(s.cvLine)} ${link(data.cv, data.cv.split('/').pop()!)}` }];
    },
    clear: () => { output.replaceChildren(); },
    date: () => [new Date().toLocaleString(data.lang === 'es' ? 'es-MX' : 'en-US')],
    echo: (args) => [args.join(' ')],
    sudo: (args) => {
      if (args.join(' ').includes('hire')) {
        celebrate();
        return [s.hire];
      }
      return ['Nice try 😉'];
    },
    ls: () => [Object.keys(s.help).join('  ')],
  };

  const run = (raw: string) => {
    const value = raw.trim();
    print([{ html: `<span class="t-prompt-echo">$</span> ${esc(value)}` }], 't-echo');
    if (!value) return;
    history.push(value);
    cursor = history.length;
    const [name, ...args] = value.toLowerCase().split(/\s+/);
    const cmd = commands[name];
    if (!cmd) return print([{ html: `<span class="t-error">${esc(s.notFound)}</span> ${esc(name)}. ${esc(s.tryHelp)}` }]);
    const result = cmd(args);
    if (result) print(result);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    run(input.value);
    input.value = '';
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      cursor = Math.max(0, cursor - 1);
      input.value = history[cursor];
    } else if (e.key === 'ArrowDown' && history.length) {
      e.preventDefault();
      cursor = Math.min(history.length, cursor + 1);
      input.value = history[cursor] ?? '';
    } else if (e.key === 'Tab' && input.value) {
      const match = Object.keys(commands).find((c) => c.startsWith(input.value.toLowerCase()));
      if (match) {
        e.preventDefault();
        input.value = match;
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      output.replaceChildren();
    }
  });
  $('[data-terminal-body]', term)?.addEventListener('click', (e) => {
    if (!(e.target as Element).closest('a') && !getSelection()?.toString()) input.focus({ preventScroll: true });
  });
  $$<HTMLButtonElement>('[data-term-run]').forEach((btn) =>
    btn.addEventListener('click', () => {
      run(btn.dataset.termRun!);
      input.focus({ preventScroll: true });
    }),
  );
}
