import { esc, ext } from './helpers.mjs';
import { person } from '../../content/profile.mjs';

const nav = [['work', 'Work'], ['research', 'Research'], ['about', 'About']];

export function layout({ title, description, section = '', path, body, siteUrl, jsonld, noindex }) {
  const abs = (p) => new URL(p.replace(/^\//, ''), siteUrl).href;
  const seo = siteUrl && !noindex
    ? `<link rel="canonical" href="${abs(path)}"><meta property="og:url" content="${abs(path)}"><meta property="og:image" content="${abs('/img/og.png')}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${person.name}, ${person.role}"><meta name="twitter:card" content="summary_large_image">`
    : '<meta name="twitter:card" content="summary">';
  return `<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; media-src 'self'; style-src 'self'; script-src 'self'; font-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${person.fullName}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#000000">
<meta property="og:type" content="website"><meta property="og:site_name" content="${person.name}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
${seo}
<link rel="icon" href="~/favicon.svg" type="image/svg+xml">
<link rel="preload" href="~/fonts/schibsted-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="~/fonts/big-shoulders-display-900-latin.woff2" as="font" type="font/woff2" crossorigin>
<script src="~/js/theme.js"></script>
<link rel="stylesheet" href="~/site.css">
<script src="~/js/site.js" defer></script>${path === '/' ? '\n<script src="~/js/motion.js" defer></script>' : ''}
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
<a class="name" href="~/"${path === '/' ? ' aria-current="page"' : ''}>${person.name}</a>
<nav aria-label="Main">${nav.map(([k, l]) => `<a href="~/${k}/"${section === k ? ` aria-current="${path === `/${k}/` ? 'page' : 'true'}"` : ''}>${l}</a>`).join('')}<a href="${person.cv}" download>CV<span class="sr"> (PDF download)</span></a></nav>
<button class="theme" type="button" data-theme-toggle hidden><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 2.75a7.25 7.25 0 0 1 0 14.5z" fill="currentColor"/></svg><span class="sr">Dark theme</span></button>
</div></header>
<main id="main" tabindex="-1">${body}</main>
<footer class="foot"><div class="wrap">
<div><h2 class="shout">Get in <em>touch.</em></h2><p>I am looking for research and engineering work in AI safety, evaluation and computational biology.</p><p><a class="mail" href="mailto:${person.email}">${person.email}</a><br><a class="tel" href="tel:${person.phone.replaceAll(' ', '')}">${person.phone}</a></p></div>
<ul>${Object.entries(person.links).map(([l, h]) => `<li>${ext(l, h)}</li>`).join('')}<li><a href="${person.cv}" download>Download CV (PDF)</a></li></ul>
<p class="legal">© 2026 ${person.fullName} (${person.brand}), ${person.location}</p>
</div></footer>
</body>
</html>`;
}
