import { esc, ext, figure, person as photo, picture, video } from './helpers.mjs';
import { claimedActual, trialTable } from './chart.mjs';
import * as profile from '../../content/profile.mjs';
import * as research from '../../content/research.mjs';
import { projects, areas } from '../../content/projects.mjs';

const { person } = profile;
const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
const titleLink = (p) => (p.page ? `<a href="~/work/${p.slug}/">${esc(p.title)}</a>` : esc(p.title));
const timeline = (items) => `<ol class="timeline">${items.map((e) => `<li><p class="when">${e.dates}</p><div><h3>${e.title}</h3><p class="org">${e.org}</p><p>${e.text}</p></div></li>`).join('')}</ol>`;
const chartFigure = (trials, extra) => `<figure class="hero-fig">${claimedActual(trials)}<figcaption>${extra}</figcaption></figure>`;

const row = (p) => `<li class="row" data-areas="${p.areas.join(' ')}"><div class="row-main"><h2>${titleLink(p)}</h2><p>${esc(p.summary)}</p></div><div class="row-meta"><p>${esc(p.status)}</p><p>${esc(p.date)}</p><p class="areas">${p.areas.map((a) => areas[a]).join(', ')}</p>${Object.keys(p.links).length ? `<p class="links">${Object.entries(p.links).map(([l, h]) => ext(l, h).replace('<span class="sr">', `<span class="sr"> for ${esc(p.title)}`)).join('')}</p>` : ''}</div></li>`;

export function home({ trials }) {
  const lead = bySlug['neurofusion-sz'];
  const rest = projects.filter((p) => p.featured && !['neurofusion-sz', 'neuroleak'].includes(p.slug));
  return `<section class="hero wrap"><div class="hero-text"><h1>${person.name}</h1><p class="role">${person.role}.</p><p>I build AI systems and investigate where they fail. My work covers model evaluation, safety, agents, and computational approaches to neurological disease.</p><p>I hold a First Class degree in Biochemistry from the University of Ilorin and co-founded FaceTrust AI.</p><p class="actions"><a class="btn" href="~/work/">See the work</a><a class="btn quiet" href="${person.cv}" download>Download CV</a></p></div>
<div class="hero-photo">${photo('people/portrait-green', [400, 800], 800, 1000, 'Elijah Adeniji in a green double-breasted suit, arms folded', { eager: true, sizes: '(min-width: 900px) 400px, 88vw' })}</div></section>
<section class="wrap band" aria-labelledby="sel"><div class="head"><h2 id="sel">Selected work</h2><p><a href="~/work/">All ${projects.length} projects</a></p></div>
<article class="lead evidence">${chartFigure(trials, `Two AI models built brain-scan classifiers and reported how accurate they were. Filled points claimed more than they achieved.`)}<div><h3>${titleLink(bySlug.neuroleak)}</h3><p>${bySlug.neuroleak.summary}</p><p class="meta">${bySlug.neuroleak.status}</p></div></article>
<article class="lead"><a class="plate" href="~/work/${lead.slug}/" tabindex="-1" aria-hidden="true">${picture('neurofusion-epochs', 1110, 615, '', { sizes: '(min-width: 900px) 600px, 94vw' })}</a><div><h3>${titleLink(lead)}</h3><p>${lead.summary}</p><p class="meta">${lead.status}</p></div></article>
<ul class="pairs">${rest.map((p) => `<li><h3>${titleLink(p)}</h3><p>${p.summary}</p><p class="meta">${p.status}</p></li>`).join('')}</ul></section>
<section class="wrap band" aria-labelledby="q"><div class="head"><h2 id="q">Questions I am working on</h2><p><a href="~/research/">Papers, talks and data</a></p></div>
<dl class="questions">${research.questions.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join('')}</dl></section>
<section class="venture" aria-labelledby="ft"><div class="wrap"><div><h2 id="ft">FaceTrust AI</h2><p>I am co-founder and COO of a Nigerian identity-verification company. I led our team to ₦50 million in equity-free funding from the Federal Ministry of Education, one of 45 ventures chosen from more than 30,000 applicants.</p><dl class="figures"><div><dt>Institutions</dt><dd>5</dd></div><div><dt>Faces enrolled</dt><dd>200+</dd></div><div><dt>Verifications</dt><dd>1,000+</dd></div></dl><p class="small">Company figures, December 2026. <a href="~/work/facetrust/">My role at FaceTrust AI</a></p></div>${photo('people/facetrust-portrait', [400, 800], 800, 1000, 'Elijah Adeniji in a FaceTrust AI T-shirt in front of company banners', { sizes: '(min-width: 900px) 352px, 88vw' })}</div></section>
<section class="wrap band" aria-labelledby="bg"><div class="head"><h2 id="bg">Background</h2><p><a href="~/about/">Full experience and awards</a></p></div>
<dl class="brief"><div><dt>Education</dt><dd>B.Sc. Biochemistry, First Class, CGPA 4.85/5.00. Overall Best Graduating Student in the department and the Faculty of Life Sciences, 2026.</dd></div><div><dt>Studying now</dt><dd>B.Sc. Computer Science, University of the People.</dd></div><div><dt>Recent roles</dt><dd>Hinansho, Kolekto and Codveda Technologies in AI, systems and data. Laboratory training at Bamise Hospital.</dd></div><div><dt>In the press</dt><dd>The Echo Magazine, UCJ Unilorin and Legit.ng, October to December 2026. <a href="~/about/#press">Read the coverage</a></dd></div><div><dt>Next talk</dt><dd>The African AI Compute Divide, Howard University African Studies International Conference, February 2027.</dd></div></dl></section>`;
}

