# SherpaCarta Platform Roadmap

**Version 4.0 — 2026-12-29**

<!-- docs:facts:start -->
**BUILD:** 815 · SW **v9.19** · asset **v=930** · **114** articles · sitemap **46** clean URLs
**Canonical hash:** `SHA-256(charter.txt)` = `1221d748778836eedb59b67494b956ffef3a315ec89706126fbfb5cbd6ab09e5`
**Stamp:** `307e2f8a` — **confirmed · block 982210** · verify https://satohash.io/verify/307e2f8a-b1ea-407d-adb8-a338430a916a · `/data/charter-stamp.json`
**Rails:** on-chain BTC live (`bc1p2e4c0pny…`) · Lightning live (`sherpacarta@breez.tips`) · Silent Payments planned
<!-- docs:facts:end -->

**Language policy:** English first. International expansion second.

*Verified against the live site and `main` on 2026-12-29. Where a row changes, the deploy log in `LATEST-UPDATE.md` is the source.*

---

## Vision

Build the defining civic document of the 21st century: a **living, editable, timestamped, globally discussable** charter of digital human rights — from moral declaration to enforceable law, starting in **Canada and British Columbia**.

---

## Phase 1 — Foundation ✅ (Q3 2026)

| Deliverable | Status | Notes |
| --- | --- | --- |
| Single-page charter experience | ✅ Live | sherpacarta.org |
| Architecture split (CSS/JS) | ✅ | `sc-main.css`, `sc-core.js`, `sc-bundle.js` |
| Bitcoin donation address | ✅ | On-chain treasury `bc1p2e4c0pn…j5xq` (0 sats today) |
| Lightning | ✅ Live | `sherpacarta@breez.tips` (Breez Spark, 2026-08-27) |
| Canada / BC Challenge section | ✅ | Main site + `/canada/` pages |
| Canada petition system | ✅ | Passkey, Nostr, Satohash, paper sheets |
| Treasury dashboard | ✅ | `/treasury` + mempool.space |
| Bug bounty page | ✅ | `/security` |
| Docs: mission, marketing, SEO, deployment, roadmap, handoff | ✅ | `docs/` (refreshed 2026-12-29) |
| Local signing | ✅ | localStorage, on-device only |
| OpenTimestamp via Satohash | ✅ | **Charter stamped and confirmed in Bitcoin block 982,210** (2026-12-29, stamp `307e2f8a…`; receipt `/data/charter-stamp.json` + `/data/charter.txt.ots`) |
| Canonical release hash | ✅ | `SHA-256(charter.txt)` = `1221d748778836ee…d6ab09e5` — `/api/v1/hash.json`, footer, one reproducible fingerprint |
| sitemap.xml + robots.txt | ✅ | **46 clean URLs** with lastmod (no `.html` redirects) |
| About + FAQ pages | ✅ | `/about` (states "no legal entity yet"), `/faq` (10 Qs) |

---

## Phase 2 — Participation Layer ✅ (complete)

| Deliverable | Status | Notes |
| --- | --- | --- |
| Nostr sign-in (NIP-07) | ✅ | Extension-based identity |
| Amendment proposals | ✅ | Local + Nostr kind 1, `/amendments` |
| Charter version hashing | ✅ | Canonical `charter.txt` hash; Satohash stamp `307e2f8a…` |
| Full 114-article charter | ✅ | `data/charter.json` (v2.0) |
| Press room | ✅ | `/press` — no coverage claimed; kit, not a clip file |
| Press kit | ✅ | `/press-kit` (boilerplate, one-liner, assets, print-to-PDF) |
| FAQPage JSON-LD | ✅ | Static in `<head>` (10 Qs) + DOM sync |
| Public identity | ✅ | NIP-05 `sherpa@sherpacarta.org` (product) · no internal ops names on public pages |
| Verify surface | ✅ | `/verify` asks the family verify API; pending ≠ confirmed |

**Nostr architecture:**

- Identity: NIP-07 (Alby, nos2x, Primal) · product NIP-05 `sherpa@sherpacarta.org`
- Canada signatures: kind 1978 with merkle root
- Amendments: kind 1, tags `t=sherpacarta`, `t=amendment`
- Relays: `relay.damus.io`, `nos.lol`, `relay.snort.social`, `relay.nostr.band`

---

## Phase 3 — Canada & BC Legal Challenge (Q4 2026 – 2027)

See **[CANADA-BC-CHALLENGE.md](CANADA-BC-CHALLENGE.md)**.

| Deliverable | Status | Notes |
| --- | --- | --- |
| Campaign pages | ✅ | `/canada/`, `/canada/bc/`, `/canada/sign`, `/canada/paper`, `/canada/official`, `/canada/organizer`, `/canada/proof`, `/canada/about`, `/canada/join` |
| Moral sign + proof | ✅ | `sc-petition-canada.js` · **4 public-mandate commitments** (self-reported, rate-limited, not identity-verified) |
| Satohash template | ✅ | Local JSON — `sherpacarta-canada-referendum-v1` |
| Federal e-petition | ⏳ | Needs MP sponsor + e-### number |
| MLA/MP briefing packages | ✅ | `EXECUTIVE_SUMMARY`, `CANADA-BC-CHALLENGE`, `/briefing`, `/leave-behind` |
| Municipal Safe Harbour pilots | ⏳ | Vancouver, Victoria — `/bc/safe-harbour` |
| Paper petition programme | ✅ | `/canada/paper` + batch API (organizer token gated) |

