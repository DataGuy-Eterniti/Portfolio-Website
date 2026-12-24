// Brand marks from Simple Icons (CC0), kept in one cached file. The others are drawn for this site.
const brand = (id) => `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="~/img/brands.svg#${id}"/></svg>`;
const line = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" d="${d}"/></svg>`;
export const icons = {
  GitHub: brand('github'),
  'Hugging Face': brand('hugging-face'),
  LinkedIn: brand('linkedin'),
  WhatsApp: brand('whatsapp'),
  mail: line('M3 5h18v14H3zM3 6l9 7 9-7'),
  phone: line('M5 3h4l2 5-2.5 1.8a12 12 0 0 0 5.7 5.7L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z'),
  download: line('M12 4v11m-5-5 5 5 5-5M4 20h16'),
  system: line('M3 5h18v11H3zM8 20h8M12 16v4'),
  light: line('M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5'),
  dark: line('M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z'),
};

// Footer artwork: a DNA helix in pixels. The pattern repeats every PERIOD
// columns, so moving it one period in whole steps loops without a seam.
const PERIOD = 18, COLS = 54, MID = 6, SWING = 5;
export function helix() {
  const cells = { a: [], b: [], r: [] };
  for (let x = 0; x < COLS + PERIOD; x++) {
    const s = Math.sin((x / PERIOD) * 2 * Math.PI) * SWING;
    const a = Math.round(MID + s), b = Math.round(MID - s);
    if (x % 3 === 1) for (let y = Math.min(a, b) + 2; y < Math.max(a, b) - 1; y++) cells.r.push([x, y]);
    cells.b.push([x, b], [x, b + 1]);
    cells.a.push([x, a], [x, a + 1]);
  }
  const d = (list) => list.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join('');
  return `<svg class="helix" viewBox="0 0 ${COLS} 13" shape-rendering="crispEdges" aria-hidden="true" data-helix><g><path class="hr" d="${d(cells.r)}"/><path class="hb" d="${d(cells.b)}"/><path class="ha" d="${d(cells.a)}"/></g></svg>`;
}
