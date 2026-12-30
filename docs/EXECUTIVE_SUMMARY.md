# SherpaCarta — Executive Summary

**The Global Digital Magna Carta for the 21st Century**  
**Version 2.0 — 2026**

---

## The Problem

The digital revolution has created unprecedented powers of surveillance, control, and behavioral manipulation by both states and private corporations whose market capitalizations exceed the GDP of most nations.

Existing frameworks (GDPR, national laws, the original Magna Carta tradition) are:

- Geographically limited
- Outdated for AI, algorithmic decision-making, and surveillance capitalism
- Not binding on the dominant private platforms
- Fragmented and unenforceable across borders

**8 billion people lack a unified, living declaration of digital human rights.**

---

## The Solution: SherpaCarta v2.0

SherpaCarta is a **living, globally-signed charter** of 114 articles protecting privacy, data sovereignty, freedom of expression, and algorithmic rights for every human on Earth.

It synthesizes:

- The 1215 Magna Carta (rule of law over arbitrary power)
- The 1948 Universal Declaration of Human Rights
- The 2011 Icelandic Constitutional Bill (first crowdsourced constitution)
- Modern realities of AI, surveillance capitalism, and platform power

**Key innovations in v2.0:**
- Explicitly binds corporations and algorithms, not just states
- "Privacy by Design" as mandatory default (Art. 11)
- Full data sovereignty + right to be forgotten with teeth (Art. 12, 47)
- Right to algorithmic transparency and protection from algorithmic discrimination (Art. 61–62)
- Internet access as a fundamental utility right (Art. 22)
- Living document clause: rights may only expand, never contract (Art. 114)

---

## Current status (29 December 2026)

- **114** articles live in `data/charter.json` (v2.0) with generated API, exports, and sitemap
- **Canonical hash** = `SHA-256(charter.txt)` = `1221d748778836ee…d6ab09e5`; served at `/api/v1/hash.json`, printed in the footer, reproducible with `sha256sum charter.txt`
- **Charter stamped and confirmed on Bitcoin** — Satohash stamp `307e2f8a-b1ea-407d-adb8-a338430a916a`, **block 982,210** (verified via the family verify API, `verified:true`); receipt `/data/charter-stamp.json` + `.ots`
- **About** (`/about` — "no legal entity yet") and **FAQ** (`/faq`) pages published
- **Product identity**: NIP-05 `sherpa@sherpacarta.org`; Lightning live at `sherpacarta@breez.tips`; on-chain treasury `bc1p2e4c0pn…j5xq` (0 sats today; earlier address `bc1qhm5…` holds 12,884 sats — see `docs/TREASURY-RECOVERY-GUIDE.md`)
- **Canada campaign**: 4 public-mandate commitments (self-reported, rate-limited, not identity-verified); paper, official and organizer paths live
- **Local-first signing** stores the general commitment in the browser by default
- Public API, MCP server, embed widget, treasury, status, security, support, and accessibility surfaces
- Open source, CC0 public domain, Bitcoin-funded, with claims constrained by published evidence

Counts, endorsements, official status, and Bitcoin confirmation must be read from current source records—not marketing copy.

---

## Strategic Positioning

SherpaCarta is **not**:

- A treaty or binding legislation (yet)
- A corporate or government initiative
- Another compliance checkbox

SherpaCarta **is**:

- A moral and political declaration that creates precedent
- A tool for activists, legislators, journalists, and citizens
- A living document that can evolve into enforceable norms and law
- The spiritual and practical successor to the Magna Carta for the digital age

**Tagline:**  
"Privacy is not a feature. It is a birthright."

---

## Canada & BC Challenge (First Jurisdiction)

SherpaCarta launches globally but pilots law-change in **Canada and British Columbia**:

- Model Digital Rights Act language for BC legislature
- Federal PIPEDA modernization reference framework
- Municipal Safe Harbour adoptions
- Every official version stamped on Bitcoin via [Satohash](https://satohash.io/stamp?ref=sherpacarta)

Full strategy: [docs/CANADA-BC-CHALLENGE.md](CANADA-BC-CHALLENGE.md)

---

## Participation Stack (v2.1)

| Layer | Technology | Purpose |
|-------|------------|---------|
| Read & sign | Local browser | No ad trackers. Page counts go to our own counter. IP not saved. |
| Edit drafts | localStorage | Living document (Art. 114) |
| Public discourse | Nostr (NIP-07) | Amendments & comments |
| Proof of existence | Satohash / Bitcoin timestamp workflow | Hash/time evidence; not a legal certification |
| Funding | Bitcoin on-chain | Sovereign, transparent |

---

## Call to Action

1. **Sign the Charter** at sherpacarta.org (local + optional Nostr)
2. **Stamp** the charter hash through Satohash when desired; pending is not Bitcoin-confirmed
3. **Propose amendments** — rights only expand (Art. 114)
4. **Share** — especially with BC/Canada policymakers
5. **Fund** via Bitcoin (`bc1qhm5ndfjhqxdk3cx0pngyps4f5nnwdckulmge6c8keyf2pk0neqtshjn8ad`)

---

## Governance & Funding

- Volunteer-run; current geographic claims must be independently documented before publication
- Bitcoin donations only (published on-chain)
- CC0 1.0 Universal — No rights reserved. Copy, translate, adapt freely.
- Annual global review + 90-day public amendment process with supermajority ratification

---

## Why Now

Technology (especially generative AI and ubiquitous surveillance) is moving faster than any legal system. The window to establish baseline digital dignity before normalization of mass behavioral control is closing.

SherpaCarta asserts the minimum standards of human dignity in the digital age — before it is too late.

**This is the document we needed in 2010. We are publishing it in 2026. Better late than never. But not much later.**

---

*For the full 114 articles, interactive browser, rights calculator, and signing wall, visit https://sherpacarta.org/*

*Built in public. Powered by conscience. Funded by Bitcoin.*

---
**Diligence pack:** [docs/diligence/](../diligence/) (investor + architecture + ask)