---

## Phase 4 — Global Scale (2027+)

| Deliverable | Status | Notes |
| --- | --- | --- |
| Public JSON API | ✅ | `/api/v1/` — 114 articles, hash, OpenAPI |
| MCP server | ✅ | `packages/sherpacarta-mcp` (stdio) |
| npm SDK | ✅ Local | `@giveabit/sherpacarta` — publish pending |
| Embed widget | ✅ | `embed.js` |
| Jurisdictions map | ✅ | `/jurisdictions` + `data/jurisdictions.json` — CA live, UK/EU planned |
| Wallets registry | ✅ | `data/wallets.json` — BTC live, **LN live**, SP planned |
| Live status probes | ✅ | `/status` browser-side checks |
| Full charter i18n | ⏳ | English-only on purpose; French Canada briefing (`/briefing-fr`) is a separate page |
| Dedicated locale routes | ⏳ | No `/es/` `/fr/` routes; parked language grid removed 2026-12-29 |
| Rights calculator | ✅ | `/calculator` |
| Archive + citation | ✅ | `/archive`, `/cite` — citation carries version + hash record |
| UK petition path | ⏳ | After Canada traction — UK-specific legal brief |
| EU pilot states | ⏳ | Pick 1–2 + FR/DE briefings |
| Public signature ledger | ⏳ | Privacy-preserving aggregate counts (Canada campaign is the first) |
| Organization endorsement portal | ⏳ | `/coalition` — seats by invitation, nothing listed until signed and verified |
| Annual global council (Art. 114) | ⏳ | Nostr + on-chain minutes |
| Silent Payments address | ⏳ | Optional privacy-preserving donate path |

---

## Phase 5 — Trust & Verification ✅ (2026-12-29 trust pass)

| Deliverable | Status | Notes |
| --- | --- | --- |
| One reproducible document hash | ✅ | `sha256sum charter.txt` = `/api/v1/hash.json` = footer = Stamp button |
| Charter stamped on Satohash | ✅ confirmed | Stamp `307e2f8a-b1ea-407d-adb8-a338430a916a` — Bitcoin **block 982,210** (block time 2026-12-29T20:41:32Z); verify returns `verified:true`; `.ots` in `/data/charter.txt.ots` |
| Verify API | ✅ | `POST https://api.satohash.io/api/verify` — unknown hash → 404 + `{verified:false}` (renders "Not proven") |
| Public health widget | ✅ | Homepage "Satohash API: Online" (fixed 2026-12-29) |
| Honest disclosure notes | ✅ | Visitor-facing notes on treasury / security / jurisdictions / nostr / press — no internal QA banners |
| Static structured data | ✅ | WebSite, CreativeWork, Organization, FAQPage JSON-LD in `<head>` |
| Accessibility touch targets | ✅ | Footer/legal links ≥ 24 px |
| Treasury transparency | ✅ / ⏳ | Page shows 0 sats on the published address by design; **12,884 sats sit on the earlier address `bc1qhm5…`** — recovery guide `docs/TREASURY-RECOVERY-GUIDE.md` |

---

## In flight (Kanban, 2026-12-29)

- **Parked-page reframes** (card t_f3fdd816): `/cite` promote · `/coalition` sharpen · `/map` → Organizing Map · `/film` → "Why digital rights matter"
- **Treasury custody**: old address seed location + sweep to the published taproot address (Cam)

---

## Editable Document Model

| Mode | Who | Where stored | Published |
| --- | --- | --- | --- |
| Read | Everyone | CDN | Public |
| Edit (draft) | Anyone | localStorage | Private |
| Propose amendment | Signatories | localStorage + Nostr | Optional public |
| Ratify | Organizations | Future council UI | On-chain + OTS |

**Rules (Art. 114):** Rights may only expand, never contract.

---

## API & MCP (Live)

```
GET  /api/v1/charter.json        — full charter index
GET  /api/v1/articles/art-N.json — single article
GET  /api/v1/hash.json           — canonical SHA-256 of charter.txt + stamp record
GET  /api/v1/index.json          — endpoint catalog
GET  /api/v1/openapi.json        — OpenAPI spec
```

**MCP tools:** `search_charter`, `get_article`, `get_pillar_summary`, `link_satohash_stamp`

**Publish:** `npm run publish:packages` (requires `npm login`)

---

## What NOT to do yet

- Full backend with user accounts
- Forced Nostr login to read charter
- Machine-translated binding legal text without human review
- Any page that implies global signup totals — local signatures never leave the device; only the Canada campaign counts commitments, and they are self-reported
- Publishing an internal agent name or personal alias as the product identity

---

*Part of the [Give A Bit](https://giveabit.io/) family.*
