// Turns the site's own content into the facts Eterniti may use.
import { answers, projectWords } from '../../content/assistant.mjs';
import * as profile from '../../content/profile.mjs';
import * as research from '../../content/research.mjs';
import { projects, areas, hardware } from '../../content/projects.mjs';

const strip = (html) => html.replace(/<[^>]+>/g, '').trim();
/** Spells a table out row by row, so a figure keeps its row and column name. */
const spell = (table) => {
  const cells = (row) => [...row.matchAll(/<t[hd][^>]*>(.*?)<\/t[hd]>/gs)].map((m) => strip(m[1]));
  const [head, ...rows] = [...table.matchAll(/<tr[^>]*>(.*?)<\/tr>/gs)].map((m) => cells(m[1]));
  return ` ${rows.map(([name, ...values]) => `${name}: ${values.map((v, i) => `${head[i + 1]} ${v}`).join(', ')}.`).join(' ')} `;
};
export const plain = (html) => String(html).replace(/<table.*?<\/table>/gs, spell).replace(/<\/(p|li|tr|h\d|td|th)>/g, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const keep = (e) => ({ ...e, text: plain(e.text), ...(e.detail && { detail: plain(e.detail) }) });

/** `text` is a finished answer. `detail` is extra context for the model only. `studies` maps slug to case study. */
export function knowledge(studies = {}) {
  const list = answers.map(([id, title, keys, text, url]) => ({ id, title, keys, text, url }));
  for (const p of projects) {
    const s = studies[p.slug];
    if (p.slug === 'facetrust') { list.find((e) => e.id === 'facetrust').detail = detail(s); continue; }
    list.push({ id: `work-${p.slug}`, title: p.title, keys: `${p.slug} ${projectWords[p.slug] ?? ''} ${p.areas.map((a) => areas[a]).join(' ')}`, text: `${p.title}: ${/\b(I|my|me)\b/i.test(p.summary) ? `in Elijah’s words, “${p.summary}”` : p.summary} Status: ${p.status}, ${p.date}.`, url: p.page ? `/work/${p.slug}/` : '/work/', detail: detail(s) });
  }
  const add = (id, title, keys, rows, url) => list.push({ id, title, keys, text: rows.join(' '), url, context: true });
  add('all-experience', 'Every role', '', profile.experience.map((e) => `${e.title}, ${e.org} (${e.dates}): ${e.text}`), '/about/');
  add('all-honours', 'Every honour', '', profile.honours.map(([d, t, n]) => `${t} (${d}): ${n}.`), '/about/');
  add('all-education', 'Education in full', 'thesis supervisor', profile.education.map((e) => `${e.title}, ${e.org} (${e.dates}): ${e.text}`), '/about/');
  add('all-leadership', 'Leadership', 'leader leadership volunteer', profile.leadership.map(([d, t]) => `${t} (${d}).`), '/about/');
  add('all-toolkit', 'Toolkit in full', '', profile.toolkit.map(([k, v]) => `${k}: ${v}.`), '/about/');
  add('all-press', 'Press coverage', '', profile.press.map(([t, m]) => `${t}. ${m}.`), '/about/');
  add('all-papers', 'Papers and talks', '', [...research.manuscripts, ...research.writing, ...research.talks, ...research.appearances].map((r) => `${r.filter((x) => !/^https?:/.test(x)).join('. ')}.`), '/research/');
  add('all-questions', 'Research questions', '', research.questions.map(([q, t]) => `${q} ${t}`), '/research/');
  add('all-hardware', 'GPU results', '', hardware.map(([h, s, , w, r]) => `${h} (${s}): ${w}. ${r}.`), '/#gpu');
  add('all-certificates', 'Every certificate', '', profile.certificates.map(([g, l]) => `${g}: ${l.map(([, t, o, d]) => `${t}, ${o}${d ? `, ${d}` : ''}`).join('; ')}.`), '/about/#certificates');
  return list.map(keep);
}

const detail = (s) => s && [s.lede, ...Object.entries(s.facts).map(([k, v]) => `${k}: ${v}.`), `Limits: ${s.limits.join(' ')}`, ...s.sections.map(([h, b]) => `${h}: ${b}`)].join(' ');

/** What the browser needs to answer on its own. */
export const forBrowser = (list) => list.filter((e) => !e.context).map(({ id, title, keys, text, url }) => ({ id, title, keys, text, url }));
