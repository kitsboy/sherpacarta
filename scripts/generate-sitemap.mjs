#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const charter = JSON.parse(readFileSync(join(root, 'public/api/v1/charter.json'), 'utf8'));

const B = 'https://sherpacarta.org';
const staticUrls = [
  ['/', '1.0', 'weekly'],
  ['/start', '0.9', 'monthly'],
  ['/about', '0.8', 'monthly'],
  ['/faq', '0.8', 'monthly'],
  ['/charter.txt', '0.8', 'monthly'],
  ['/comparison', '0.7', 'monthly'],
  ['/changelog', '0.5', 'weekly'],
  ['/press', '0.7', 'monthly'],
  ['/press-kit', '0.8', 'monthly'],
  ['/share', '0.8', 'monthly'],
  ['/rights', '0.9', 'monthly'],
  ['/briefing', '0.9', 'monthly'],
  ['/briefing-fr', '0.85', 'monthly'],
  ['/leave-behind', '0.9', 'monthly'],
  ['/jurisdictions', '0.9', 'monthly'],
  ['/status', '0.5', 'weekly'],
  ['/treasury', '0.7', 'weekly'],
  ['/nostr', '0.85', 'daily'],
  ['/canada/', '0.95', 'weekly'],
  ['/canada/sign', '0.95', 'weekly'],
  ['/canada/join', '0.95', 'weekly'],
  ['/canada/paper', '0.9', 'weekly'],
  ['/canada/official', '0.85', 'weekly'],
  ['/canada/organizer', '0.75', 'monthly'],
  ['/canada/proof', '0.8', 'weekly'],
  ['/canada/bc/', '0.9', 'weekly'],
  ['/canada/about', '0.8', 'monthly'],
  ['/verify', '0.8', 'weekly'],
  ['/security', '0.7', 'monthly'],
  ['/accessibility', '0.5', 'monthly'],
  ['/privacy', '0.5', 'yearly'],
  ['/terms', '0.5', 'yearly'],
  ['/map', '0.5', 'monthly'],
  ['/calculator', '0.6', 'monthly'],
  ['/coalition', '0.6', 'monthly'],
  ['/film', '0.5', 'monthly'],
  ['/archive', '0.5', 'monthly'],
  ['/cite', '0.5', 'monthly'],
  ['/amendments', '0.6', 'monthly'],
  ['/support', '0.6', 'monthly'],
  ['/report/2026-report', '0.7', 'yearly'],
  ['/bc/model-bill', '0.75', 'monthly'],
  ['/bc/safe-harbour', '0.7', 'monthly'],
  ['/bc/indigenous-data', '0.7', 'monthly'],
  ['/bc/town-hall-kit', '0.7', 'monthly'],
  ['/humans.txt', '0.3', 'yearly'],
].map(([path, priority, changefreq]) => ({ loc: B + path, priority, changefreq }));

const urls = [...new Map(staticUrls.map((u) => [u.loc, u])).values()];
const lastmod = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(root, 'public/sitemap.xml'), xml);
console.log(`Sitemap: ${urls.length} clean URLs`);
