// Home page motion. Each section is a readable list first; this script only
// runs the moving version when the visitor has not asked for reduced motion.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mod = (a, n) => ((a % n) + n) % n;

/** Runs step(seconds) while the section is on screen and nothing holds it. */
function loop(section, step) {
  const holds = new Set(['offscreen']);
  let last = 0, frame = 0;
  const tick = (t) => { step(Math.min(0.05, (t - last) / 1000)); last = t; frame = requestAnimationFrame(tick); };
  const hold = (why, on) => {
    holds[on ? 'add' : 'delete'](why);
    section.classList.toggle('still', holds.size > 0);
    if (holds.size) { cancelAnimationFrame(frame); frame = 0; } else if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
  };
  new IntersectionObserver(([e]) => hold('offscreen', !e.isIntersecting)).observe(section);
  const button = section.querySelector('[data-pause]');
  if (button) {
    button.hidden = false;
    button.addEventListener('click', () => {
      const paused = !holds.has('button');
      hold('button', paused);
      button.querySelector('[data-label]').textContent = paused ? 'Resume' : 'Pause';
    });
  }
  return hold;
}

/** Filter buttons over items carrying data-areas. */
function pick(section, items, changed) {
  const group = section.querySelector('.filters');
  const buttons = [...group.querySelectorAll('button')];
  group.hidden = false;
  group.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    buttons.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    items.forEach((i) => { i.hidden = b.dataset.pick !== 'all' && !i.dataset.areas.split(' ').includes(b.dataset.pick); });
    changed?.(items.filter((i) => !i.hidden));
  });
}

// Opening screen: drifting atoms, bonds and ring molecules behind the title,
// and a slight shift in depth as the pointer moves.
{
  const section = document.querySelector('[data-hero]');
  const canvas = section.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const layers = [['.disc', 10], ['.giant', -9], ['.figure', 7]].map(([s, k]) => [section.querySelector(s), k]);
  let w = 0, h = 0, atoms = [], rings = [], aim = [0, 0], now = [0, 0], pointer = null;
  const random = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const fit = () => {
    const ratio = Math.min(2, devicePixelRatio);
    w = section.clientWidth; h = section.clientHeight;
    canvas.width = w * ratio; canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    atoms = Array.from({ length: Math.round(Math.min(70, (w * h) / 15000)) }, () => ({ x: random() * w, y: random() * h, vx: (random() - 0.5) * 26, vy: (random() - 0.5) * 26, r: 1.5 + random() * 2.5 }));
    rings = Array.from({ length: w < 700 ? 4 : 8 }, (_, i) => ({ x: random() * w, y: random() * h, vx: (random() - 0.5) * 14, vy: -5 - random() * 9, r: 16 + random() * 30, a: i, spin: (random() - 0.5) * 0.5 }));
  };
  const draw = (dt) => {
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    for (const p of atoms) { p.x = mod(p.x + p.vx * dt, w); p.y = mod(p.y + p.vy * dt, h); }
    atoms.forEach((p, i) => {
      for (let j = i + 1; j < atoms.length; j++) {
        const q = atoms[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) { ctx.strokeStyle = `rgba(183,238,87,${(0.42 * (1 - d / 130)).toFixed(3)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
      if (pointer) {
        const d = Math.hypot(p.x - pointer[0], p.y - pointer[1]);
        if (d < 190) { ctx.strokeStyle = `rgba(255,255,255,${(0.6 * (1 - d / 190)).toFixed(3)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(...pointer); ctx.stroke(); }
      }
      ctx.fillStyle = 'rgba(200,245,120,.75)';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
    });
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(183,238,87,.32)';
    for (const g of rings) {
      g.x = mod(g.x + g.vx * dt + 60, w + 120) - 60; g.y = mod(g.y + g.vy * dt + 60, h + 120) - 60; g.a += g.spin * dt;
      for (const k of [1, 0.72]) {
        ctx.beginPath();
        for (let i = 0; i < 6; i++) ctx.lineTo(g.x + Math.cos(g.a + (i * Math.PI) / 3) * g.r * k, g.y + Math.sin(g.a + (i * Math.PI) / 3) * g.r * k);
        ctx.closePath(); ctx.stroke();
      }
    }
    now = now.map((v, i) => v + (aim[i] - v) * Math.min(1, dt * 5));
    for (const [el, k] of layers) el.style.translate = `${(now[0] * k).toFixed(1)}px ${(now[1] * k * 0.6).toFixed(1)}px`;
  };
  fit(); draw(0);
  addEventListener('resize', () => { fit(); draw(0); });
  if (!calm) {
    loop(section, draw);
    section.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const b = section.getBoundingClientRect();
      pointer = [e.clientX - b.left, e.clientY - b.top];
      aim = [(pointer[0] / b.width - 0.5) * 2, (pointer[1] / b.height - 0.5) * 2];
    });
    section.addEventListener('pointerleave', () => { pointer = null; aim = [0, 0]; });
  }
}

