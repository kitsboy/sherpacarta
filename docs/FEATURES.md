# SherpaCarta — Features

**BUILD:** 812 (feature groups below accumulate since BUILD 688)  
**Modules:** `sc-enhancements.js` (1–100) + `v2`–`v6` (101–405) + `sc-upgrades-b1`–`b13` (406–687) + press outlets (688)  
**How to use:** [USAGE.md](USAGE.md)

## Group 1 — Critical + Core UX (1–25)
QR fix, Escape close, a11y toolbar, auto theme, BUILD badge, charter hash footer, online badge, PWA manifest, service worker, export JSON/MD, import draft, BTC URI, jump to article, bookmarks, copy article, deep links, announcement banner, sticky BC CTA, FAQ search, scroll spy, copy summary, dynamic theme-color## Group 2 — Engagement (26–50)

Confetti on sign, signature certificate, BC quick-fill, amendment upvotes, Nostr sign publish (opt-in), random article, reading time, calculator share, email share, embed code, volunteer/org forms, press kit download, article of the day, quote share, lazy video, donate/sign scroll, hashtags, Nostr profile, timeline clicks, pillar expand, newsletter note, GitHub link, contact mailto## Group 3 — Power (51–75)

Expanded ⌘K, keyboard shortcuts (G/H/D/C/T), shortcuts modal, features modal (click BUILD badge), charter TOC, search highlight, word counts, AI summary helper, related articles, restore draft, version snapshots, Konami code, smooth anchors, modal tools, native share, scroll persist, clear all data

## Group 19 — Signing Flow (BUILD 870+)

Local-first signing journey: validation, draft persistence, accessible review modal, post-sign success panel, receipt copy/download/print, undo, import/export with merge/replace preview, clear-all with confirmation, storage size feedback, Nostr opt-in disclosure, 33 automated contract checks

## Group 4 — Polish + Marketing (76–100)
JSON-LD schemas, pulse CTA, stagger animations, hero parallax, map BC dot, footer links wired, legal anchors, title blink on sign, Satohash link copy, welcome tour, performance mark, 100-features loaded toast

---

## Group 5 — Performance (101–125)
Preconnect, DNS prefetch, content-visibility, mobile particle reduction, battery saver, save-data mode, idle defer, scroll throttle, async images, Give A Bit logo +50%, modal GPU, storage quota, slow network hint, speech cancel, toast queue, SW cache v2.3

## Group 6 — Engagement Depth (126–150)
Article stars, notes, deep links, calculator presets/history, signers CSV, amendment search/sort, npub copy, legislative brief, MLA template, petition text, APA citation, coalition box, JSON feed, reading queue

## Group 7 — UX Delight (151–175)
Section nav dots, scroll %, read counter, streak, charter progress bar, zen/sepia/dyslexia modes, line height, achievements, pomodoro, slideshow, tag cloud, minimap, social stats

## Group 8 — Marketing + Distribution (176–200)
Reddit/Bluesky/Mastodon/Nostr share, page QR, vCard, ICS calendar, social card PNG, MCP descriptor, UTM campaigns, expanded ⌘K, RSS/Atom feeds, BUILD 200 badge

## Group 9 — Onboarding & Help (201–225)
Usage guide modal, nav ? button, quick start checklist, feature search/tabs, video CTA, print quick ref, mobile tips, signing walkthrough, Nostr wizard, amendment how-to, BC progress tracker, donation/calc explainers, charter tips, Help ⌘K group, cheat sheet download, feature spotlight, auto-guide, BUILD tooltip, a11y tooltips, email guide, usage counter, SW v3

## Group 10 — Charter Depth (226–250)
Full-text search, difficulty tags, reading level, glossary, cross-refs, highlight search, last-read restore, reading time, collections, flashcards, trivia quiz, audio queue, breadcrumb, score compare, weekly digest, article export/print, law map, impact score, pin article, discussion notes, completeness meter, essential bar, hash display, resume button

## Group 11 — Personalization (251–275)
Theme tri-state, accent picker, font family, read width, focus mode, warm tint, compact footer, hero minimal, dashboard, video toggle, particles, haptic sign, sounds, cursor toggle, trust speed, quote speed, fav section, swipe gestures, pull hint, home message, prefs export/import, line height, section nav, Personalize ⌘K group

## Group 12 — Distribution (276–300)
Page QR, Nostr QR, email excerpt, embed snippet, referral/campaign links, article social card, Nostr/Bluesky composers, press release, screenshot mode, brand manifest, API link, RSS/JSON buttons, integration panel, partner badge, Distribute ⌘K group, native share, share reminder, MCP v3, charter ⌘K search, BUILD 300 merge, init toast

## Group 13 — Visual + Parent Brand (301–325)
giveaBit.io parent logo, wave background 36%, wave toggle ⌘K, parallax, press kit branding, BUILD 325

## Group 14 — Footer Center Brand (326–350)
Parent logo centered in copyright row at 2× (44px), CC0 badge, copy giveabit.io, entrance animation, responsive stack, ⌘K scroll to parent, print layout

## Group 15 — Advanced Power (351–375)
Session tracker, article heatmap, top articles widget, amendment templates, BC outreach pack, petition bar, speech rate, Nostr relay picker, Satohash stamp, tag cloud, session export/import, Konami v2, BUILD 375

## Group 16–17 — UI Docks (376–405)
Left dock pins BC tab + a11y toolbar; status dock shows BUILD + Online; no header overlap; 30 fixes

## Group 18 — Sprint 6 Architecture (588–607, BUILD 607)
CSS/JS extraction, `sc-bundle.js`, Lighthouse CI, preload hints, cache headers, bundle size badge

## Group 19 — Sprint 7 Treasury & Security (608–627, BUILD 627)
`treasury.html` mempool widget, donate widget embed, `security.html` bug bounty, hall of fame, security.txt link

## Group 20 — Sprint 8 API & SDK (628–647, BUILD 647)
`embed.js`, `@giveabit/sherpacarta` SDK, MCP server, per-article API, sitemap generator, SW v5.0

## Group 21 — Full Charter (648–667, BUILD 667)
`data/charter.json`, generate/inject scripts, chapter browser, article search, 114 API files, npm package scaffold

## Group 22 — Canada Petition (668–687, BUILD 687)
`/canada/` pages, `sc-petition-canada.js`, moral sign, passkey, Nostr kind 1978, merkle root, Satohash stamp, campaign JSON

## Group 23 — Press Outlets (BUILD 688)
Centered press grid, outbound links, Simple Icons + SVG fallbacks (`sc-press-outlets.js`), mobile marquee, SW v5.3

*BUILD + Online: bottom-left status dock. A11y + BC: pinned left dock below header.*