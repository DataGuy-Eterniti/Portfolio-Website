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

/** Self-hosted video. Nothing downloads until the visitor presses play. */
export const video = ([src, poster, w, h, label, caption]) =>
  `<figure class="plate${h > w ? ' tall' : ''}"><video controls preload="none" playsinline width="${w}" height="${h}" poster="~/img/work/${poster}-1280.webp" aria-label="${esc(label)}"><source src="~/video/${src}.mp4" type="video/mp4"></video><figcaption>${caption}</figcaption></figure>`;

/** Photograph with two widths, [small, large]. Dimensions are those of the large file. */
export const person = (name, [small, large], w, h, alt, { eager = false, sizes, cls = '' } = {}) =>
  `<img${cls ? ` class="${cls}"` : ''} src="~/img/${name}-${large}.webp" srcset="~/img/${name}-${small}.webp ${small}w, ~/img/${name}-${large}.webp ${large}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