// Tools: words fly from the distance towards the viewer.
{
  const section = document.querySelector('[data-field]');
  const field = section.querySelector('.field');
  const all = [...field.children];
  let words = all, travel = 0;
  const DEPTH = 16;
  const draw = () => {
    const w = field.clientWidth, h = field.clientHeight, fit = Math.min(1, w / 900);
    words.forEach((el, i) => {
      // Evenly spaced in depth; the golden angle keeps neighbours apart.
      const z = DEPTH - mod(travel + (i * DEPTH) / words.length, DEPTH) + 0.35;
      const angle = i * 2.39996, reach = 0.55 + 0.45 * ((i * 7) % 5) / 4;
      const spread = 0.24 + 0.34 / z;
      const x = Math.cos(angle) * reach * w * spread, y = Math.sin(angle) * reach * h * spread;
      const scale = (fit * 1.9) / z;
      el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      el.style.opacity = Math.max(0, Math.min(1, (4.6 - z) / 1.6, (z - 0.35) / 0.5)).toFixed(2);
      el.style.zIndex = Math.round(100 - z * 10);
    });
  };
  if (!calm) {
    field.classList.add('live');
    draw();
    addEventListener('resize', draw);
    loop(section, (dt) => { travel += dt * 0.55; draw(); });
  }
  pick(section, all, (shown) => { words = shown; if (!calm) draw(); });
}

