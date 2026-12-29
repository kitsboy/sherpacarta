#!/usr/bin/env node
/**
 * check-docs-state.mjs — fail if the generated docs block or docs/STATE.json is stale.
 * Recomputes the facts from source files (same logic as generate-docs-state.mjs) and compares.
 * Run after `npm run docs:sync`, or in CI on a schedule.
 */
import fs from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(join(ROOT, p), 'utf8');
const readJson = (p) => JSON.parse(read(p));
const DOC_FILES = ['docs/ROADMAP.md', 'README.md', 'SOURCE-OF-TRUTH.md'];
const START = '<!-- docs:facts:start -->';
const END = '<!-- docs:facts:end -->';

function facts() {
  const index = read('index.html');
  const build = (index.match(/sc-build-badge[^>]*>\s*BUILD\s+(\d+)/) || [])[1] || null;
  const counts = {};
  for (const m of index.matchAll(/\?v=(\d+)/g)) counts[m[1]] = (counts[m[1]] || 0) + 1;
  const asset = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
  const sw = (read('public/sw.js').match(/const CACHE = 'sherpacarta-v([\d.]+)'/) || [])[1] || null;
  const hashJson = readJson('public/api/v1/hash.json');
  let stamp = null;
  try { stamp = readJson('public/data/charter-stamp.json'); } catch { /* optional */ }
  let wallets = null;
  try { wallets = readJson('public/data/wallets.json'); } catch { /* optional */ }
  return {
    build, sw, asset,
    hashAlgorithm: hashJson.algorithm || 'SHA-256',
    hash: hashJson.hash || null,
    hashOf: hashJson.hashOf || 'charter.txt',
    articles: hashJson.articleCount ?? null,
    stampId: stamp?.stampId || hashJson.stampId || null,
    stampStatus: stamp?.status || hashJson.stampStatus || null,
    stampBlockHeight: stamp?.bitcoinBlockHeight ?? hashJson.stampBlockHeight ?? null,
    stampVerifyUrl: stamp?.verifyUrl || hashJson.stampVerifyUrl || null,
    sitemapUrls: (read('public/sitemap.xml').match(/<loc>/g) || []).length,
    btc: wallets?.bitcoin?.status || 'unknown',
    btcAddress: wallets?.bitcoin?.address || null,
    lightning: wallets?.lightning?.status || 'unknown',
    lightningAddress: wallets?.lightning?.address || null,
    silentPayments: wallets?.silentPayments?.status || 'unknown',
    docsSynced: true,
  };
}

const f = facts();
const fail = [];
let state = null;
try { state = readJson('docs/STATE.json'); } catch { fail.push('docs/STATE.json missing — run npm run docs:sync'); }
if (state && JSON.stringify(state.facts) !== JSON.stringify(f)) {
  fail.push('docs/STATE.json facts differ from source files — run npm run docs:sync');
}
for (const file of DOC_FILES) {
  const p = join(ROOT, file);
  if (!fs.existsSync(p)) continue;
  const s = fs.readFileSync(p, 'utf8');
  if (!s.includes(START)) { fail.push(`${file}: missing ${START} … ${END} block`); continue; }
  const inner = s.slice(s.indexOf(START), s.indexOf(END) + END.length);
  if (!inner.includes(`**BUILD:** ${f.build}`) || !inner.includes(`\`${f.hash}\``)) {
    fail.push(`${file}: generated block is stale (BUILD ${f.build} / hash ${String(f.hash).slice(0, 12)}…)`);
  }
}

if (fail.length) {
  console.error(fail.map((x) => `FAIL: ${x}`).join('\n'));
  process.exit(1);
}
console.log(`Docs state checks passed (BUILD ${f.build} · SW v${f.sw} · v=${f.asset} · ${f.sitemapUrls} sitemap URLs)`);