export function work() {
  const count = (k) => projects.filter((p) => p.areas.includes(k)).length;
  return `<div class="wrap page"><header class="intro"><h1>Work</h1><p>Research, evaluations and systems, each labelled with the stage it has actually reached. Linked titles open a case study.</p></header>
<div class="filters" role="group" aria-label="Filter by area" data-filters hidden><button type="button" data-area="all" aria-pressed="true">All <span>${projects.length}</span></button>${Object.entries(areas).map(([k, l]) => `<button type="button" data-area="${k}" aria-pressed="false">${l} <span>${count(k)}</span></button>`).join('')}</div>
<p class="count" role="status" data-count>${projects.length} projects</p>
<ul class="rows" data-rows>${projects.map(row).join('')}</ul></div>`;
}

export function caseStudy(p, c, { trials }) {
  const withPage = projects.filter((q) => q.page);
  const next = withPage[(withPage.indexOf(p) + 1) % withPage.length];
  const main = c.chart ? `<div class="case-chart">${chartFigure(trials, 'Each point is one trial, 5 November 2026. Vertical lines show the size of each over-claim.')}${trialTable(trials)}</div>` : c.video ? video(c.video) : c.photo ? `<figure class="plate">${photo(...c.photo.slice(0, 5), { eager: true, sizes: '(min-width: 900px) 896px, 94vw' })}<figcaption>${c.photo[5]}</figcaption></figure>` : c.figure ? figure(c.figure, { eager: true }) : '';
  return `<article class="wrap page case"><header class="intro"><p class="crumb"><a href="~/work/">Work</a></p><h1>${esc(p.title)}</h1><p>${c.lede}</p></header>
<dl class="facts">${Object.entries({ Status: p.status, Date: p.date, ...c.facts }).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
${main}<div class="prose">${c.sections.map(([h, b]) => `<section><h2>${h}</h2>${b}</section>`).join('')}</div>
${c.demo ? `<section class="demo"><h2>Demo</h2>${video(c.demo)}</section>` : ''}
${(c.figures || []).map((f) => figure(f)).join('')}
<div class="prose"><section class="limits"><h2>Limits</h2><ul>${c.limits.map((l) => `<li>${l}</li>`).join('')}</ul></section>
<section><h2>Sources</h2><ul class="sources">${Object.entries(c.links).map(([l, h]) => `<li>${ext(l, h)}</li>`).join('')}</ul></section></div>
<p class="next">Next: <a href="~/work/${next.slug}/">${esc(next.title)}</a></p></article>`;
}

export function researchPage() {
  const entry = (t, m) => `<li><h3>${t}</h3><p>${m}</p></li>`;
  return `<div class="wrap page"><header class="intro"><h1>Research</h1><p>My long-term aim is to study the biochemistry of schizophrenia and related disorders with computational methods that hold up. That is why so much of my work is about evaluation.</p></header>
<section class="part" aria-labelledby="r1"><h2 id="r1">Questions</h2><dl class="questions">${research.questions.map(([q, a, s]) => `<div><dt>${q}</dt><dd>${a} <span class="see">See ${s.map((k) => titleLink(bySlug[k])).join(', ')}.</span></dd></div>`).join('')}</dl></section>
<section class="part" aria-labelledby="r2"><h2 id="r2">Manuscripts</h2><div><p class="hint">Neither has been published yet.</p><ul class="entries">${research.manuscripts.map((m) => entry(...m)).join('')}</ul></div></section>
<section class="part" aria-labelledby="r3"><h2 id="r3">Technical writing</h2><ul class="entries">${research.writing.map(([t, m, u]) => entry(ext(t, u), m)).join('')}</ul></section>
<section class="part" aria-labelledby="r4"><h2 id="r4">Conferences</h2><ul class="entries">${research.talks.map(([t, v, s]) => entry(t, `${v}. ${s}.`)).join('')}${entry('Stanford AIMI Symposium', 'Virtual attendance scholarship, 2024, 2025 and 2026.')}</ul></section>
<section class="part" aria-labelledby="r6"><h2 id="r6">Speaking</h2><ul class="entries">${research.appearances.map((a) => entry(...a)).join('')}</ul></section>
<section class="part" aria-labelledby="r5"><h2 id="r5">Open data and models</h2><ul class="entries">${research.artifacts.map(([t, d, k, u]) => entry(ext(t, u), `${k}. ${d}.`)).join('')}</ul></section></div>`;
}

