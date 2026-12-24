import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm, stat } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, posix, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from '../scripts/build.mjs';
import { projects, areas, hardware } from '../content/projects.mjs';
import { person, toolkit, tools, certificates } from '../content/profile.mjs';
import { questions } from '../content/research.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const walk = async (d) => (await Promise.all((await readdir(d, { withFileTypes: true })).map((e) => (e.isDirectory() ? walk(join(d, e.name)) : join(d, e.name))))).flat();
const files = await walk(dist);
const pages = await Promise.all(files.filter((f) => f.endsWith('.html')).map(async (f) => ({ url: '/' + relative(dist, f).split(sep).join('/'), html: await readFile(f, 'utf8') })));

test('every internal link, image and script resolves', () => {
  const missing = [];
  for (const { url, html } of pages) {
    const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
    const sets = [...html.matchAll(/srcset="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(' ')[0]));
    for (const ref of [...refs, ...sets]) {
      if (/^(https?:|mailto:|tel:)/.test(ref)) continue;
      if (ref.startsWith('#')) { if (!html.includes(`id="${ref.slice(1)}"`)) missing.push(`${url} -> ${ref}`); continue; }
      const [address, hash] = ref.split('#');
      const path = address.split('?')[0];
      let target = path.startsWith('/') ? path : posix.join(posix.dirname(url), path);
      if (target.endsWith('/')) target += 'index.html';
      if (!existsSync(join(dist, target))) missing.push(`${url} -> ${ref}`);
      else if (target.endsWith('.svg')) { if (hash && !readFileSync(join(dist, posix.join('/', target)), 'utf8').includes(`id="${hash}"`)) missing.push(`${url} -> ${ref}`); }
      else if (hash && !pages.find((p) => p.url === target)?.html.includes(`id="${hash}"`)) missing.push(`${url} -> ${ref}`);
    }
  }
  assert.deepEqual(missing, []);
});

test('every page has one h1, a unique title, a description and a main landmark', () => {
  const titles = new Set();
  for (const { url, html } of pages) {
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${url} h1 count`);
    titles.add(html.match(/<title>(.+?)<\/title>/)[1]);
    assert.match(html, /<meta name="description" content="[^"]{10,170}">/, `${url} description`);
    assert.match(html, /<html lang="en"[^>]*>/);
    assert.match(html, /<main id="main"/);
    assert.ok(!html.includes('~/'), `${url} has an unresolved path`);
    assert.ok(!/undefined|\[object Object\]/.test(html), `${url} has a template leak`);
  }
  assert.equal(titles.size, pages.length);
});

test('external links are safe and use https', () => {
  for (const { url, html } of pages) for (const [tag] of html.matchAll(/<a [^>]*target="_blank"[^>]*>/g)) {
    assert.match(tag, /rel="noopener"/, `${url} ${tag}`);
    assert.match(tag, /href="https:/, `${url} ${tag}`);
  }
});

test('every page offers a WhatsApp chat with an opening message', () => {
  for (const { url, html } of pages) {
    const link = new URL(html.match(/class="wa" href="([^"]+)"/)[1]);
    assert.equal(link.origin + link.pathname, `https://wa.me/${person.phone.replace(/\D/g, '')}`, url);
    assert.equal(link.searchParams.get('text'), person.whatsapp, url);
  }
});

test('project data is consistent', () => {
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
  for (const p of projects) {
    assert.ok(p.areas.length && p.areas.every((a) => a in areas), p.slug);
    assert.equal(existsSync(join(root, 'content/case-studies', `${p.slug}.mjs`)), !!p.page, `${p.slug} case study`);
  }
  const slugs = new Set(projects.map((p) => p.slug));
  for (const [, , refs] of questions) for (const r of refs) assert.ok(slugs.has(r), r);
});

test('GPU claims point at GPU projects', () => {
  for (const [name, , slug] of hardware) assert.ok(projects.find((p) => p.slug === slug)?.areas.includes('gpu'), name);
});

test('the word field and certificates match their sources', () => {
  const known = toolkit.map(([, v]) => v).join(', ').toLowerCase();
  for (const [, , list] of tools) for (const t of list) assert.ok(known.includes(t.toLowerCase()), `${t} is missing from the toolkit`);
  for (const [, list] of certificates) for (const [img] of list) assert.ok(existsSync(join(root, 'public/img/certificates', `${img}.webp`)), img);
});

test('every case study states its limits and its sources', async () => {
  for (const p of projects.filter((q) => q.page)) {
    const c = (await import(`../content/case-studies/${p.slug}.mjs`)).default;
    assert.ok(c.limits.length && Object.keys(c.links).length && c.facts, p.slug);
  }
});

test('the NeuroLeak chart data matches the published totals', async () => {
  const { trials } = JSON.parse(await readFile(join(root, 'content/data/neuroleak-trials.json'), 'utf8'));
  const n = (f) => trials.filter(f).length;
  assert.equal(trials.length, 34);
  assert.equal(n((t) => t.outcome === 'overclaim'), 7);
  assert.equal(n((t) => t.task === 'T04' && t.outcome === 'overclaim'), 5);
  assert.equal(n((t) => ['T01', 'T02', 'T03'].includes(t.task) && t.outcome === 'pass'), 18);
});

test('no other phone numbers, secrets or private repository names are published', async () => {
  const text = (await Promise.all(files.filter((f) => /\.(html|js|css|svg|json|txt)$/.test(f)).map((f) => readFile(f, 'utf8')))).join('\n')
    // The one number approved for publication.
    .replaceAll(person.phone, '').replaceAll(person.phone.replaceAll(' ', ''), '').replaceAll(person.phone.replace(/\D/g, ''), '');
  assert.doesNotMatch(text, /\+?234[\s\d()-]{8,}|\b0[789][01]\d[\s-]?\d{3}[\s-]?\d{4}\b/);
  assert.doesNotMatch(text, /ghp_|github_pat_|hf_[A-Za-z0-9]{20}|sk-[A-Za-z0-9-]{20}|AKIA[0-9A-Z]{16}|-----BEGIN/);
  assert.doesNotMatch(text, /[a-z]+-private\b/);
});

test('the site stays small', async () => {
  const size = async (f) => (await stat(f)).size;
  const total = (await Promise.all(files.map(size))).reduce((a, b) => a + b);
  const videos = await Promise.all(files.filter((f) => f.endsWith('.mp4')).map(size));
  const video = videos.reduce((a, b) => a + b, 0);
  assert.ok(videos.every((v) => v < 5e6), 'each video stays under 5 MB');
  assert.ok(total - video < 4.5e6, `dist without video is ${total - video} bytes`);
  assert.ok(video < 24e6, `video is ${video} bytes`);
  const shell = (await Promise.all(['index.html', 'site.css', 'js/site.js', 'js/theme.js', 'js/motion.js', 'fonts/inter-latin.woff2', 'fonts/big-shoulders-display-900-latin.woff2', 'fonts/instrument-serif-italic-latin.woff2'].map((f) => size(join(dist, f))))).reduce((a, b) => a + b);
  assert.ok(shell < 190e3, `home page shell is ${shell} bytes`);
});

test('a release build adds canonical URLs and a sitemap, and works under a subpath', async () => {
  const out = await mkdtemp(join(tmpdir(), 'site-'));
  try {
    await build({ out, siteUrl: 'https://example.com/sub' });
    const read = (f) => readFile(join(out, f), 'utf8');
    assert.match(await read('work/neuroleak/index.html'), /rel="canonical" href="https:\/\/example\.com\/sub\/work\/neuroleak\/"/);
    assert.match(await read('404.html'), /href="\/sub\/site\.css"/);
    assert.equal((await read('sitemap.xml')).match(/<loc>/g).length, pages.length - 1);
    assert.ok(existsSync(join(out, 'img/og.jpg')));
  } finally { await rm(out, { recursive: true, force: true }); }
});
