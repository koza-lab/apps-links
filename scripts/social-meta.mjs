// Gives every page a share card and an icon, as balievents.co and
// baliestate.co pages have: og:image (og/<app>.png, drawn by og-images.py),
// twitter:card, the Open Graph title/description/url where a page had none,
// and a favicon link where a page had none. A page already carrying
// og:image is left alone, so running it twice changes nothing.
//
//   node scripts/social-meta.mjs
import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE = 'https://get.koza-lab.co';
const APPS = ['baliguide', 'dailybites', 'focusbuddy', 'gloura', 'maxme', 'taller'];
const NAMES = {
  hub: 'Koza Lab apps', baliguide: 'Bali Guide', dailybites: 'Daily Bites', focusbuddy: 'Focus Buddy',
  gloura: 'Gloura', maxme: 'MaxMe', taller: 'TallerBoost',
};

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

const attr = (s) => s.replace(/&(?!(?:[a-z]+|#\d+);)/g, '&amp;').replace(/"/g, '&quot;');
const pick = (html, re) => (html.match(re) || [])[1];

let changed = 0;
for (const file of await htmlFiles(ROOT)) {
  let html = await readFile(file, 'utf8');
  if (html.includes('property="og:image"')) continue;
  const rel = path.relative(ROOT, file).split(path.sep);
  const app = APPS.includes(rel[0]) ? rel[0] : 'hub';
  const title = pick(html, /<title>([^<]*)<\/title>/);
  const desc = pick(html, /<meta name="description" content="([^"]*)"/);
  const canonical = pick(html, /<link rel="canonical" href="([^"]*)"/);
  const add = [];
  if (!html.includes('property="og:title"')) {
    add.push(`<meta property="og:title" content="${title}">`);
    if (desc) add.push(`<meta property="og:description" content="${desc}">`);
    add.push('<meta property="og:type" content="website">');
    if (canonical) add.push(`<meta property="og:url" content="${canonical}">`);
    add.push('<meta property="og:site_name" content="Koza Lab apps">');
  }
  add.push(
    `<meta property="og:image" content="${SITE}/og/${app}.png">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${app === 'hub' ? 'Koza Lab: six iPhone apps from Bali' : `${attr(NAMES[app])}: iPhone app by Koza Lab`}">`,
    '<meta name="twitter:card" content="summary_large_image">',
  );
  if (!/<link rel="icon"/.test(html)) {
    const icon = app === 'hub' ? '/favicon-32.png' : `/icons/${app}-180.png`;
    add.push(`<link rel="icon" href="${icon}">`);
    add.push(`<link rel="apple-touch-icon" href="${app === 'hub' ? '/favicon-192.png' : icon}">`);
  }
  // After the last Open Graph tag if there is one, else after the description.
  const anchors = [...html.matchAll(/<meta property="og:[^>]*>\n?/g)];
  const at = anchors.length
    ? anchors.at(-1).index + anchors.at(-1)[0].length
    : html.indexOf('\n', html.indexOf('<meta name="description"')) + 1;
  const block = add.join('\n') + '\n';
  html = html.slice(0, at) + (html[at - 1] === '\n' ? '' : '\n') + block + html.slice(at);
  await writeFile(file, html);
  changed++;
}
console.log(`social-meta: ${changed} pages updated`);
