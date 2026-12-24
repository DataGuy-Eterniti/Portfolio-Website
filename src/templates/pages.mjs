import { esc, ext, figure, person as photo, picture, video } from './helpers.mjs';
import { claimedActual, trialTable } from './chart.mjs';
import * as profile from '../../content/profile.mjs';
import * as research from '../../content/research.mjs';
import { projects, areas, shots, hardware } from '../../content/projects.mjs';

const { person } = profile;
const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
const titleLink = (p) => (p.page ? `<a href="~/work/${p.slug}/">${esc(p.title)}</a>` : esc(p.title));
const timeline = (items) => `<ol class="timeline">${items.map((e) => `<li><p class="when">${e.dates}</p><div><h3>${e.title}</h3><p class="org">${e.org}</p><p>${e.text}</p></div></li>`).join('')}</ol>`;
const chartFigure = (trials, extra) => `<figure class="hero-fig">${claimedActual(trials)}<figcaption>${extra}</figcaption></figure>`;

const row = (p) => `<li class="row" data-areas="${p.areas.join(' ')}"><div class="row-main"><h2>${titleLink(p)}</h2><p>${esc(p.summary)}</p></div><div class="row-meta"><p>${esc(p.status)}</p><p>${esc(p.date)}</p><p class="areas">${p.areas.map((a) => areas[a]).join(', ')}</p>${Object.keys(p.links).length ? `<p class="links">${Object.entries(p.links).map(([l, h]) => ext(l, h).replace('<span class="sr">', `<span class="sr"> for ${esc(p.title)}`)).join('')}</p>` : ''}</div></li>`;

/** Section heading: heavy line, then a serif line in the accent colour. */
const shout = (id, big, small, aside = '') => `<header class="sec"><h2 class="shout" id="${id}">${big} <em>${small}</em></h2>${aside ? `<div class="aside">${aside}</div>` : ''}</header>`;
const chips = (label, items) => `<div class="filters" role="group" aria-label="${label}" hidden>${items.map(([k, l], i) => `<button type="button" data-pick="${k}" aria-pressed="${!i}">${l}</button>`).join('')}</div>`;
const pause = (what) => `<button class="ctl" type="button" data-pause hidden><span data-label>Pause</span> <span>${what}</span></button>`;

const card = (p) => `<li class="shot" data-areas="${p.areas.join(' ')}"><a href="~/work/${p.slug}/"><span class="shot-top"><strong>${esc(p.title)}</strong><span>${esc(p.status)}</span></span><img src="~/img/work/${shots[p.slug]}-640.webp" alt="" loading="lazy" decoding="async"></a>
<template><div class="dossier-img"><img src="~/img/work/${shots[p.slug]}-1280.webp" alt=""></div><div class="dossier-text"><h2 class="shout" id="dossier-title">${esc(p.title)}</h2><p class="serif">${esc(p.status)}, ${esc(p.date)}</p><p>${esc(p.summary)}</p><p class="tags">${p.areas.map((a) => `<span>${areas[a]}</span>`).join('')}</p><p class="actions"><a class="btn" href="~/work/${p.slug}/">Read the case study</a></p><p class="links">${Object.entries(p.links).map(([l, h]) => ext(l, h)).join('')}</p></div></template></li>`;

const paper = (d, i, all) => `<li class="paper" data-title="${esc(d.title)}" data-status="${esc(d.status)}"><div class="paper-in"><div class="front">${d.image ? `<img src="~/img/work/${d.image}-640.webp" alt="" loading="lazy" decoding="async">` : `<p class="word" aria-hidden="true">${d.word}</p>`}<div><h3>${d.title}</h3><p>${d.status}</p><button type="button" data-flip hidden>Details<span class="sr"> about ${d.title}</span></button></div></div>
<div class="back"><p class="when">${i + 1} of ${all.length}</p><p>${d.text}</p><p><a class="btn" href="${d.link[1]}">${d.link[0]}<span class="sr">: ${d.title}</span></a></p><button type="button" data-flip hidden>Turn back<span class="sr">: ${d.title}</span></button></div></div></li>`;

