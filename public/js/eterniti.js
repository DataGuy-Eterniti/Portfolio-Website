// The Eterniti chat window. Asks the AI first; if that is off or busy, answers
// from the site's own content. The conversation is never stored.
import { createSearch, best } from './search.js';

const base = new URL('..', import.meta.url);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const css = el('link', { rel: 'stylesheet', href: new URL('eterniti.css', base).href });
const styled = new Promise((ok) => { css.onload = css.onerror = ok; });
document.head.append(css);
const [data] = await Promise.all([fetch(new URL('eterniti.json', base)).then((r) => { if (!r.ok) throw new Error('no data'); return r.json(); }), styled]);
const search = createSearch(data.entries);
const wa = document.querySelector('.wa');
const whatsapp = wa.href;

const turns = [];
let opener, busy = false;
const log = el('div', { className: 'chat-log', tabIndex: 0 });
log.setAttribute('role', 'log');
log.setAttribute('aria-label', 'Conversation with Eterniti');
const input = el('input', { type: 'text', id: 'chat-q', maxLength: 400, autocomplete: 'off', placeholder: 'Ask about Elijah’s work' });
const send = el('button', { type: 'submit', className: 'chat-send', textContent: 'Send' });
const close = el('button', { type: 'button', className: 'chat-close', textContent: 'Close' });
const form = el('form', { className: 'chat-form' }, el('label', { htmlFor: 'chat-q', className: 'sr', textContent: 'Your question' }), input, send);
const box = el('section', { className: 'chat', hidden: true },
  el('div', { className: 'chat-head' }, el('div', {}, el('h2', { id: 'chat-title', textContent: 'Eterniti' }), el('p', { textContent: 'Elijah’s AI assistant' })), close),
  log, form, el('p', { className: 'chat-note', textContent: data.notice }));
box.setAttribute('role', 'dialog');
box.setAttribute('aria-labelledby', 'chat-title');
document.body.append(box);

function say(who, text, links = []) {
  const m = el('div', { className: `chat-msg ${who}` }, el('span', { className: 'sr', textContent: who === 'me' ? 'You: ' : 'Eterniti: ' }), el('p', { textContent: text }));
  if (links.length) m.append(el('p', { className: 'chat-links' }, ...links.map(([label, href, out]) => el('a', { textContent: label, href, ...(out && { target: '_blank', rel: 'noopener' }) }))));
  log.append(m);
  log.scrollTop = who === 'me' ? log.scrollHeight : m.offsetTop - 12;
  return m;
}
const contact = [['WhatsApp', whatsapp, true], ['All contact details', '#contact']];

async function answer(question) {
  if (busy || !question.trim()) return;
  busy = true; send.disabled = true;
  log.querySelector('.chat-try')?.remove();
  say('me', question);
  turns.push({ role: 'user', content: question });
  const wait = el('p', { className: 'chat-wait', textContent: 'Thinking…' });
  log.append(wait); log.scrollTop = log.scrollHeight;
  let text = null;
  try {
    const res = await fetch('/api/eterniti', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: turns.slice(-4) }), signal: AbortSignal.timeout(11000) });
    if (res.ok) text = (await res.json()).reply;
  } catch { /* offline, busy or not set up: use the built-in answer */ }
  wait.remove();
  const entry = best(search, data.entries, question);
  const links = entry && !['/', '/#contact'].includes(entry.url) ? [[`See: ${entry.title}`, new URL(entry.url.slice(1), base).href]] : contact;
  say('bot', text ?? entry?.text ?? data.unknown, links);
  turns.push({ role: 'assistant', content: text ?? entry?.text ?? data.unknown });
  busy = false; send.disabled = false;
}

form.addEventListener('submit', (e) => { e.preventDefault(); const q = input.value; if (busy || !q.trim()) return; input.value = ''; answer(q); });
const show = (on) => { box.hidden = !on; opener.hidden = wa.hidden = on; };
const shut = () => { show(false); opener.focus(); };
close.addEventListener('click', shut);
box.addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); });
// Following a link on the same page should reveal what it points at.
log.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a && a.target !== '_blank' && a.pathname === location.pathname) show(false); });

say('bot', data.greeting);
log.append(el('div', { className: 'chat-try' }, ...data.suggestions.map((q) => { const b = el('button', { type: 'button', textContent: q }); b.addEventListener('click', () => { input.focus(); answer(q); }); return b; })));

export function open(from) { opener = from; show(true); input.focus(); }
