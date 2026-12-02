// Checks the static site before a push: the site has no build, so nothing
// else catches a broken page. Exits 1 and lists every problem it finds.
//
//   node scripts/check-site.mjs
//
// - every JSON-LD block parses;
// - every page has one <title>, a description and a canonical naming itself;
// - every internal link and every sitemap URL is a page in the repo;
// - hreflang is reciprocal: each page a page names names it back, with x-default;
// - every page in the sitemap is linked from llms.txt or from another page.
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE = 'https://get.koza-lab.co';

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(full)));
    else if (entry.name === 'index.html') out.push(full);
  }
  return out;
}

const problems = [];
const pages = new Map(); // URL path ("/baliguide/es/") -> html
for (const file of await htmlFiles(ROOT)) {
  const rel = path.relative(ROOT, path.dirname(file));
  pages.set(rel ? `/${rel}/` : '/', await readFile(file, 'utf8'));
}

const exists = (p) => pages.has(p.split('#')[0].split('?')[0]);
const linkedFrom = new Set();

for (const [p, html] of pages) {
  const at = (msg) => problems.push(`${p}: ${msg}`);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch (err) { at(`invalid JSON-LD (${err.message})`); }
  }
  if ((html.match(/<title>/g) ?? []).length !== 1) at('needs exactly one <title>');
  if (!/<meta name="description" content="[^"]+"/.test(html)) at('no meta description');
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (canonical !== `${SITE}${p}`) at(`canonical is ${canonical ?? 'missing'}, not ${SITE}${p}`);

  for (const [, href] of html.matchAll(/<a [^>]*href="([^"]*)"/g)) {
    const local = href.startsWith(SITE) ? href.slice(SITE.length) : href;
    if (!local.startsWith('/') || local.startsWith('//')) continue;
    if (!exists(local)) at(`links to ${href}, which is not a page`);
    linkedFrom.add(local.split('#')[0]);
  }

  const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]);
  if (alternates.length) {
    if (!alternates.some(([lang]) => lang === 'x-default')) at('hreflang without x-default');
    if (!alternates.some(([, href]) => href === `${SITE}${p}`)) at('hreflang does not name the page itself');
    for (const [lang, href] of alternates) {
      const other = href.slice(SITE.length);
      if (!exists(other)) { at(`hreflang ${lang} points to ${href}, which is not a page`); continue; }
      if (!pages.get(other).includes(`href="${SITE}${p}"`)) at(`hreflang ${lang} ${href} does not link back`);
    }
  }
}

const sitemap = await readFile(path.join(ROOT, 'sitemap.xml'), 'utf8');
const llms = await readFile(path.join(ROOT, 'llms.txt'), 'utf8');
for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const p = loc.slice(SITE.length);
  if (!loc.startsWith(SITE) || !exists(p)) problems.push(`sitemap.xml: ${loc} is not a page`);
  else if (p !== '/' && !linkedFrom.has(p) && !llms.includes(loc)) problems.push(`sitemap.xml: ${loc} is linked from no page and not in llms.txt`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`check-site: ${pages.size} pages, sitemap and llms.txt are consistent`);
