// Writes llms-full.txt: every question and answer the English pages carry in
// their FAQPage JSON-LD, grouped by app, each under the page that answers it.
// llms.txt stays the short map; this is the full text for an assistant that
// wants the answers without fetching 50 pages (balievents.co and
// baliestate.co publish one too). Run it after changing a page's FAQ:
//
//   node scripts/llms-full.mjs
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE = 'https://get.koza-lab.co';
const APPS = [
  ['gloura', 'Gloura'], ['maxme', 'MaxMe'], ['taller', 'TallerBoost'], ['focusbuddy', 'Focus Buddy'],
  ['dailybites', 'Daily Bites'], ['baliguide', 'Bali Guide'],
];

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(full)));
    else if (entry.name === 'index.html') out.push(full);
  }
  return out.sort();
}

const text = (s) => String(s)
  .replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/\s+/g, ' ').trim();

function faqs(html) {
  const out = [];
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    const data = JSON.parse(json);
    const nodes = Array.isArray(data) ? data : data['@graph'] || [data];
    for (const node of nodes) {
      if (node['@type'] !== 'FAQPage') continue;
      for (const q of node.mainEntity || []) out.push([text(q.name), text(q.acceptedAnswer?.text ?? '')]);
    }
  }
  return out;
}

const byApp = new Map(APPS.map(([dir]) => [dir, []]));
const hub = [];
for (const file of await htmlFiles(ROOT)) {
  const html = await readFile(file, 'utf8');
  if (!/<html lang="en"/.test(html)) continue;
  const rel = path.relative(ROOT, path.dirname(file));
  const url = `${SITE}/${rel ? `${rel}/` : ''}`;
  const title = text((html.match(/<title>([^<]*)<\/title>/) || [])[1] || url);
  const qa = faqs(html);
  if (!qa.length) continue;
  const app = rel.split(path.sep)[0];
  (byApp.get(app) || hub).push({ url, title, qa });
}

const lines = [
  '# Koza Lab apps: every question and answer, in full',
  '',
  '> The questions and answers from the English pages of get.koza-lab.co, as each page shows them and marks them up (FAQPage).',
  '> Grouped by app; each block is one page, with its URL. The short map of the site, with what to cite each app for, is https://get.koza-lab.co/llms.txt.',
  '> Koza Lab (PT Koza Lab Consulting, Canggu, Bali, Indonesia) makes these iPhone apps; its company site is https://koza-lab.co/.',
  '',
];
const seen = new Set();
const block = ({ url, title, qa }) => {
  const fresh = qa.filter(([q]) => !seen.has(`${url}|${q}`) && seen.add(`${url}|${q}`));
  if (!fresh.length) return;
  lines.push(`### ${title}`, '', url, '');
  for (const [q, a] of fresh) lines.push(`**${q}**`, a, '');
};
if (hub.length) {
  lines.push('## Koza Lab', '');
  hub.forEach(block);
}
for (const [dir, name] of APPS) {
  const pages = byApp.get(dir);
  if (!pages.length) continue;
  lines.push(`## ${name}`, '');
  pages.forEach(block);
}
await writeFile(path.join(ROOT, 'llms-full.txt'), lines.join('\n'));
console.log(`llms-full.txt: ${seen.size} answers from ${hub.length + [...byApp.values()].reduce((n, p) => n + p.length, 0)} pages`);
