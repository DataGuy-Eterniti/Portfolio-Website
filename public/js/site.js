const root = document.documentElement;

// Theme switch in the footer. Dark until the visitor chooses something else.
const themes = document.querySelector('.themes');
const lightSystem = matchMedia('(prefers-color-scheme: light)');
let choice = 'dark';
try { choice = localStorage.getItem('eterniti-theme') ?? 'dark'; } catch {}
const paint = () => {
  root.dataset.theme = choice === 'light' || (choice === 'system' && lightSystem.matches) ? 'light' : 'dark';
  themes.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.themeSet === choice)));
};
themes.hidden = false;
paint();
themes.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  choice = b.dataset.themeSet;
  try { localStorage.setItem('eterniti-theme', choice); } catch {}
  paint();
});
lightSystem.addEventListener('change', paint);

// The footer helix turns once, for under five seconds, each time it comes into view.
const helix = document.querySelector('[data-helix]');
new IntersectionObserver(([e]) => helix.classList.toggle('run', e.isIntersecting), { threshold: 0.4 }).observe(helix);

// Project filter. The chosen area lives in the URL so it can be shared.
const filters = document.querySelector('[data-filters]');
if (filters) {
  const buttons = [...filters.querySelectorAll('button')];
  const rows = [...document.querySelectorAll('.row')];
  const count = document.querySelector('[data-count]');
  const apply = (area) => {
    if (!buttons.some((b) => b.dataset.area === area)) area = 'all';
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.area === area)));
    rows.forEach((r) => { r.hidden = area !== 'all' && !r.dataset.areas.split(' ').includes(area); });
    const n = rows.filter((r) => !r.hidden).length;
    count.textContent = area === 'all' ? `${n} projects` : `${n} of ${rows.length} projects`;
  };
  const fromUrl = () => apply(new URLSearchParams(location.search).get('area') ?? 'all');
  filters.hidden = false;
  filters.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const url = new URL(location);
    b.dataset.area === 'all' ? url.searchParams.delete('area') : url.searchParams.set('area', b.dataset.area);
    history.replaceState(null, '', url);
    apply(b.dataset.area);
  });
  fromUrl();
}

// Chart readout: snaps to the nearest trial. The same values are in the data table.
for (const chart of document.querySelectorAll('[data-chart]')) {
  const svg = chart.querySelector('svg');
  const tip = chart.querySelector('.tip');
  const pts = [...svg.querySelectorAll('.pt')];
  const clear = () => { tip.hidden = true; pts.forEach((p) => p.classList.remove('on')); };
  const show = (e) => {
    const box = chart.getBoundingClientRect();
    let best = null, dist = 40;
    for (const p of pts) {
      const r = p.getBoundingClientRect();
      const d = Math.hypot(r.x + r.width / 2 - e.clientX, r.y + r.height / 2 - e.clientY);
      if (d <= dist) { best = p; dist = d; }
    }
    clear();
    if (!best) return;
    best.classList.add('on');
    const d = best.dataset;
    const strong = document.createElement('strong');
    strong.textContent = `Claimed ${d.c}, achieved ${d.a}`;
    tip.replaceChildren(strong, `${d.t}. ${d.m}. ${d.o}.`);
    tip.hidden = false;
    const r = best.getBoundingClientRect();
    const left = r.x - box.x + 18;
    tip.style.left = `${Math.max(0, Math.min(left, box.width - tip.offsetWidth))}px`;
    tip.style.top = `${r.y - box.y + 18}px`;
  };
  svg.addEventListener('pointermove', show);
  svg.addEventListener('pointerdown', show);
  svg.addEventListener('pointerleave', clear);
}

// Eterniti, the assistant, loads only when someone asks for it.
const ask = document.querySelector('[data-ask]');
ask.hidden = false;
ask.addEventListener('click', async () => {
  ask.disabled = true;
  try { (await import('./eterniti.js')).open(ask); } catch { location.hash = 'contact'; } finally { ask.disabled = false; }
});