// Work: tilted cards climb past a wall of words. A click opens a summary.
{
  const section = document.querySelector('[data-pile]');
  const pile = section.querySelector('.pile');
  const all = [...pile.querySelectorAll('.shot')];
  const tilt = [-5, 3.5, -2.5, 5, -4, 2.5], shift = [-5, 4, -2, 6, -6, 3];
  let cards = all, offset = 0, cardH = 0;
  const gap = () => cardH * 0.78;
  const size = () => { cardH = cards[0].offsetHeight; };
  const draw = () => {
    const total = Math.max(cards.length * gap(), pile.clientHeight + cardH * 1.5);
    const every = total / cards.length;
    cards.forEach((el, i) => {
      const y = mod(i * every - offset, total) - cardH * 1.2;
      const k = all.indexOf(el);
      el.style.transform = `translate(-50%, ${y.toFixed(1)}px) translateX(${shift[k % 6]}%) rotate(${tilt[k % 6]}deg)`;
      el.style.zIndex = Math.round(y + 2000);
    });
  };
  if (!calm) {
    pile.classList.add('live');
    size(); draw();
    addEventListener('resize', () => { size(); draw(); });
    const hold = loop(section, (dt) => { offset += dt * 42; draw(); });
    pile.querySelector('.shots').addEventListener('pointerover', (e) => { if (e.target.closest('.shot')) hold('hover', true); });
    pile.querySelector('.shots').addEventListener('pointerout', (e) => { if (!e.relatedTarget?.closest?.('.shot')) hold('hover', false); });
    // Keyboard: hold still and bring the focused card to the middle.
    pile.addEventListener('focusin', (e) => {
      if (!e.target.matches(':focus-visible')) return;
      hold('focus', true);
      const i = cards.indexOf(e.target.closest('.shot'));
      if (i < 0) return;
      const every = Math.max(cards.length * gap(), pile.clientHeight + cardH * 1.5) / cards.length;
      offset = i * every - cardH * 1.2 - (pile.clientHeight - cardH) / 2;
      draw();
      pile.scrollTop = 0;
      cards[i].style.zIndex = 9999;
    });
    pile.addEventListener('focusout', () => hold('focus', false));
  }
  pick(section, all, (shown) => { cards = shown; offset = 0; if (!calm) { size(); draw(); } });

  const dialog = section.querySelector('dialog');
  pile.addEventListener('click', (e) => {
    const link = e.target.closest('.shot > a');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    dialog.querySelector('[data-dossier]').replaceChildren(link.parentElement.querySelector('template').content.cloneNode(true));
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
}

// Research: a carousel whose front card turns over.
{
  const section = document.querySelector('[data-deck]');
  const deck = section.querySelector('.papers');
  const cards = [...deck.children];
  const player = section.querySelector('.player');
  const play = player.querySelector('[data-play]');
  let at = 0, playing = !calm, clock = 0;
  deck.classList.add('live');
  player.hidden = false;
  const show = () => {
    const step = Math.min(290, deck.clientWidth * 0.62);
    cards.forEach((c, i) => {
      const d = mod(i - at + 3, cards.length) - 3, far = Math.abs(d);
      c.style.transform = `translateX(${d * step * (1 - far * 0.07)}px) translateZ(${-far * 130}px) rotateY(${d * -16}deg)`;
      c.style.opacity = far > 2 ? 0 : 1;
      c.style.filter = `brightness(${1 - far * 0.32})`;
      c.style.zIndex = 10 - far;
      c.inert = d !== 0;
      if (d) c.classList.remove('flipped');
      sides(c);
    });
    const { title, status } = cards[at].dataset;
    player.querySelector('[data-now]').textContent = title;
    player.querySelector('[data-state]').textContent = status;
    player.querySelector('[data-pos]').textContent = `${at + 1} / ${cards.length}`;
  };
  const sides = (c) => {
    const back = c.classList.contains('flipped');
    c.querySelector('.front').inert = back;
    c.querySelector('.back').inert = !back;
  };
  const go = (n) => { at = mod(at + n, cards.length); clock = 0; show(); };
  const setPlaying = (on) => {
    playing = on;
    player.classList.toggle('paused', !on);
    play.querySelector('[data-label]').textContent = on ? 'Pause' : 'Play';
  };
  cards.forEach((c) => c.querySelectorAll('[data-flip]').forEach((b) => {
    b.hidden = false;
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      setPlaying(false);
      const back = c.classList.toggle('flipped');
      sides(c);
      c.querySelector(back ? '.back [data-flip]' : '.front [data-flip]').focus({ preventScroll: true });
    });
  }));
  // Side cards are inert, so a click beside the front card moves the deck.
  deck.addEventListener('click', (e) => {
    const box = cards[at].getBoundingClientRect();
    if (e.clientX < box.left) { setPlaying(false); go(-1); } else if (e.clientX > box.right) { setPlaying(false); go(1); }
  });
  player.querySelector('[data-prev]').addEventListener('click', () => { setPlaying(false); go(-1); });
  player.querySelector('[data-next]').addEventListener('click', () => { setPlaying(false); go(1); });
  play.addEventListener('click', () => setPlaying(!playing));
  const hold = loop(section, (dt) => { if (playing && (clock += dt) > 4.5) go(1); });
  deck.addEventListener('pointerenter', () => hold('hover', true));
  deck.addEventListener('pointerleave', () => hold('hover', false));
  section.addEventListener('focusin', (e) => hold('focus', e.target.matches(':focus-visible')));
  section.addEventListener('focusout', () => hold('focus', false));
  addEventListener('resize', show);
  setPlaying(playing);
  show();
}