export function home({ trials }) {
  const piled = Object.keys(shots).map((s) => bySlug[s]);
  const rows = ['Build — Measure — Break — Repeat — ', 'Evidence — Agents — Safety — Biology — ', 'Question — Test — Report — Limit — '];
  return `<section class="hero stage" aria-label="Introduction" data-hero><canvas aria-hidden="true"></canvas><div class="disc" aria-hidden="true"></div>
<p class="giant"><span class="sr">AI engineer</span><span aria-hidden="true">${[...'AI engineer'].map((c) => (c === ' ' ? ' ' : `<i>${c}</i>`)).join('')}</span></p>
<img class="figure" src="~/img/people/cutout-suit-760.webp" srcset="~/img/people/cutout-suit-440.webp 440w, ~/img/people/cutout-suit-760.webp 760w" sizes="(min-width: 900px) 440px, 78vw" width="760" height="1299" alt="Elijah Adeniji in a green double-breasted suit, arms folded" fetchpriority="high">
<div class="nameplate"><h1>${person.name}</h1></div>
<div class="hero-left"><p class="motto">Build it. <em>Then try to</em> break it.</p><p>I build AI systems and investigate where they fail.</p></div>
<ul class="hero-right"><li><strong>Co-founder and COO</strong>FaceTrust AI</li><li><strong>Next talk, February 2027</strong>Howard University</li></ul>
<div class="hero-bar"><p class="actions"><a class="btn" href="#work">See the work</a><a class="btn quiet" href="${person.cv}" download>Download CV</a></p>${pause('motion')}</div></section>

<section class="wrap band story"><div><h2 class="shout small">The path <em>so far.</em></h2><ol class="zig">${profile.path.map(([d, t, n]) => `<li><div><p class="when">${d}</p><h3>${t}</h3><p>${n}</p></div></li>`).join('')}</ol></div>
<div class="story-text"><h2 class="shout">Trained <em>in the lab.</em></h2><p class="serif">I trained as a biochemist and taught myself to build AI systems. The two meet in one habit: build the thing, then try hard to break it.</p><p>I hold a First Class degree in Biochemistry from the University of Ilorin, where I finished as the best graduating student in the Faculty of Life Sciences. I care most about models used in science and medicine, and about people in places where AI arrives faster than its safeguards.</p>
<blockquote><p>“I keep adding to who I am through the process of learning, even if it’s the slightest of knowledge.”</p><footer>From my interview in <a href="~/about/#press">The Echo Magazine</a></footer></blockquote><p><a href="~/about/">Full experience and awards</a></p></div></section>

<section class="lime tools" aria-labelledby="tools" data-field><div class="wrap">${shout('tools', 'The toolkit', 'bench to browser.', `<p class="num">${profile.tools.flatMap((t) => t[2]).length}</p><p>tools and methods I have used in study, internships and the projects below.</p>`)}
<div class="bar">${chips('Filter tools', [['all', 'All'], ...profile.tools.map(([k, l]) => [k, l])])}${pause('motion')}</div></div>
<ul class="field">${profile.tools.flatMap(([k, , list]) => list.map((t) => `<li data-areas="${k}">${t}</li>`)).join('')}</ul></section>

<section class="wrap band gpu" aria-labelledby="gpu">${shout('gpu', 'On the GPU', 'AMD and NVIDIA.', `<p>I train, serve and measure models on both. Each line gives the card, what I ran on it and what was recorded.</p><p><a href="~/work/?area=gpu">GPU projects</a></p><p><a href="~/about/#certificates">AMD certificates</a></p>`)}
<ul class="cards-gpu">${hardware.map(([h, s, slug, what, result]) => `<li><h3>${h}</h3><p class="when">${s}</p><p>${what}</p><p class="result">${result}</p><p>${titleLink(bySlug[slug])}</p></li>`).join('')}</ul>
<p class="hint">I also build on NVIDIA’s Nemotron 3 models, served by Nebius, in ${titleLink(bySlug.xvimo)}.</p></section>

<section class="work-band" aria-labelledby="work" data-pile><div class="wrap">${shout('work', 'The work', 'and its limits.', `<p class="num">${projects.length}</p><p>projects, each labelled with the stage it has actually reached. <a href="~/work/">See all of them</a></p>`)}
<div class="bar">${chips('Filter projects', [['all', 'All'], ...Object.entries(areas)])}${pause('motion')}</div></div>
<div class="pile"><div class="rows-bg" aria-hidden="true">${rows.map((r) => `<p><span>${r.repeat(2)}</span><span>${r.repeat(2)}</span></p>`).join('')}</div><ul class="shots">${piled.map(card).join('')}</ul></div>
<dialog class="dossier" aria-labelledby="dossier-title"><form method="dialog"><button class="ctl">Close</button></form><div data-dossier></div></dialog></section>

<section class="wrap band" aria-labelledby="sel">${shout('sel', 'Claimed', 'is not achieved.')}
<article class="lead evidence">${chartFigure(trials, `Two AI models built brain-scan classifiers and reported how accurate they were. Filled points claimed more than they achieved.`)}<div><h3>${titleLink(bySlug.neuroleak)}</h3><p>${bySlug.neuroleak.summary}</p><p class="meta">${bySlug.neuroleak.status}</p></div></article></section>

<section class="stage research" aria-labelledby="papers" data-deck><div class="wrap">${shout('papers', 'Research', 'in the open.', `<p>Studies, manuscripts and talks. None has appeared in a peer-reviewed journal yet, and each card says where it stands.</p><p><a href="~/research/">Papers, talks and data</a></p>`)}
<ul class="papers">${research.deck.map(paper).join('')}</ul>
<div class="player" hidden><p><strong data-now></strong><span data-state></span></p><div><button type="button" data-prev><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2"/></svg><span class="sr">Previous card</span></button><button type="button" class="play" data-play><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-pause" d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="3"/><path class="i-play" d="M8 5l11 7-11 7z" fill="currentColor"/></svg><span class="sr" data-label>Pause</span></button><button type="button" data-next><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2"/></svg><span class="sr">Next card</span></button></div><p class="pos" data-pos></p></div></div></section>

<section class="venture lime" aria-labelledby="ft"><div class="wrap"><div><h2 class="shout" id="ft">50 million naira <em>and a team behind it.</em></h2><p>I am co-founder and COO of FaceTrust AI, a Nigerian identity-verification company. I led our team to win the <a href="https://svcg.education.gov.ng/winners">Student Venture Capital Grant</a> (S-VCG) from the Federal Ministry of Education: ₦50 million, equity-free. We were one of 45 ventures chosen from more than 30,000 applications.</p><dl class="figures"><div><dt>Institutions</dt><dd>5</dd></div><div><dt>Faces enrolled</dt><dd>200+</dd></div><div><dt>Verifications</dt><dd>1,000+</dd></div></dl><p class="small">Company figures, December 2026. <a href="~/work/facetrust/">My role at FaceTrust AI</a></p></div>${photo('people/cutout-facetrust', [380, 759], 759, 972, 'Elijah Adeniji in a FaceTrust AI T-shirt, hands clasped', { sizes: '(min-width: 900px) 440px, 80vw' })}</div></section>

<section class="wrap band" aria-labelledby="pr">${shout('pr', 'In the press', 'October to December 2026.')}
<ul class="outlets">${profile.press.map(([t, m, [[l, u]], outlet]) => `<li><h3>${outlet}</h3><p>${t}</p><p>${ext(l, u).replace('<span class="sr">', `<span class="sr"> in ${outlet}`)}</p></li>`).join('')}</ul></section>`;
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
<div class="portrait"><img src="~/img/people/cutout-grey-448.webp" width="448" height="795" alt="Elijah Adeniji in a grey suit and blue tie"></div></header>
<section class="part" aria-labelledby="a1"><h2 id="a1">Education</h2><div>${timeline(p.education)}<div class="gallery two"><figure>${photo('people/graduation', [400, 800], 800, 1340, 'Elijah Adeniji seated in a green suit beside a University of Ilorin graduation gown and cap', { sizes: '(min-width: 640px) 290px, 90vw' })}<figcaption>Graduation, University of Ilorin, 2026.</figcaption></figure><figure>${photo('people/graduation-friends', [400, 770], 770, 700, 'Four graduates in suits and University of Ilorin sashes, with Elijah Adeniji on the right', { sizes: '(min-width: 640px) 480px, 90vw' })}<figcaption>With close friends at graduation. I am on the right.</figcaption></figure></div></div></section>
<section class="part" aria-labelledby="a2"><h2 id="a2">Experience</h2>${timeline(p.experience)}</section>
<section class="part" aria-labelledby="a3"><h2 id="a3">Honours and awards</h2><div><ol class="ledger">${p.honours.map(([d, t, n, f]) => `<li><span class="when">${d}</span><div><h3>${t}</h3><p>${n}${f ? `. <a href="~/img/certificates/${f}.webp">Certificate<span class="sr"> for ${t}</span></a>` : ''}</p></div></li>`).join('')}</ol><div class="gallery">${p.recognition.map(([n, w, h, alt, cap]) => `<figure>${photo(`recognition/${n}`, [400, 900], w, h, alt, { sizes: '(min-width: 640px) 260px, 60vw' })}<figcaption>${cap}</figcaption></figure>`).join('')}</div></div></section>
<section class="part" aria-labelledby="press"><h2 id="press">In the press</h2><div class="press"><ul class="entries">${p.press.map(([t, m, links]) => `<li><h3>${t}</h3><p>${m}</p><p class="links">${links.map(([l, u]) => ext(l, u).replace('<span class="sr">', `<span class="sr">: ${esc(t)}`)).join('')}</p></li>`).join('')}</ul><figure>${photo('recognition/echo-cover', [400, 900], 900, 1125, 'The Echo magazine cover with a black-and-white portrait of Elijah Adeniji', { sizes: '(min-width: 640px) 240px, 60vw' })}<figcaption>Cover by The Echo Magazine.</figcaption></figure></div></section>
<section class="part" aria-labelledby="a4"><h2 id="a4">Leadership</h2><ol class="ledger">${p.leadership.map(([d, t]) => `<li><span class="when">${d}</span><p>${t}</p></li>`).join('')}</ol></section>
<section class="part" aria-labelledby="a5"><h2 id="a5">Toolkit</h2><dl class="brief">${p.toolkit.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>
<section class="part" aria-labelledby="certificates"><h2 id="certificates">Courses and certificates</h2><div class="certs">${p.certificates.map(([g, list]) => `<details${g === 'AMD and GPU computing' ? ' open' : ''}><summary>${g} <span>${list.length}</span></summary><ul class="ledger">${list.map(([f, t, o, d]) => `<li><span class="when">${d ?? 'Undated'}</span><p><a href="~/img/certificates/${f}.webp">${t}</a><br>${o}</p></li>`).join('')}</ul></details>`).join('')}</div></section></div>`;
}

export const notFound = () => `<div class="wrap page"><header class="intro"><h1>Page not found</h1><p>That address does not exist here. Try the <a href="~/work/">work index</a> or go back to the <a href="~/">home page</a>.</p></header></div>`;
