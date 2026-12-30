- **2026-12-30** (Kimi · THOR) — **Charter stamp confirmed on Bitcoin, block 982,210.** The Satohash stamp `307e2f8a` created 2026-12-29 was `pending` because the proof had not been upgraded; `POST /api/upgrade {id}` returned `confirmed` (esplora, block 982210, block time 2026-12-29T20:41:32Z) and `/api/verify` now returns `verified:true` for the charter hash. Receipt `/data/charter-stamp.json` + `/data/charter.txt.ots` updated; `/api/v1/hash.json` now carries `stampStatus: confirmed`, `stampBlockHeight: 982210`. Trust follow-ups: homepage stamp widget prints `Confirmed · block 982210`; footer hash gets a one-click `Verify →` link (`/verify?hash=…`); `#watch` caption links the same; `/film` caption now states the confirmation; `VideoObject` JSON-LD added for the film. Film S6 re-rendered to `BITCOIN · BLOCK 982,210 · CONFIRMED`. Stamps: SW **v9.19**, asset **v=930**, BUILD **815**.

- **2026-12-29** (Kimi · THOR) — Homepage film: **"SherpaCarta — Read. Sign. Verify."** 65 s HyperFrames explainer (1920×1080, 30 fps, TTS voice, burned-in captions, self-hosted fonts). Placed as homepage `#watch` (after the transparency card, top 20%) and swapped into `/film` as the finished SherpaCarta film (the HRF companion stays as the secondary card). Facts on screen are the live ones: `SHA-256(charter.txt)` = `1221d748…d6ab09e5`, Satohash stamp `307e2f8a` shown **PENDING** (no checkmark), "It isn't law. It's a declaration.". Project source `video/read-sign-verify/` (SCRIPT.md, DESIGN.md, vo/01–07.mp3); assets `public/video/read-sign-verify.mp4` + poster. Stamps: SW **v9.18**, asset **v=929**, BUILD **814**.

- **2026-12-29** (Sherpa · THOR) — Nova's four reframes shipped: (1) `/cite` promoted (added sentence on version/article-count/hash record; footer link "Cite the charter" from homepage, /verify, /archive; micro-upgrade "Verify this hash → /verify"; generator data source untouched); (2) `/coalition` sharpened (status chips → "By invitation · verified only", "Why a seat" value-prop list, current-state line; CTA kept); (3) `/map` reframed to Organizing map (title/H2/body, DEMO·TEMP badge → sc-disclosure "Organizing map · not global signups", Canada filled mark → /canada/proof, 11 open-seat hollow markers → /start, "Demo seed"/"Adoption Heatmap" removed; disclosure gate updated to enforce the organizing-map framing); (4) `/film` reframed to "Why digital rights matter — on film" (offline copy removed, HRF embed promoted to hero, in-production slot + "Notify me" mailto). Footer labels: Demo map→Organizing map, Films→Watch, Organizations→Coalition, + Cite the charter. All 13 check:* gates green; lint unchanged at the 7 pre-existing errors on main. Stamps: SW **v9.17**, asset **v=928**, BUILD **813**.

- **2026-12-29** (Kimi · THOR) — Docs sweep: ROADMAP → v4.0 (five phases, Phase 5 Trust & Verification), root ROADMAP.md now points at it, README current release + verify section, DEPLOYMENT.md rewritten (was pointing at the wrong project), EXECUTIVE_SUMMARY current status, CHANGELOG 6.0.0, KANBAN money rows A1/A2 closed + A3 re-noted, NOSTR identity note, SOURCE-OF-TRUTH stamps v9.16 / v=927 / 46-URL sitemap. Docs only — SW/v/BUILD unchanged.

- **2026-12-29** (Kimi · THOR) — Trust pass: (1) homepage "Satohash API" widget no longer shows Unreachable (promise-precedence bug in `sc-core.js:initStampStatusWidget`); (2) canonical hash is now `SHA-256(charter.txt)` = `1221d748778836ee…` in `public/api/v1/hash.json`, footer, Stamp button, and `copySatohashLink` — one reproducible fingerprint; (3) charter stamped on Satohash (see `public/data/charter-stamp.json`); (4) public NIP-05 identity is `sherpa@sherpacarta.org` (removed suite-ops name from treasury/press/press-kit/humans/wallets/Nostr JSON); (5) `/status` stale "until Cam configures live wallets" line replaced, CSP `connect-src` allows giveabit.io so the parent NIP-05 check passes; (6) internal QA banners (REQUIRES YOUR ACTION / DEMO DATA / PENDING VERIFICATION) rewritten as visitor-facing notes; (7) `charter-modal` null guard fixes JS error on /map, /calculator, /status; (8) new `/about` (no legal entity yet) and `/faq` pages, linked in footer; (9) static JSON-LD (CreativeWork, Organization) + removed JS-injected dupes; (10) parked Language roadmap section and dead hreflang alternates removed; (11) sitemap rebuilt: 46 clean URLs, no `.html` redirects, no dupes, no phantom `?lang=`/`?article=` URLs, lastmod added. Stamps: SW **v9.16**, asset **v=927**, BUILD **812**.

- **2026-12-21** (THOR) — The language menu offers English, plus the French briefing as its own page. Partial translations are no longer applied to the homepage. Versioned CSS and JS come from the network when it is up, so a new stamp wins on the next visit. Stamps: SW **v9.15**, asset **v=926**.

