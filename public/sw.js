const CACHE = 'sherpacarta-v9.19';
const ASSETS = [
  '/', '/index.html', '/changelog.html', '/comparison.html', '/press.html', '/press-kit.html',
  '/briefing.html', '/briefing-fr.html', '/leave-behind.html',
  '/report/2026-report.html', '/status.html', '/accessibility.html', '/verify.html', '/about.html', '/faq.html', '/start.html', '/support.html', '/archive.html', '/cite.html', '/amendments.html', '/share.html', '/rights.html', '/release-manifest.json', '/data/release-approvals.json', '/security.html',
  '/treasury.html', '/jurisdictions.html', '/about.html', '/faq.html',
  '/data/wallets.json', '/data/jurisdictions.json', '/data/releases.json', '/data/external-gates.json', '/data/seo-i18n.json', '/data/rights-taxonomy.json',
  '/canada/index.html', '/canada/sign', '/canada/proof', '/canada/about', '/canada/bc/index.html',
  '/canada/paper', '/canada/official', '/canada/join', '/canada/organizer',
  '/canada/qr/join-federal.png', '/canada/qr/join-bc.png', '/canada/qr/join.png',
  '/js/sc-petition-canada.js', '/js/sc-press-outlets.js', '/data/campaign-canada.json', '/data/proof-canada.json',
  '/data/satohash-templates/sherpacarta-canada-referendum.json',
  '/favicon.svg', '/og-image.svg', '/og-image.png',
  '/og/default.png', '/og/canada.png', '/og/sign.png', '/og/paper.png',
  '/og/join.png', '/og/treasury.png', '/og/security.png',
  '/giveabit-logo.png', '/giveabit-parent-logo.jpg', '/manifest.json', '/mcp.json',
  '/.well-known/security.txt', '/feed/podcast.xml', '/sitemap.xml',
  '/humans.txt', '/charter.txt', '/offline.html',
  '/sc-main.css', '/js/sc-top30.js', '/js/sc-next100.js', '/js/sc-reliability.js', '/js/sc-proof-tools.js', '/js/sc-proof-lifecycle.js', '/js/sc-route-ux.js', '/js/sc-rights-reader.js', '/js/sc-disclosure.js', '/data/external-gates.json', '/sc-core.js', '/sc-bundle.js', '/embed.js', '/data/charter.json',
  '/fonts/fonts.css',
  '/fonts/outfit-400.woff2', '/fonts/outfit-600.woff2', '/fonts/outfit-700.woff2',
  '/fonts/cormorant-400.woff2', '/fonts/cormorant-700.woff2', '/fonts/cormorant-400i.woff2',
  '/fonts/dmmono-400.woff2', '/fonts/dmmono-500.woff2',
  '/vendor/fontawesome/css/all.min.css',
  '/vendor/fontawesome/webfonts/fa-solid-900.woff2',
  '/vendor/fontawesome/webfonts/fa-brands-400.woff2',
  '/vendor/fontawesome/webfonts/fa-regular-400.woff2',
  '/locales/de.json', '/locales/pt.json', '/locales/sw.json',
  '/locales/es-charter.json', '/locales/fr-charter.json', '/locales/ar-charter.json',
  '/bc/model-bill.html', '/bc/safe-harbour.html', '/bc/indigenous-data.html', '/bc/town-hall-kit.html',
  '/api/v1/charter.json', '/api/v1/hash.json', '/api/v1/openapi.json', '/api/v1/index.json',
  '/embed/sign-widget.html',
];

// caches.put() rejects on 206 Partial Content (range requests) — guard every put.
function cacheable(request, response) {
  if (!response || response.status !== 200) return false;
  if (request.headers.get('range')) return false;
  return true;
}

function isApiRequest(url) {
  return url.pathname.startsWith('/api/canada') || url.pathname.startsWith('/api/v1');
}

function isDocumentRequest(request) {
  const accept = request.headers.get('accept') || '';
  return request.mode === 'navigate' || accept.includes('text/html');
}

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS).catch(() => {})));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  // Never cache dynamic campaign APIs — always network
  if (isApiRequest(url) && url.pathname.startsWith('/api/canada')) {
    e.respondWith(
      fetch(e.request).catch(() => new Response(JSON.stringify({ error: 'offline' }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' },
      }))
    );
    return;
  }

  // The worker script must not be served from its own cache.
  if (url.pathname === '/sw.js') {
    e.respondWith(fetch(e.request));
    return;
  }

  // HTML / navigation: network-first so deploys stick
  if (isDocumentRequest(e.request) || url.pathname.endsWith('.html') || url.pathname === '/') {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          if (cacheable(e.request, res)) {
            const clone = res.clone();
            caches.open(CACHE).then((c) => c.put(e.request, clone));
          }
          return res;
        })
        .catch(() => caches.match(e.request).then((c) => c || caches.match('/offline.html') || caches.match('/')))
    );
    return;
  }

  // Versioned CSS and JS: the ?v= stamp is a new URL, and the network answer wins.
  // A cached copy is only the fallback when the network fails.
  if (url.searchParams.has('v') && /\.(css|js)$/.test(url.pathname)) {
    e.respondWith(
      fetch(e.request).then((res) => {
        if (cacheable(e.request, res)) {
          const clone = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, clone));
        }
        return res;
      }).catch(() => caches.match(e.request))
    );
    return;
  }

  // Other static files (fonts, images): cache-first, refresh in the background
  e.respondWith(
    caches.match(e.request).then((cached) => {
      const network = fetch(e.request).then((res) => {
        if (cacheable(e.request, res)) {
          const clone = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
