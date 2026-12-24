import { esc } from './helpers.mjs';
import { icons, helix } from './icons.mjs';
import { person } from '../../content/profile.mjs';

const whatsapp = `https://wa.me/${person.phone.replace(/\D/g, '')}?text=${encodeURIComponent(person.whatsapp)}`;
const nav = [['work', 'Work'], ['research', 'Research'], ['about', 'About']];

export function layout({ title, description, section = '', path, body, siteUrl, jsonld, noindex }) {
  const abs = (p) => new URL(p.replace(/^\//, ''), siteUrl).href;
  const seo = siteUrl && !noindex
    ? `<link rel="canonical" href="${abs(path)}"><meta property="og:url" content="${abs(path)}"><meta property="og:image" content="${abs('/img/og.jpg')}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${person.name}, ${person.role}"><meta name="twitter:card" content="summary_large_image">`
    : '<meta name="twitter:card" content="summary">';
  return `<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; media-src 'self'; style-src 'self'; script-src 'self'; connect-src 'self'; font-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${person.fullName}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#17380a">
<meta property="og:type" content="website"><meta property="og:site_name" content="${person.name}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
${seo}
<link rel="icon" href="~/favicon.svg" type="image/svg+xml">
<link rel="preload" href="~/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="~/fonts/big-shoulders-display-900-latin.woff2" as="font" type="font/woff2" crossorigin>
<script src="~/js/theme.js"></script>
<link rel="stylesheet" href="~/site.css">
<script src="~/js/site.js" defer></script>${path === '/' ? '\n<script src="~/js/motion.js" defer></script>' : ''}
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="bar-top">
<a class="name" href="~/"${path === '/' ? ' aria-current="page"' : ''}><svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#76b900"/><path d="M9 6h15v5H14.5v3H22v4.6h-7.5V21H24v5H9z" fill="#10200a"/></svg><span>${person.name}</span></a>
<nav aria-label="Main">${nav.map(([k, l]) => `<a href="~/${k}/"${section === k ? ` aria-current="${path === `/${k}/` ? 'page' : 'true'}"` : ''}>${l}</a>`).join('')}<a href="${person.cv}" download>CV<span class="sr"> (PDF download)</span></a></nav>
<a class="cta" href="#contact">Contact me</a>
</div></header>
<main id="main" tabindex="-1">${body}</main>
<footer class="foot stage" id="contact" tabindex="-1">
<div class="foot-cols"><div><h2>Write to me</h2><p><a class="mail" href="mailto:${person.email}">${person.email}</a></p></div><div><h2>Call me</h2><p><a class="mail" href="tel:${person.phone.replaceAll(' ', '')}">${person.phone}</a></p></div><div><h2>Open to</h2><p>Research and engineering work in AI safety, evaluation and computational biology.</p></div></div>
<div class="foot-main"><ul class="social">${Object.entries(person.links).map(([l, h]) => `<li><a href="${h}" target="_blank" rel="noopener">${icons[l]}<span class="sr">${l} (opens in a new tab)</span></a></li>`).join('')}<li><a href="${whatsapp}" target="_blank" rel="noopener">${icons.WhatsApp}<span class="sr">WhatsApp (opens in a new tab)</span></a></li><li><a href="mailto:${person.email}">${icons.mail}<span class="sr">Email</span></a></li><li><a href="tel:${person.phone.replaceAll(' ', '')}">${icons.phone}<span class="sr">Phone</span></a></li></ul>
<a class="cv" href="${person.cv}" download>${icons.download}<span>Download CV</span></a>
${helix()}
<p class="legal">${person.fullName} ©&nbsp;2026<br>${person.location}</p>
<div class="themes" role="group" aria-label="Colour theme" hidden>${['system', 'light', 'dark'].map((t) => `<button type="button" data-theme-set="${t}" aria-pressed="false">${icons[t]}<span class="sr">${t[0].toUpperCase() + t.slice(1)} theme</span></button>`).join('')}</div></div>
<div class="band-foot" aria-hidden="true"></div>
<button type="button" class="ask" data-ask hidden>Ask Eterniti</button>
<a class="wa" href="${whatsapp}" target="_blank" rel="noopener">${icons.WhatsApp}<span class="sr">Message me on WhatsApp (opens in a new tab)</span></a></footer>
</body>
</html>`;
}
