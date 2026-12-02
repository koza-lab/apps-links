// Writes each app's latest App Store release into the pages, from Apple's
// public lookup API, so the release lines never need a hand edit.
//
//   node scripts/app-releases.mjs           update the files
//   node scripts/app-releases.mjs --check   exit 1 if a file is out of date
//
// What it rewrites, and nothing else:
//   - in any .html file, the text between <!-- release:<app>:<lang> --> and
//     <!-- /release --> ("Latest release: version 1.2.5, 28 November 2026");
//   - in llms.txt, the line after <!-- release:<app>:llms --> (version, date
//     and Apple's own release notes, on one line);
//   - in each app's landing pages, the JSON-LD "softwareVersion".
// A marker naming an unknown app or language stops the script.
import { readFile, writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

/** App Store id, and the landing pages whose JSON-LD carries softwareVersion. */
const APPS = {
  gloura: { id: 6760882839, landings: ['gloura/index.html'] },
  maxme: { id: 6762292372, landings: ['maxme/index.html'] },
  taller: { id: 6762211945, landings: ['taller/index.html'] },
  dailybites: {
    id: 6792508570,
    landings: ['dailybites/index.html', ...['ar', 'nl', 'de'].map((l) => `dailybites/${l}/index.html`)],
  },
  focusbuddy: {
    id: 6792304013,
    landings: ['focusbuddy/index.html', ...['da', 'nl', 'fr', 'de', 'it', 'ja', 'ko', 'zh'].map((l) => `focusbuddy/${l}/index.html`)],
  },
  baliguide: {
    id: 6818793293,
    landings: ['baliguide/index.html', ...['es', 'zh', 'uk', 'ru', 'id'].map((l) => `baliguide/${l}/index.html`)],
  },
};

const LINE = {
  en: (v, d) => `Latest release: version ${v}, ${d}`,
  es: (v, d) => `Última versión: ${v}, ${d}`,
  zh: (v, d) => `最新版本：${v}（${d}）`,
  uk: (v, d) => `Остання версія: ${v}, ${d}`,
  ru: (v, d) => `Последняя версия: ${v}, ${d}`,
  id: (v, d) => `Rilis terbaru: versi ${v}, ${d}`,
};
const INTL = { en: 'en-GB', es: 'es-ES', zh: 'zh-CN', uk: 'uk-UA', ru: 'ru-RU', id: 'id-ID' };

// The US store: every app is listed there, and its release notes are English.
const url = `https://itunes.apple.com/lookup?id=${Object.values(APPS).map((a) => a.id).join(',')}&country=us`;
const res = await fetch(url);
if (!res.ok) throw new Error(`lookup: HTTP ${res.status}`);
const { results } = await res.json();
const release = {};
for (const [app, { id }] of Object.entries(APPS)) {
  const r = results.find((x) => x.trackId === id);
  // A missing app is not "no release": stop rather than blank its line.
  if (!r?.version || !r.currentVersionReleaseDate) throw new Error(`lookup: no version for ${app} (${id})`);
  release[app] = { version: r.version, date: new Date(r.currentVersionReleaseDate), notes: r.releaseNotes ?? '' };
}

const dateIn = (lang, date) =>
  new Intl.DateTimeFormat(INTL[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);

function htmlLine(app, lang) {
  if (!release[app]) throw new Error(`unknown app "${app}" in a release marker`);
  if (!LINE[lang]) throw new Error(`unknown language "${lang}" in a release marker`);
  const { version, date } = release[app];
  return LINE[lang](version, dateIn(lang, date));
}

function llmsLine(app) {
  const { version, date, notes } = release[app];
  // Apple's notes, as one line: the "What's new:" heading and bullets dropped.
  const said = notes
    .split('\n')
    .map((l) => l.replace(/^\s*[•\-*]\s*/, '').trim())
    .filter((l) => l && !/^what'?s new:?$/i.test(l))
    .join(' ');
  return `- **Latest release:** version ${version}, ${dateIn('en', date)} (US App Store).${said ? ` Release notes: ${said}` : ''}`;
}

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const changed = [];
async function update(file, next) {
  const before = await readFile(file, 'utf8');
  const after = next(before);
  if (after !== before) {
    changed.push(path.relative(ROOT, file));
    if (!process.argv.includes('--check')) await writeFile(file, after);
  }
}

for (const file of await htmlFiles(ROOT)) {
  await update(file, (html) =>
    html.replace(/(<!-- release:([a-z]+):([a-z]{2}) -->)[\s\S]*?(<!-- \/release -->)/g, (_, open, app, lang, close) => `${open}${htmlLine(app, lang)}${close}`),
  );
}

for (const [app, { landings }] of Object.entries(APPS)) {
  for (const landing of landings) {
    await update(path.join(ROOT, landing), (html) => {
      const found = html.match(/"softwareVersion": "[^"]*"/g) ?? [];
      if (found.length !== 1) throw new Error(`${landing}: expected one "softwareVersion", found ${found.length}`);
      return html.replace(/"softwareVersion": "[^"]*"/, `"softwareVersion": "${release[app].version}"`);
    });
  }
}

await update(path.join(ROOT, 'llms.txt'), (text) =>
  text.replace(/(<!-- release:([a-z]+):llms -->\n)[^\n]*/g, (_, open, app) => {
    if (!release[app]) throw new Error(`unknown app "${app}" in llms.txt`);
    return `${open}${llmsLine(app)}`;
  }),
);

for (const [app, { version, date }] of Object.entries(release)) console.log(`${app}: ${version} (${date.toISOString().slice(0, 10)})`);
if (process.argv.includes('--check')) {
  if (changed.length) {
    console.error(`out of date: ${changed.join(', ')}; run node scripts/app-releases.mjs`);
    process.exit(1);
  }
  console.log('release lines are current');
} else {
  console.log(changed.length ? `updated: ${changed.join(', ')}` : 'nothing to update');
}
