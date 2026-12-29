# SherpaCarta Kanban — Finish Later

**Owner:** Cam (decisions) · Kimi/M4 (orchestration/docs) · Grok/M3 (code when unblocked)  
**Updated:** 2026-12-29 (trust pass: canonical hash, Satohash stamp, sherpa@ identity, about/faq, clean sitemap; reframes in flight)
**Implementation map:** `docs/IMPLEMENTATION-MAP.md` · **Execution map:** `docs/NEXT-100-FULL-EXECUTION.md` · **Gap register:** `docs/DEEP-GAP-REGISTER.md`
**Live site:** https://sherpacarta.org  
**Session summaries:** `SESSION-SUMMARY-2026-07-09-security-audit.md` · `SESSION-SUMMARY-2026-07-09.md`  
**Public registries:** `/data/wallets.json` · `/data/jurisdictions.json` · `/status` · `/treasury` · `/jurisdictions`

Use this board in Obsidian / Linear / GitHub Projects. Do **not** invent endorsements, signature counts, or “live Lightning” until Cam confirms.

---

## Legend

| Tag | Meaning |
|-----|---------|
| 🧑 **CAM** | Needs Cam decision, wallet, or real-world action |
| 🤖 **CODE** | M3 can implement once unblocked |
| 📋 **KIMI** | Docs, vault, process, tracking |
| ⚖️ **LEGAL** | Jurisdiction / petition / counsel care |
| 🔐 **SECURITY** | Keys, identity, safety |

---

## ✅ DONE (do not re-open without reason)

- [x] Site live on Cloudflare Pages (static + Canada Functions)
- [x] 308 redirect loop fixed; Canada pages load (`/canada/sign` etc.)
- [x] Dual-track Canada petition (campaign API + paper + official bridge UI)
- [x] PETITION_KV + `/api/canada/sign|stats|batch`
- [x] Federal-only paper sheet + QR join + organizer/proof/official pages
- [x] Executive briefing EN/FR + leave-behind
- [x] Design sprint: self-hosted fonts/FA, honest local signatures, mobile CTA/articles fix
- [x] HRF YouTube embed (privacy-friendly)
- [x] OG cards + social meta
- [x] BTC on-chain treasury address live + mempool dashboard
- [x] NIP-05 works: `sherpa@sherpacarta.org` on sherpacarta.org (parent alias `sherpa@giveabit.io`)
- [x] Jurisdictions map CA → UK/EU scaffolding (`/jurisdictions`)
- [x] Honest wallets registry + live `/status` probes
- [x] TEMP Lightning warnings (site does not claim LN is live)
- [x] Security audit remediations (2026-07-09): XSS DOM safety, CSP, SW v6.3, API rate limits, method allowlist, CORS, displayName sanitize
- [x] Paper batch API **locked** without `ORGANIZER_TOKEN` (unauth → 503)
- [x] FAQ keyboard buttons; honest newsletter waitlist copy; FAQ signing copy local-first
- [x] `/api/canada/ping` health endpoint
- [x] `ORGANIZER_TOKEN` set in CF Pages production + organizer unlock UI + docs
- [x] PoW bot guard on `/api/canada/sign` (`GET /api/canada/pow`)
- [x] Modal focus trap + system cursor on touch/coarse pointers
- [x] Rich social share (`sc-share.js`) — WhatsApp, X, Telegram, OG preview modal

---

## 📥 BACKLOG (full reminder list)

### A. Money & transparent funding 🔐🧑

| ID | Card | Notes |
|----|------|-------|
| A1 | ~~Pick official Lightning destination~~ **DONE** | Live `sherpacarta@breez.tips` (Breez Spark). |
| A2 | ~~Wire Lightning into site~~ **DONE** | `public/data/wallets.json` → `lightning.status: live`; `/status` line corrected 2026-12-29. |
| A3 | **Confirm BTC treasury key custody** | **12,884 sats sit on `bc1qhm5…` (not on the site)**; published taproot `bc1p2e4…` has 0. Seed location unknown — see `docs/TREASURY-RECOVERY-GUIDE.md`. |
| A4 | **Multi-sig plan (when treasury grows)** | Optional 2-of-3; document cosigners. |
| A5 | **Silent Payments (BIP-352)** | Optional privacy donate path; needs SP wallet + address in `wallets.json`. |
| A6 | **Public spend policy** | Short honest “what donations fund” on `/treasury`. |
| A7 | **Do not mix personal/movement funds long-term** | Label wallets clearly. |

