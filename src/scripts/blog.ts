import { $, $$, copyText, storage, toast } from './dom';

/** Índice: búsqueda en vivo, filtro por tema y atajo "/". */
function initBrowser() {
  const browser = $('[data-blog-browser]');
  if (!browser) return;
  const search = $<HTMLInputElement>('[data-blog-search]', browser);
  const chips = $$<HTMLButtonElement>('[data-topic]', browser);
  const posts = $$('[data-post]', browser);
  const none = $('[data-blog-noresults]', browser);
  let topic = new URLSearchParams(location.search).get('tema') ?? new URLSearchParams(location.search).get('topic') ?? '';

  const apply = () => {
    const q = (search?.value ?? '').trim().toLowerCase();
    let shown = 0;
    posts.forEach((post) => {
      const okTopic = !topic || (post.dataset.topics ?? '').split(' ').includes(topic);
      const okText = !q || (post.dataset.search ?? '').includes(q);
      post.hidden = !(okTopic && okText);
      if (!post.hidden) shown++;
    });
    chips.forEach((c) => {
      const on = c.dataset.topic === topic;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    if (none) none.hidden = shown > 0 || posts.length === 0;
  };

  chips.forEach((chip) =>
    chip.addEventListener('click', () => {
      topic = chip.dataset.topic ?? '';
      const url = new URL(location.href);
      if (topic) url.searchParams.set('topic', topic);
      else url.searchParams.delete('topic');
      history.replaceState(null, '', url);
      apply();
    }),
  );
  search?.addEventListener('input', apply);
  addEventListener('keydown', (e) => {
    const typing = (e.target as Element).closest('input, textarea, [contenteditable]');
    if (e.key === '/' && !typing) {
      e.preventDefault();
      search?.focus();
    }
  });
  apply();
}

/** Artículo: índice activo, anclas en encabezados, copiar código y reacción. */
function initArticle() {
  const prose = $('[data-prose]');
  if (!prose) return;

  // Enlaces ancla en h2/h3.
  $$('h2[id], h3[id]', prose).forEach((h) => {
    const a = document.createElement('a');
    a.href = `#${h.id}`;
    a.className = 'heading-anchor';
    a.setAttribute('aria-label', `#${h.textContent}`);
    a.textContent = '#';
    h.append(a);
  });

  // Botón de copiar en bloques de código.
  $$('pre', prose).forEach((pre) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy';
    btn.textContent = prose.dataset.copyLabel ?? 'Copy';
    btn.addEventListener('click', async () => {
      if (await copyText(pre.querySelector('code')?.innerText ?? pre.innerText)) {
        btn.textContent = prose.dataset.copiedLabel ?? 'Copied';
        btn.classList.add('is-done');
        setTimeout(() => {
          btn.textContent = prose.dataset.copyLabel ?? 'Copy';
          btn.classList.remove('is-done');
        }, 1800);
      }
    });
    const wrap = document.createElement('div');
    wrap.className = 'code-block';
    pre.replaceWith(wrap);
    wrap.append(pre, btn);
  });

  // Índice con la sección activa.
  const links = $$<HTMLAnchorElement>('[data-toc-link]');
  if (links.length && 'IntersectionObserver' in window) {
    const map = new Map(links.map((l) => [decodeURIComponent(l.hash.slice(1)), l]));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) => l.classList.remove('is-active'));
          map.get(entry.target.id)?.classList.add('is-active');
        });
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );
    map.forEach((_, id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  // Reacción "me sirvió" (se guarda solo en este navegador).
  $$<HTMLButtonElement>('[data-react]').forEach((btn) => {
    const key = `portfolio-react:${btn.dataset.react}`;
    const sync = (on: boolean) => {
      btn.setAttribute('aria-pressed', String(on));
      btn.classList.toggle('is-on', on);
    };
    sync(storage.get(key) === '1');
    btn.addEventListener('click', () => {
      const on = btn.getAttribute('aria-pressed') !== 'true';
      if (on) storage.set(key, '1');
      else storage.remove(key);
      sync(on);
      if (on) {
        btn.classList.remove('is-burst');
        void btn.offsetWidth;
        btn.classList.add('is-burst');
        toast(btn.dataset.thanks ?? '');
      }
    });
  });
}

export function initBlog() {
  initBrowser();
  initArticle();
}
