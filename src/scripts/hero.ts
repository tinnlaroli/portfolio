import { $, $$, finePointer, reducedMotion, root } from './dom';

/** Pantalla de carga: se muestra en cada carga y se va cuando la página terminó (mín. 1.5 s, máx. 3.5 s). */
export function initIntro() {
  const intro = $('[data-intro]');
  if (!intro || !root.classList.contains('intro-on')) {
    intro?.remove();
    return;
  }
  const count = $('[data-intro-count]', intro);
  const minTime = 1500;
  const start = performance.now();
  let loaded = document.readyState === 'complete';
  let done = false;

  const finish = () => {
    if (done) return;
    done = true;
    if (count) count.textContent = '100';
    root.classList.add('intro-done');
    setTimeout(() => {
      root.classList.remove('intro-on', 'intro-done');
      intro.remove();
    }, 900);
  };
  const tick = (now: number) => {
    if (done) return;
    const elapsed = now - start;
    // Avanza hasta 90 % solo; el último tramo llega cuando la página cargó.
    const p = Math.min(elapsed / minTime, 1);
    const shown = loaded ? p : Math.min(p, 0.9);
    if (count) count.textContent = String(Math.round((1 - Math.pow(1 - shown, 3)) * 100));
    if ((loaded && p >= 1) || elapsed > 3500) setTimeout(finish, 180);
    else requestAnimationFrame(tick);
  };
  addEventListener('load', () => (loaded = true), { once: true });
  requestAnimationFrame(tick);
  $('[data-intro-skip]', intro)?.addEventListener('click', finish);
  addEventListener('keydown', finish, { once: true });
  intro.addEventListener('pointerdown', finish, { once: true });
}

/** Foco de luz que sigue al cursor en el hero y en tarjetas con [data-spotlight]. */
function initSpotlight() {
  const targets = $$('[data-hero], [data-spotlight]');
  targets.forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

/** Inclinación 3D suave del retrato. */
function initTilt() {
  $$('[data-tilt], [data-tilt-soft]').forEach((el) => {
    let frame = 0;
    const k = el.hasAttribute('data-tilt-soft') ? 0.45 : 1;
    el.addEventListener('pointermove', (e) => {
      if (!finePointer.matches || reducedMotion.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--rx', `${(-y * 10 * k).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${(x * 12 * k).toFixed(2)}deg`);
        el.style.setProperty('--gx', `${(x + 0.5) * 100}%`);
        el.style.setProperty('--gy', `${(y + 0.5) * 100}%`);
      });
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });
}

/** Botones que se acercan ligeramente al cursor. */
function initMagnetic() {
  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      if (!finePointer.matches || reducedMotion.matches) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.translate = `${x * 0.18}px ${y * 0.3}px`;
    });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });
}

/** Palabra rotativa del titular. */
function initRotator() {
  const rotator = $('[data-rotator]');
  if (!rotator) return;
  const words = $$('.rotator-word', rotator);
  // El ancho sigue a la palabra activa para que no quede un hueco.
  const fit = (w: HTMLElement) => rotator.style.setProperty('--rotator-w', `${w.scrollWidth}px`);
  fit(words[0]);
  document.fonts?.ready.then(() => fit(words.find((w) => w.classList.contains('is-active')) ?? words[0]));
  if (reducedMotion.matches || words.length < 2) return;
  let i = 0;
  const wait = root.classList.contains('intro-on') ? 3600 : 2600;
  setTimeout(function next() {
    if (!document.hidden) {
      words[i].classList.remove('is-active');
      words[i].classList.add('is-leaving');
      const prev = words[i];
      setTimeout(() => prev.classList.remove('is-leaving'), 700);
      i = (i + 1) % words.length;
      words[i].classList.add('is-active');
      fit(words[i]);
    }
    setTimeout(next, 2400);
  }, wait);
}

/** El botón de contacto alterna entre WhatsApp y correo. */
function initContactSwap() {
  const btn = $<HTMLAnchorElement>('[data-contact-swap]');
  if (!btn || reducedMotion.matches) return;
  let paused = false;
  btn.addEventListener('pointerenter', () => (paused = true));
  btn.addEventListener('pointerleave', () => (paused = false));
  btn.addEventListener('focus', () => (paused = true));
  btn.addEventListener('blur', () => (paused = false));
  const set = (state: 'wa' | 'mail') => {
    btn.dataset.state = state;
    btn.href = btn.dataset[state === 'wa' ? 'waHref' : 'mailHref']!;
    btn.setAttribute('aria-label', btn.dataset[state === 'wa' ? 'waLabel' : 'mailLabel']!);
    if (state === 'wa') { btn.target = '_blank'; } else { btn.removeAttribute('target'); }
  };
  const start = root.classList.contains('intro-on') ? 5200 : 3800;
  setTimeout(function tick() {
    if (!paused && !document.hidden) set(btn.dataset.state === 'wa' ? 'mail' : 'wa');
    setTimeout(tick, 3200);
  }, start);
}

export function initHero() {
  initContactSwap();
  initSpotlight();
  initTilt();
  initMagnetic();
  initRotator();
}