### B. Nostr identity 🔐🧑

| ID | Card | Notes |
|----|------|-------|
| B1 | **Confirm official npub story** | giveabit NIP-05 maps `kimi` / `cam` / `_` to same pubkey today — intentional? |
| B2 | **Optional `sherpacarta.org` NIP-05** | `/.well-known/nostr.json` on this domain (not required; parent NIP-05 works). |
| B3 | **No custom Nostr relay required** | Client NIP-07 + public relays enough for now. Relay only if retention/moderation needed. |
| B4 | **Canada Nostr kind 1978** | Keep privacy-first; no identity leakage. |

### C. Canada law-change beachhead ⚖️🧑

| ID | Card | Notes |
|----|------|-------|
| C1 | **Find MP champion** | Authorize House e-petition. |
| C2 | **Get e-### number** | Publish on Parliament site. |
| C3 | **Plug e-### into campaign config** | `data/campaign-canada.json` + UI “Official live”. 🤖 |
| C4 | **5 supporters for e-petition creation** | Process requirement. |
| C5 | **Print federal sheets + field collection** | Organizer path already built. |
| C6 | **Use briefing packs with staffers** | `/briefing` · `/leave-behind` · FR note. |

### D. UK & Europe expansion ⚖️📋

| ID | Card | Notes |
|----|------|-------|
| D1 | **UK legal brief (not Canadian forms)** | UK Parliament petition rules ≠ Commons paper sheets. |
| D2 | **UK hub pages (after D1)** | Mirror structure of `/canada/` carefully. 🤖 |
| D3 | **EU: pick 1–2 pilot member states** | No fake single “EU petition.” |
| D4 | **FR/DE official briefings** | Human-reviewed legal language. |
| D5 | **Entity / nonprofit decision** | Only if raising serious EU/UK funds. |

### E. Product / content honesty 📋🤖

| ID | Card | Notes |
|----|------|-------|
| E1 | **Human-reviewed ES/FR charter bodies** | UI locales exist; full legal text needs humans. |
| E2 | **Real org endorsements only** | Seats open until verified — never invent. |
| E3 | **Press kit PDF export** | Optional polish. |
| E4 | **npm publish packages** | `npm login` + `publish:packages` — **not** required for site load. |
| E5 | **Terser minify fixes** | v5/v6/b3 skip minify — non-blocking. |

### F. Security & ops 🔐

| ID | Card | Notes |
|----|------|-------|
| F1 | **Monitor `hello@giveabit.io`** | Public contact + security.txt. |
| F2 | **Tighten CSP further** | Baseline CSP shipped; refine without breaking YouTube/embed/jsDelivr QR. |
| F3 | **Keep the no-ad-tracker promise** | Page counts go to our own counter. Do not save an IP address with them. |
| F4 | **PETITION_KV hygiene** | Minimal data only; campaign ≠ Parliament IDs. |
| F5 | ~~**Set ORGANIZER_TOKEN**~~ ✅ | Set 2026-07-13 · see `docs/ORGANIZER-TOKEN.md` |
| F6 | ~~**PoW on campaign sign**~~ ✅ | Turnstile optional when keys added · `security.json` |
| F7 | ~~**Modal focus trap**~~ ✅ | `sc-a11y.js` + share modal |
| F8 | **Turnstile keys (optional)** 🧑 | Add `TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY` in CF |

---

## ✅ CURRENT REPOSITORY RELEASE

- [x] Bounded proof lifecycle/status polling and recovery messaging
- [x] Public receipt comparison and redacted evidence export
- [x] Release/public/security/accessibility contract checks
- [x] CI enforcement for repository contracts
- [x] Accessible journey context and offline guidance
- [x] Amendment lifecycle and release-review documentation
- [x] Machine-readable release approval boundaries
- [x] DEMO DATA disclosure bar and demo catalog
- [x] Social/press share surface for WhatsApp, X/Facebook, and Nostr
- [x] External counsel/audit/government/endorsement/custody/translation/archive templates
- [x] Existing-dependency endpoint fixture checks and full repository contract workflow
- [x] Multilingual SEO metadata matrix with human-review states
- [x] Secular/nonpartisan digital-rights framing guidance
- [x] Educational rights taxonomy and article references
- [x] Two enhanced one-minute video scripts and Kimi handoff
- [x] Social/press platform metadata and sharing guidance
- [x] Eight-locale SEO/i18n metadata matrix and review flags
- [x] Rights taxonomy and educational discovery map
- [x] Enhanced one-minute civic and technical video scripts in Kimi handoff
- [x] Full repository contract checks for SEO and rights metadata
- [x] Secular rights education page and rights taxonomy links
- [x] Sitemap/offline coverage for rights education
- [x] Two one-minute video scripts handed off for later production
- [x] SherpaCarta one-minute realistic-presenter brief and script prepared for Kimi
- [x] Silent visual draft published as third landing-page video with explicit DEMO DATA disclosure
- [x] Article reader taxonomy filter, provenance labels, citation copy, and share context
- [x] Reader integration contract check (`check:reader`)

