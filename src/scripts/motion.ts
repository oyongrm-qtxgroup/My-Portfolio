// Scroll and pointer motion (docs/VOICEPRINT.md, third pass). One script for every page:
// panels rise in as they enter the screen, section headings arrive word by word, figures
// decode like a readout, cards lean toward the pointer and a soft light follows it.
//
// Nothing here moves the layout: every effect is a transform, an opacity or a colour.
// Without JavaScript, and under reduced motion, everything is simply visible and still.

const fine = matchMedia('(hover: hover) and (pointer: fine)');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;
const paused = () => root.dataset.motion === 'off';

let observer: IntersectionObserver | undefined;

/** Section headings become a row of words, so they can arrive one after another. */
function splitTitles() {
  for (const title of document.querySelectorAll<HTMLElement>('.section-title:not(.split)')) {
    let n = 0;
    for (const node of [...title.childNodes]) {
      if (node.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        for (const part of (node.textContent ?? '').split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) frag.append(' ');
          else {
            const word = document.createElement('span');
            word.className = 'word';
            word.style.setProperty('--w', String(n++));
            word.textContent = part;
            frag.append(word);
          }
        }
        node.replaceWith(frag);
      } else if (node instanceof HTMLElement) {
        node.classList.add('word');
        node.style.setProperty('--w', String(n++));
      }
    }
    title.classList.add('split');
  }
}

/** A figure's digits spin and settle from left to right. Its real value stays in the markup. */
function decode(el: HTMLElement) {
  const final = el.dataset.final ?? el.textContent ?? '';
  el.dataset.final = final;
  const chars = [...final];
  const digits = chars.filter((c) => /\d/.test(c)).length;
  if (!digits) return;
  const started = performance.now();
  const length = 700 + digits * 140;
  const tick = (now: number) => {
    const p = Math.min(1, (now - started) / length);
    let seen = 0;
    el.textContent = chars
      .map((c) => {
        if (!/\d/.test(c)) return c;
        seen++;
        return p >= seen / digits ? c : String(Math.floor(Math.random() * 10));
      })
      .join('');
    if (p < 1 && el.isConnected) requestAnimationFrame(tick);
    else el.textContent = final;
  };
  requestAnimationFrame(tick);
}

function arrive(el: Element) {
  el.classList.add('in');
  if (reduce.matches || paused()) return;
  for (const figure of el.querySelectorAll<HTMLElement>('[data-decode]')) decode(figure);
}

/** Panels wait just below their place until they enter the screen. */
function reveal() {
  observer?.disconnect();
  const items = [...document.querySelectorAll<HTMLElement>('.enter, .reveal, .split')];
  if (reduce.matches || !('IntersectionObserver' in window)) {
    for (const el of items) el.classList.add('in');
    return;
  }
  // Brothers and sisters arrive one after another.
  for (const el of items) {
    const group = [...(el.parentElement?.children ?? [])].filter((c) => c.matches('.enter, .reveal'));
    el.style.setProperty('--stagger', String(Math.max(0, group.indexOf(el)) % 4));
  }
  // What is already on screen stays put; only what is below waits.
  for (const el of items) if (el.getBoundingClientRect().top < innerHeight * 0.92) el.classList.add('in');
  root.classList.add('reveal-ready');
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        arrive(entry.target);
        observer!.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  for (const el of items) if (!el.classList.contains('in')) observer.observe(el);
}

/** Cards lean a few degrees toward the pointer. */
function tilt() {
  if (!fine.matches || reduce.matches) return;
  for (const card of document.querySelectorAll<HTMLElement>('[data-tilt]:not([data-tilt-ready])')) {
    card.dataset.tiltReady = 'true';
    card.addEventListener('pointermove', (e) => {
      if (paused()) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--rx', `${(-y * 4).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${(x * 5).toFixed(2)}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  }
}

/** A soft light trails the pointer across the page. */
let glowBound = false;
function glow() {
  const light = document.querySelector<HTMLElement>('.cursor-light');
  if (!light || glowBound || !fine.matches || reduce.matches) return;
  glowBound = true;
  let x = innerWidth / 2;
  let y = innerHeight / 3;
  let tx = x;
  let ty = y;
  let raf = 0;
  const step = () => {
    x += (tx - x) * 0.14;
    y += (ty - y) * 0.14;
    light.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(step) : 0;
  };
  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || paused()) return;
      tx = e.clientX;
      ty = e.clientY;
      light.classList.add('on');
      if (!raf) raf = requestAnimationFrame(step);
    },
    { passive: true },
  );
  document.addEventListener('pointerleave', () => light.classList.remove('on'));
  document.addEventListener('motion:change', () => paused() && light.classList.remove('on'));
}

document.addEventListener('astro:page-load', () => {
  splitTitles();
  reveal();
  tilt();
  glow();
});
