// Drives an installed Edge or Chrome over the DevTools protocol.
// Checks every page for overflow, console errors and axe violations in both
// themes, then exercises the filter, theme toggle, chart and keyboard path.
// SHOTS=<dir> also saves screenshots. Pass paths to check only those pages
// (the interaction checks run when / is among them, the chat checks with /about/),
// e.g. node scripts/browser-check.mjs / /work/
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { serve } from './serve.mjs';
import { projects } from '../content/projects.mjs';

const exe = [process.env.BROWSER_PATH, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && existsSync(p));
if (!exe) { console.error('No Chromium browser found. Set BROWSER_PATH.'); process.exit(1); }

const axe = await readFile(new URL('../node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
const shots = process.env.SHOTS;
if (shots) await mkdir(shots, { recursive: true });
const server = await serve(0);
const base = `http://localhost:${server.address().port}`;
const profileDir = await mkdtemp(join(tmpdir(), 'portfolio-check-'));
const browser = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profileDir}`, '--no-first-run', '--disable-extensions', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const wsUrl = await new Promise((ok, no) => {
  let buf = '';
  const timer = setTimeout(() => no(new Error('browser did not start')), 20000);
  browser.stderr.on('data', (d) => { buf += d; const m = buf.match(/ws:\/\/\S+/); if (m) { clearTimeout(timer); ok(m[0]); } });
});
const ws = new WebSocket(wsUrl);
await new Promise((ok) => ws.addEventListener('open', ok, { once: true }));
let id = 0;
const waiting = new Map(), handlers = new Map();
ws.addEventListener('message', ({ data }) => {
  const m = JSON.parse(data);
  if (m.id) { const w = waiting.get(m.id); waiting.delete(m.id); m.error ? w.no(new Error(m.error.message)) : w.ok(m.result); }
  else handlers.get(m.sessionId)?.(m);
});
const send = (method, params = {}, sessionId) => new Promise((ok, no) => { waiting.set(++id, { ok, no }); setTimeout(() => no(new Error(`${method} did not answer in 45 s`)), 45000).unref(); ws.send(JSON.stringify({ id, method, params, sessionId })); });

const problems = [];
let checks = 0;
const expect = (ok, msg) => { checks++; if (!ok) problems.push(msg); };

async function openTab() {
  // A separate context per tab keeps localStorage from leaking between checks.
  const { browserContextId } = await send('Target.createBrowserContext');
  const { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const cdp = (m, p) => send(m, p, sessionId);
  const tab = { errors: [], cdp };
  let loaded;
  handlers.set(sessionId, (m) => {
    if (m.method === 'Page.loadEventFired') loaded?.();
    if (m.method === 'Runtime.exceptionThrown') tab.errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') tab.errors.push(`${m.params.entry.text} ${m.params.entry.url ?? ''}`);
  });
  await Promise.all(['Page', 'Runtime', 'Log'].map((d) => cdp(`${d}.enable`)));
  tab.eval = async (expression) => {
    const r = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  tab.size = (width, height = 900) => cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
  tab.scheme = (v) => cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: v }] });
  tab.goto = async (path) => {
    // A load event can go missing when several browsers run at once: try twice, then fail.
    for (let attempt = 1; ; attempt++) {
      const load = new Promise((ok) => { loaded = () => ok(true); });
      await cdp('Page.navigate', { url: base + path });
      if (await Promise.race([load, sleep(12000, false, { ref: false })])) break;
      if (attempt === 2) throw new Error(`${path} did not finish loading`);
    }
    await tab.eval('document.fonts.ready.then(() => 1)');
  };
  tab.key = async (key, code = key, vk = 0) => { for (const type of ['keyDown', 'keyUp']) await cdp('Input.dispatchKeyEvent', { type, key, code, windowsVirtualKeyCode: vk, ...(key === 'Enter' && type === 'keyDown' && { text: '\r' }) }); };
  tab.shot = async (name, full = false) => { if (!shots) return; const { data } = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: full }); await writeFile(join(shots, `${name}.png`), Buffer.from(data, 'base64')); };
  return tab;
}

const only = process.argv.slice(2);
const paths = ['/', '/work/', '/research/', '/about/', '/404.html', ...projects.filter((p) => p.page).map((p) => `/work/${p.slug}/`)].filter((p) => !only.length || only.includes(p));

async function checkChat(tab) {
  await tab.size(1280); await tab.goto('/about/');
  // The assistant. Without a key the function answers null, so this checks the built-in replies.
  const said = (n) => tab.eval(`new Promise((ok) => { const t = Date.now(); (function look() { const m = document.querySelectorAll('.chat-msg.bot'); if (m.length > ${n} || Date.now() - t > 14000) ok(m[m.length - 1]?.textContent ?? ''); else setTimeout(look, 50); })(); })`);
  await tab.eval(`document.querySelector('[data-ask]').click()`);
  expect((await said(0)).includes('Elijah’s AI assistant'), 'chat: opens and says it is an AI');
  expect((await tab.eval('document.activeElement.id')) === 'chat-q', 'chat: focus moves to the question box');
  await tab.eval(`document.querySelector('.chat-try button').click()`);
  expect((await said(1)).includes('computational biochemist'), 'chat: a suggested question is answered');
  await tab.eval(`document.querySelector('#chat-q').value = 'What is the weather in <b>Paris</b>?'; document.querySelector('.chat-form').requestSubmit()`);
  expect((await said(2)).includes('won’t guess'), 'chat: says so when it does not know');
  expect(await tab.eval(`!document.querySelector('.chat-msg b') && !!document.querySelector('.chat a[href^="https://wa.me/"]')`), 'chat: shows text as text and offers WhatsApp');
  for (const scheme of ['light', 'dark']) for (const w of [320, 1280]) {
    await tab.size(w, 700); await tab.eval(`document.documentElement.dataset.theme = '${scheme}'`); await sleep(60);
    expect(await tab.eval(`(() => { const b = document.querySelector('.chat').getBoundingClientRect(); return b.left >= 0 && b.top >= 0 && b.right <= innerWidth && b.bottom <= innerHeight && ['.chat-close', '.chat-send', '.chat-msg.me', '.chat-note'].every((s) => document.querySelector(s).getBoundingClientRect().right <= b.right); })()`), `chat: fits at ${w}px`);
    await tab.eval(axe + ';1');
    const bad = await tab.eval(`axe.run('.chat', { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }).then((r) => r.violations.map((v) => v.id + ': ' + v.nodes[0].target).join('; '))`);
    expect(!bad, `chat axe at ${w}px (${scheme}): ${bad}`);
    await tab.shot(`chat-${w}-${scheme}`);
  }
  await tab.key('Escape', 'Escape', 27);
  expect(await tab.eval(`document.querySelector('.chat').hidden && document.activeElement.matches('[data-ask]')`), 'chat: Escape closes it and returns focus');
}

async function checkPage(tab, path) {
  const name = path === '/' ? 'home' : path.replace(/^\/|\/$|\.html/g, '').replaceAll('/', '-');
  for (const scheme of ['light', 'dark']) {
    await tab.scheme(scheme);
    for (const width of [320, 375, 768, 1024, 1440]) {
      await tab.size(width);
      if (width === 320) { await tab.goto(path); await tab.eval(`document.documentElement.dataset.theme = '${scheme}'`); }
      const over = await tab.eval('document.documentElement.scrollWidth - innerWidth');
      expect(over <= 0, `${path} overflows by ${over}px at ${width}px (${scheme})`);
      if (width === 375 || width === 1440) {
        // Lazy images need to load before a full-page capture.
        await tab.eval(`Promise.all([...document.images].map((i) => { i.loading = 'eager'; return i.decode().catch(() => { throw new Error('image failed: ' + i.src); }); })).then(() => 1)`);
        await tab.shot(`${name}-${width}-${scheme}`, true);
        await tab.eval(axe + ';1');
        const found = await tab.eval(`axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }).then((r) => r.violations.map((v) => v.id + ': ' + v.nodes.slice(0, 3).map((n) => n.target.join(' ') + ' ' + (n.any[0]?.message ?? '')).join(' | ')))`);
        expect(!found.length, `${path} axe at ${width}px (${scheme}): ${found.join('; ')}`);
      }
    }
  }
  expect(!tab.errors.length, `${path} console: ${[...new Set(tab.errors)].join('; ')}`);
  tab.errors.length = 0;
}

async function checkBehaviour(tab) {
  await tab.scheme('light'); await tab.size(1280);
  await tab.goto('/work/');
  const visible = () => tab.eval(`[...document.querySelectorAll('.row')].filter((r) => r.getClientRects().length).length`);
  expect((await visible()) === projects.length, 'filter: all projects visible at first');
  for (const area of ['safety', 'bio', 'agents', 'applied']) {
    await tab.eval(`document.querySelector('[data-area=${area}]').click()`);
    const want = projects.filter((p) => p.areas.includes(area)).length;
    expect((await visible()) === want, `filter ${area}: expected ${want}, saw ${await visible()}`);
    expect((await tab.eval(`document.querySelector('[data-count]').textContent`)).startsWith(`${want} of`), `filter ${area}: count text`);
    expect((await tab.eval('location.search')) === `?area=${area}`, `filter ${area}: URL`);
  }
  await tab.goto('/work/?area=bio');
  expect((await visible()) === projects.filter((p) => p.areas.includes('bio')).length, 'filter: shared URL applies');
  await tab.goto('/work/?area=%3Cx%3E');
  expect((await visible()) === projects.length, 'filter: unknown area falls back to all');

  await tab.goto('/');
  expect((await tab.eval('document.documentElement.dataset.theme')) === 'dark', 'theme: dark at first');
  await tab.eval(`document.querySelector('[data-theme-set=light]').click()`);
  await tab.goto('/about/');
  expect((await tab.eval('document.documentElement.dataset.theme')) === 'light', 'theme: choice persists across pages');
  expect((await tab.eval(`document.querySelector('[data-theme-set=light]').getAttribute('aria-pressed')`)) === 'true', 'theme: toggle state');

  await tab.goto('/');
  await tab.key('Tab', 'Tab', 9);
  expect((await tab.eval('document.activeElement.className')) === 'skip', 'keyboard: skip link is first');
  await tab.key('Enter', 'Enter', 13);
  await sleep(100);
  expect((await tab.eval('document.activeElement.id')) === 'main', 'keyboard: skip link moves focus to main');

  // The opening screen must stay readable on short and wide windows.
  await tab.goto('/'); await sleep(2300);
  for (const [w, h] of [[1280, 540], [1196, 585], [1280, 620], [1366, 660], [1024, 700], [900, 800], [1440, 900], [1920, 940], [2560, 1300], [390, 844], [320, 640]]) {
    await tab.size(w, h); await sleep(80);
    const hits = await tab.eval(`(() => { const box = (s) => document.querySelector('.hero ' + s).getBoundingClientRect(); const parts = ['.giant', '.hero-left', '.hero-right', '.hero-bar'].map((s) => [s, box(s)]); parts.push(['h1', box('h1')]); const out = []; parts.forEach(([a, p], i) => parts.slice(i + 1).forEach(([b, q]) => { if (p.left < q.right - 1 && q.left < p.right - 1 && p.top < q.bottom - 1 && q.top < p.bottom - 1) out.push(a + ' over ' + b); })); return out.join(', '); })()`);
    expect(!hits, `hero at ${w}x${h}: ${hits}`);
    const gap = await tab.eval(`document.querySelector('.giant').getBoundingClientRect().top - document.querySelector('.top').getBoundingClientRect().bottom`);
    expect(gap >= 30, `hero at ${w}x${h}: title is ${gap}px below the header`);
  }
  await tab.size(1280);
  // Home page motion.
  const pos = (sel) => tab.eval(`document.querySelector('${sel}').style.transform`);
  const see = (sel) => tab.eval(`document.querySelector('${sel}').scrollIntoView({ block: 'center', behavior: 'instant' })`);
  for (const [box, item] of [['[data-field]', '.field li'], ['[data-pile]', '.shot']]) {
    await see(box === '[data-pile]' ? '.pile' : '.field'); await sleep(400);
    const a = await pos(item); await sleep(300);
    expect(a !== (await pos(item)), `${box}: moves`);
    await tab.eval(`document.querySelector('${box} [data-pause]').click()`); await sleep(100);
    const b = await pos(item); await sleep(300);
    expect(b === (await pos(item)), `${box}: pause stops it`);
    const [k, n] = await tab.eval(`(() => { const s = document.querySelector('${box}'), b = s.querySelectorAll('[data-pick]')[2]; b.click(); return [b.dataset.pick, [...s.querySelectorAll('${item}')].filter((i) => !i.hidden).length]; })()`);
    expect(n === (await tab.eval(`[...document.querySelectorAll('${box} ${item}')].filter((i) => i.dataset.areas.split(' ').includes('${k}')).length`)) && n > 0, `${box}: filter`);
    await tab.eval(`document.querySelector('${box} [data-pick=all]').click()`);
  }
  await tab.shot('pile');
  await tab.eval(`document.querySelector('.shot > a').click()`);
  expect(await tab.eval(`document.querySelector('dialog').open && document.querySelector('dialog h2').textContent.length > 0`), 'pile: a card opens its summary');
  await tab.shot('dossier');
  await tab.key('Escape', 'Escape', 27); await sleep(100);
  expect(!(await tab.eval(`document.querySelector('dialog').open`)), 'pile: Escape closes the summary');
  await see('.papers');
  await tab.eval(`document.querySelector('[data-next]').click()`);
  expect((await tab.eval(`document.querySelector('[data-pos]').textContent`)).startsWith('2 /'), 'deck: next');
  await tab.eval(`document.querySelector('.paper:not([inert]) .front [data-flip]').click()`); await sleep(900);
  expect(await tab.eval(`!!document.activeElement.closest('.flipped .back')`), 'deck: turning a card moves focus to its back');
  await tab.shot('deck-back');
  await tab.cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await tab.goto('/');
  expect(await tab.eval(`!document.querySelector('.field.live, .pile.live') && document.querySelector('.player').classList.contains('paused')`), 'reduced motion: nothing moves on its own');
  await tab.cdp('Emulation.setEmulatedMedia', { features: [] });
  await tab.goto('/');

  const at = await tab.eval(`(() => { const p = document.querySelector('.chart .overclaim'); p.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = p.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  await tab.cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: at[0], y: at[1] });
  await sleep(100);
  expect(/Claimed 0\.\d\d, achieved/.test(await tab.eval(`document.querySelector('.tip:not([hidden])')?.textContent ?? ''`)), 'chart: readout appears on hover');
  await tab.shot('chart-hover');
  expect(!tab.errors.length, `behaviour console: ${tab.errors.join('; ')}`);

  await tab.cdp('Emulation.setScriptExecutionDisabled', { value: true });
  await tab.cdp('Page.navigate', { url: `${base}/work/` });
  await sleep(500);
  const { root } = await tab.cdp('DOM.getDocument', { depth: 0 });
  const { nodeIds } = await tab.cdp('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '.row:not([hidden])' });
  expect(nodeIds.length === projects.length, 'no JavaScript: all projects are listed');
}

const started = performance.now();
try {
  const queue = [...paths];
  const worker = async () => { const tab = await openTab(); for (let p; (p = queue.shift()); ) await checkPage(tab, p).catch((e) => problems.push(`${p}: ${e.message}`)); };
  await Promise.all([...Array.from({ length: 4 }, worker), ...(paths.includes('/') ? [openTab().then(checkBehaviour).catch((e) => problems.push(`behaviour: ${e.message}`))] : []), ...(paths.includes('/about/') ? [openTab().then(checkChat).catch((e) => problems.push(`chat: ${e.message}`))] : [])]);
} finally {
  await send('Browser.close').catch(() => {});
  await Promise.race([new Promise((ok) => browser.once('exit', ok)), sleep(3000)]);
  server.close();
  await rm(profileDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
}
console.log(`${checks} checks over ${paths.length} pages in ${((performance.now() - started) / 1000).toFixed(1)} s, ${problems.length} problem(s)`);
problems.forEach((p) => console.log(`  ✗ ${p}`));
process.exit(problems.length ? 1 : 0);
