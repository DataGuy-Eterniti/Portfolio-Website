export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** External links open in a new tab and say so to screen readers. */
export const ext = (label, href, cls = '') =>
  `<a${cls ? ` class="${cls}"` : ''} href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}<span class="arrow" aria-hidden="true">↗</span><span class="sr"> (opens in a new tab)</span></a>`;

/** Responsive figure. Source images keep their original pixel ratio. */
export const picture = (name, w, h, alt, { eager = false, sizes = '(min-width: 900px) 820px, 94vw' } = {}) => {
  const big = Math.min(1280, w);
  return `<img src="~/img/work/${name}-1280.webp" srcset="~/img/work/${name}-640.webp 640w, ~/img/work/${name}-1280.webp ${big}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
};

export const figure = ([name, w, h, alt, caption], opts) =>
  `<figure class="plate">${picture(name, w, h, alt, opts)}<figcaption>${caption}</figcaption></figure>`;
