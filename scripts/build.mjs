// Static build with no dependencies: content/ + src/ + public/ -> dist/
// Set SITE_URL (e.g. https://example.com/) at release to emit canonical URLs,
// social images, sitemap.xml and robots.txt. Links are always relative.
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { layout } from '../src/templates/layout.mjs';
import * as pages from '../src/templates/pages.mjs';
import { projects } from '../content/projects.mjs';
import { knowledge, forBrowser } from '../src/assistant/knowledge.mjs';
import { greeting, notice, suggestions, unknown } from '../content/assistant.mjs';
import { person } from '../content/profile.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// Netlify sets URL to the site's main address, including a custom domain.
const defaultUrl = process.env.SITE_URL || (process.env.NETLIFY && process.env.URL);

export async function build({ out = join(root, 'dist'), siteUrl = defaultUrl } = {}) {
  if (siteUrl && !siteUrl.endsWith('/')) siteUrl += '/';
  const { trials } = JSON.parse(await readFile(join(root, 'content/data/neuroleak-trials.json'), 'utf8'));
  await rm(out, { recursive: true, force: true });
  await cp(join(root, 'public'), out, { recursive: true });
  const css = await readFile(join(root, 'src/site.css'), 'utf8');
  await writeFile(join(out, 'site.css'), css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n{2,}/g, '\n').trimStart());

  await cp(join(root, 'src/assistant/search.mjs'), join(out, 'js/search.js'));
  await writeFile(join(out, 'eterniti.json'), JSON.stringify({ greeting, notice, suggestions, unknown, entries: forBrowser(knowledge()) }));

  const personLd = { '@context': 'https://schema.org', '@type': 'Person', name: person.name, alternateName: [person.fullName, person.brand], jobTitle: person.role, email: `mailto:${person.email}`, ...(siteUrl && { url: siteUrl }), sameAs: Object.values(person.links), alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Ilorin' }, worksFor: { '@type': 'Organization', name: 'FaceTrust AI', url: 'https://facetrustai.com/' }, knowsAbout: ['AI safety', 'Model evaluation', 'Computational biochemistry', 'Neuroimaging', 'AI agents'] };

  const list = [
    { path: '/', title: `${person.name}, ${person.role}`, description: 'Elijah Adeniji (Eterniti) builds AI systems and investigates where they fail: model evaluation, AI safety, agents and computational biochemistry.', body: pages.home({ trials }), jsonld: personLd },
    { path: '/work/', section: 'work', title: `Work | ${person.name}`, description: 'Research, evaluations and AI systems by Elijah Adeniji, each labelled with the stage it has reached.', body: pages.work() },
    { path: '/research/', section: 'research', title: `Research | ${person.name}`, description: 'Research questions, manuscripts, technical writing, conference papers and open data by Elijah Adeniji.', body: pages.researchPage() },
    { path: '/about/', section: 'about', title: `About | ${person.name}`, description: 'Education, experience, awards, leadership and training of Elijah Adeniji, AI engineer and computational biochemist.', body: pages.about() },
    { path: '/404.html', title: `Page not found | ${person.name}`, description: 'Page not found.', body: pages.notFound(), noindex: true },
  ];
  for (const p of projects.filter((q) => q.page)) {
    const study = (await import(`../content/case-studies/${p.slug}.mjs`)).default;
    list.push({ path: `/work/${p.slug}/`, section: 'work', title: `${p.title} | ${person.name}`, description: p.summary, body: pages.caseStudy(p, study, { trials }) });
  }

  for (const page of list) {
    const depth = page.path.split('/').length - 2;
    // 404.html is served from any depth, so its links must be absolute.
    const prefix = page.path === '/404.html' ? (siteUrl ? new URL(siteUrl).pathname : '/') : depth ? '../'.repeat(depth) : './';
    const file = join(out, page.path.endsWith('/') ? `${page.path}index.html` : page.path);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, layout({ ...page, siteUrl }).replaceAll('~/', prefix));
  }
  if (siteUrl) {
    const urls = list.filter((p) => !p.noindex).map((p) => `<url><loc>${new URL(p.path.slice(1), siteUrl).href}</loc></url>`).join('');
    await writeFile(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
    await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}sitemap.xml\n`);
  }
  return list;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const t = performance.now();
  const list = await build();
  console.log(`Built ${list.length} pages in ${Math.round(performance.now() - t)} ms${defaultUrl ? '' : ' (no SITE_URL: canonical, sitemap and social image omitted)'}`);
}