## 🎬 VIDEO AUDIO GATE

- [ ] Resolve licensed/consented young English male voiceover
- [ ] Resolve licensed lyric-free upbeat shanty-inspired music
- [ ] Mix and test intelligibility on mobile speakers
- [ ] Verify replacement MP4 contains an audio stream and synchronized captions
- [ ] Replace the silent draft only after preview approval and rights review

## 📋 TODO (ready / next up)

Ordered for Cam + Kimi focus:

1. **A3** — Confirm BTC key backup/custody (public address is live)
2. **C1–C4** — MP + e-### + 5 supporters
3. **C5** — Print & collect paper (local organizer backup works without token)
4. **F8** — Optional Turnstile keys (PoW works today)
5. **D1** — UK legal brief (after Canada traction)
6. **E1** — Human i18n review
7. **Film** — licensed voice, music, captions; replace silent one-minute draft

Shipped (do not re-open): Lightning `sherpacarta@breez.tips` · NIP-05 `sherpa@sherpacarta.org` · first-choice hero · curated `sc-bundle.js` · lazy share/Nostr/press

---

## 🚧 DOING (external evidence required)

- [ ] Independent legal review and jurisdiction-specific counsel
- [ ] Independent security audit and deployed endpoint testing
- [ ] Government MP sponsorship and official e-###
- [ ] Formal approval authority and verified endorsements
- [ ] Treasury custody/multisig decision
- [ ] Protected Nostr bot/product-key operations
- [ ] Human translation review
- [ ] Independent archive publication and recovery drill

## 🚧 DOING (empty until next session)

_Nothing in flight. Security remediations shipped; remaining work is Cam-gated or optional polish._

---

## 👀 REVIEW / VERIFY (quick live checks)

- [x] https://sherpacarta.org/api/canada/ping → `batch-v3-locked`
- [x] POST `/api/canada/batch` without token → 503
- [x] CSP + X-Frame-Options on HTML
- [ ] https://sherpacarta.org/canada/sign
- [ ] https://sherpacarta.org/status
- [ ] https://sherpacarta.org/treasury
- [ ] https://sherpacarta.org/jurisdictions
- [ ] https://sherpacarta.org/data/wallets.json
- [ ] https://giveabit.io/.well-known/nostr.json?name=kimi
- [ ] https://giveabit.io/.well-known/lnurlp/kimi  ← live LNURL exists; not yet on SC donate UI

---

## 🧊 BLOCKED (explicit)

| Blocked card | Waiting on |
|--------------|------------|
| A2 Wire Lightning UI | A1 Cam picks address |
| C3 e-### in config | C1–C2 MP + Parliament |
| D2 UK pages | D1 legal path |
| A5 Silent Payments | SP wallet from Cam |
| E4 npm publish | Cam `npm login` |

---

## Suggested Kimi actions (M4)

1. Import this board into vault / task system (preserve IDs A1…F4).
2. Do **not** sync aggressive MASTER-BRAIN changes until Cam says go (prior handoff note).
3. When Cam answers A1/B1, open a short M3 ticket: “wire wallets.json + donate UI.”
4. Track Canada field ops (print, MP outreach) outside code.
5. Keep legal honesty: campaign ≠ e-petition until e-### live.

---

## One-page Cam cheat sheet

```
MONEY     BTC live · LN exists on giveabit but NOT wired to sherpacarta · SP later
IDENTITY  NIP-05 sherpa@sherpacarta.org works · confirm pubkey ownership story
CANADA    Code done · need MP + e-### + paper in the wild
WORLD     /jurisdictions scaffold · UK/EU need legal briefs first
CODE      Site healthy · most remaining work is human decisions
```

---

*Safe Harbour · Give A Bit family · rights only expand. Repository checks are not external approval.*