- **2026-12-20** (THOR) — Homepage reads one article at a time. Press, the demo map, the calculator, the films, and the coalition seats each live on their own page. Particles stop when the hero leaves the screen. Stamps: SW **v9.14**, asset **v=925**.

- **2026-12-20** (THOR) — The system mouse is visible again. The stylesheet had `cursor: none` on every page, and only the homepage drew a replacement, which also lagged. Particles stop while the tab is hidden. Stamps: SW **v9.13**, asset **v=924**.

- **2026-12-20** (THOR) — Homepage no longer stacks a second Read → Sign → Verify bar, or a “30 seconds” line, on top of the new first step. Stamps: SW **v9.12**, asset **v=923**.

# sherpacarta — Last Updated 2026-12-20 homepage comprehension

- **2026-12-20** (THOR) — Homepage tells one story. First screen: read one article, sign on this device, Canada as a text link that is not a House of Commons e-petition. Ticker no longer says the charter is law or that eight languages are done. Stat numbers stay 114 and 811 (no count-up). On-device count cannot stick on NaN, and it is not labeled as seed data. Press, demo map, calculator, offline films, empty coalition, and the long Canada block stay in the source and are off the first path. Cache stamps: SW **v9.11**, asset **v=922**.

- **2026-10-27 `d3e94bb`** (Sherpa, weekly guide refresh) — docs-only: this commit logged
  `538ab52` into LATEST-UPDATE (the deploy log had been one release behind HEAD). No JS/CSS
  change — cache stamps unchanged: SW **v9.10**, asset **v=921**. HEAD of `main` this run:
  **`d3e94bb`**.
  Live-verified 2026-11-11: served asset `v=921`, SW `sherpacarta-v9.10`, `/start` 308,
  `/feed.xml` live, no tracked "zero tracking" copy in `git grep`. FAQ bank Q1–Q8 all still
  re-verify against the live origin (SW v9.10 / v=921 unchanged); no new real user question
  this week (banked Q9 only happens on a genuine question).

- **2026-10-25 `538ab52`** (Ziggy) — docs-only: logged `54bd520` live (the deploy log had been
  one release behind; this commit is the correction, not a product change). No JS/CSS change —
  cache stamps unchanged: SW **v9.10**, asset **v=921**. HEAD of `main` this run: **`538ab52`**.
  Live-verified this run: served asset `v=921`, SW `sherpacarta-v9.10`, `check:public` 17/17,
  `check:release` pass, `/feed.xml` + feed.json live, no tracked "zero tracking" copy in
  `git grep` (only `dist/`-untrack history + the contract gate that enforces absence).
  FAQ bank Q1–Q8 all re-verified against live origin; no new real user question this week
  (banked Q9 only happens on a genuine question).

- **2026-10-22 `54bd520`** (Sherpa, guide refresh) — docs-only push that went live this deploy:
  prepended this log entry + untracked the stale committed `dist/index.html` snapshot that
  carried the retired "zero tracking" copy (it no longer exists on `main`, so `git grep`
  is clean; the Pages build regenerates `dist/` fresh). No JS/CSS change — cache stamps
  unchanged: SW **v9.10**, asset **v=921**.
  Live commit this run: **`54bd520`** (verified via Cloudflare Pages production deploy
  `36aa6e42-d691-4e4d-b8c5-c5389a772dfc`, stage `deploy` status `success`).
  Cache: `v=921` · SW `v9.10`

Two releases landed since the previous log entry:

- **2026-10-20 `ed9be12`** (Ziggy) — retired the absolute "zero tracking" claim repo-wide
  (homepage, press, video script, Nostr-bot knowledge, meta tags, share cards) and redrew
  the share cards. New honest line: page counts go to our own counter
  (`analytics.giveabit.io`), your IP address is **not** saved there. Version bump for the
  JS change: SW **v9.10**, asset **v=921**.
- **2026-10-19 `d3fa0a9` → `56d51ce`** (PRs #1 + #2) — site's own update feed: `/feed.xml`
  (RSS) + `/feed.json` (JSON twin) + small "RSS" chip in the footer. Feed description:
  "Own pages only. Sibling news is not mixed in." Served within the v9.10 / v=921 deploy.

Commit: `ed9be12` (HEAD, live since 2026-10-20/21, verified this run)
Cache: `v=921` · SW `v9.10`

# sherpacarta — Last Updated 2026-09-27 by Sherpa (THOR)
Brief: lint debt cleared 1230 -> 0 (dead-code removal + correct legacy-global config); version
stamp bumped for the JS change (SW v9.9, v=920) so returning visitors clear the stale bundle.
Commit: `e598166` (lint) + version-bump commit (see `git rev-parse --short HEAD`)
Cache: `v=920` · SW `v9.9`

# sherpacarta — Last Updated 2026-09-15 by Kimi (THOR)
Brief: stats strip ships the real numbers instead of 0; build tag advanced for the change.
Commit: `9a8a531`
Cache: `v=918` · SW `v9.7` · BUILD `20260915-735`

# sherpacarta — Last Updated 2026-09-11 by Grok
Brief: Stamp widget stays clickable above the ironic cookie banner (padding + pointer-events).
Commit: `3c2abc9`
Cache: `v=918` · SW `v9.7`