export function about() {
  const p = profile;
  return `<div class="wrap page"><header class="intro bio"><div><h1>About</h1><p>I trained as a biochemist and taught myself to build AI systems. The two meet in one habit: build the thing, then try hard to break it.</p><p>I care most about models used in science and medicine, and about people in places where AI arrives faster than its safeguards. I am from Ilorin, Nigeria, and work online as ${person.brand}.</p><p class="actions"><a class="btn" href="${person.cv}" download>Download CV</a></p></div>
<img class="portrait" src="~/img/portrait-640.webp" srcset="~/img/portrait-320.webp 320w, ~/img/portrait-640.webp 518w" sizes="(min-width: 760px) 300px, 60vw" width="518" height="622" alt="Elijah Adeniji in a grey suit and blue tie"></header>
<section class="part" aria-labelledby="a1"><h2 id="a1">Education</h2><div>${timeline(p.education)}<div class="gallery two"><figure>${photo('people/graduation', [400, 800], 800, 1340, 'Elijah Adeniji seated in a green suit beside a University of Ilorin graduation gown and cap', { sizes: '(min-width: 640px) 290px, 90vw' })}<figcaption>Graduation, University of Ilorin, 2026.</figcaption></figure><figure>${photo('people/graduation-friends', [400, 770], 770, 700, 'Four graduates in suits and University of Ilorin sashes, with Elijah Adeniji on the right', { sizes: '(min-width: 640px) 480px, 90vw' })}<figcaption>With close friends at graduation. I am on the right.</figcaption></figure></div></div></section>
<section class="part" aria-labelledby="a2"><h2 id="a2">Experience</h2>${timeline(p.experience)}</section>
<section class="part" aria-labelledby="a3"><h2 id="a3">Honours and awards</h2><div><ol class="ledger">${p.honours.map(([d, t, n, f]) => `<li><span class="when">${d}</span><div><h3>${t}</h3><p>${n}${f ? `. <a href="~/img/certificates/${f}.webp">Certificate<span class="sr"> for ${t}</span></a>` : ''}</p></div></li>`).join('')}</ol><div class="gallery">${p.recognition.map(([n, w, h, alt, cap]) => `<figure>${photo(`recognition/${n}`, [400, 900], w, h, alt, { sizes: '(min-width: 640px) 260px, 60vw' })}<figcaption>${cap}</figcaption></figure>`).join('')}</div></div></section>
<section class="part" aria-labelledby="press"><h2 id="press">In the press</h2><div class="press"><ul class="entries">${p.press.map(([t, m, links]) => `<li><h3>${t}</h3><p>${m}</p><p class="links">${links.map(([l, u]) => ext(l, u).replace('<span class="sr">', `<span class="sr">: ${esc(t)}`)).join('')}</p></li>`).join('')}</ul><figure>${photo('recognition/echo-cover', [400, 900], 900, 1125, 'The Echo magazine cover with a black-and-white portrait of Elijah Adeniji', { sizes: '(min-width: 640px) 240px, 60vw' })}<figcaption>Cover by The Echo Magazine.</figcaption></figure></div></section>
<section class="part" aria-labelledby="a4"><h2 id="a4">Leadership</h2><ol class="ledger">${p.leadership.map(([d, t]) => `<li><span class="when">${d}</span><p>${t}</p></li>`).join('')}</ol></section>
<section class="part" aria-labelledby="a5"><h2 id="a5">Toolkit</h2><dl class="brief">${p.toolkit.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>
<section class="part" aria-labelledby="a6"><h2 id="a6">Courses and certificates</h2><div class="certs">${p.certificates.map(([g, list]) => `<details${g === 'AI and agents' ? ' open' : ''}><summary>${g} <span>${list.length}</span></summary><ul class="ledger">${list.map(([f, t, o, d]) => `<li><span class="when">${d ?? 'Undated'}</span><p><a href="~/img/certificates/${f}.webp">${t}</a><br>${o}</p></li>`).join('')}</ul></details>`).join('')}</div></section></div>`;
}

export const notFound = () => `<div class="wrap page"><header class="intro"><h1>Page not found</h1><p>That address does not exist here. Try the <a href="~/work/">work index</a> or go back to the <a href="~/">home page</a>.</p></header></div>`;
