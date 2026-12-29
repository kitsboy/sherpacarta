# TREASURY-RECOVERY-GUIDE.md — find every sat, prove it, publish it

**Date:** 2026-12-29 · **Owner:** Kimi · **For:** Cam
**Status:** on-chain facts verified against mempool.space the same day. Seed/key locations are **unknown** to agents and must be confirmed by Cam — nothing here asks anyone to paste a seed into chat or a repo.

---

## 1. Inventory — what the chain shows today

| Rail | Address / endpoint | Balance | Last activity | Where it is published |
|---|---|---|---|---|
| **Old on-chain treasury (documented in `docs/KANBAN.md` A3)** | `bc1qhm5ndfjhqxdk3cx0pngyps4f5nnwdckulmge6c8keyf2pk0neqtshjn8ad` (bech32 v0, P2WPKH) | **12,884 sats · unspent** | 1 tx received 2026-04-24 (block time 20:00:36 UTC), txid `3640d2bfe557c0b6fec99a7d689b4dfb1d2b8306ebbbd5750d62305e7d518e3b` | **NOT on the site** — only in `docs/KANBAN.md` |
| **Current published on-chain treasury** | `bc1p2e4c0pnyvkm5dx4c22zkve3f5wtnwhyx496k95a2vwjhy04wg4ds8nj5xq` (taproot P2TR) | 0 sats · 0 txs | — | `/treasury`, `/data/wallets.json` |
| **Lightning** | `sherpacarta@breez.tips` (Breez Spark, non-custodial) | **unknown to agents** — check the Breez app | — | `/treasury`, `/data/wallets.json` |
| Silent Payments | planned | — | — | — |

**The headline gap:** the only sats the movement actually holds (12,884) sit on an address that is **not** on `/treasury`. The page everyone reads shows the new taproot address with 0. That is honest, but incomplete — and the old address has to be found again if we want to move those sats.

---

## 2. What Cam must locate (do not send any of this in chat)

For each address above, the question is the same: **which wallet created it, and where is that wallet's recovery phrase / key file?**

- [ ] `bc1qhm5…` (12,884 sats) — which app made this address? Likely a phone or desktop wallet from April 2026 (Sparrow, Electrum, Blue Wallet, Bitcoin Core, a hardware device…). Find the seed / keystore for that wallet.
- [ ] `bc1p2e4…` (taproot, current) — where is its key? (Sparrow / hardware / other)
- [ ] Breez Spark wallet (`sherpacarta@breez.tips`) — the Breez app on the device that holds its backup/seed; check the in-app balance and backup status there.
- [ ] Any other `sherpacarta` or treasury labels you might have created (exchanges, old LNbits/LND nodes — the registry says the LND/LNbits rail was retired).

---

## 3. Recovery procedure for each seed (no funds move until step 4)

1. **Verify the seed offline.** On an air-gapped or offline machine (Sparrow Wallet is the cleanest; Electrum also fine), restore the wallet from the recovery phrase. **No network needed to see addresses.**
2. **Find the matching address.**
   - For `bc1qhm5…` (P2WPKH): check the native-segwit account (BIP84, `m/84'/0'/0'/0/i`). If it does not appear at index 0–19, scan the next 20–100 addresses, then check legacy (BIP44) and BIP49.
   - For `bc1p2e4…` (P2TR): check the taproot account (BIP86, `m/86'/0'/0'/0/i`), then scan.
   - If the phrase carries a BIP39 **passphrase**, the wallet will be empty without it.
3. **Confirm balance matches** (12,884 sats for the old address). If it matches, the seed is the right one — record only the **xpub/fingerprint + date** in your notes, never the phrase.
4. **Prove and sweep.** Do one of:
   - **Sweep** the 12,884 sats to the published taproot address `bc1p2e4…` (recommended: the transaction itself is the proof, and `/treasury` will show it automatically — no new code). Fees will be low; set a normal fee rate, test the sweep amount first.
   - or if you want to prove control **without moving**: sign a message with the old address in Sparrow and keep the signature file.
5. **Record it.** Add the txid to the treasury ledger and (optional) list the old address on `/treasury` as a closed historical address. Agents can do the copy update once you confirm.

---

## 4. Prove it publicly (what the site can then show)

Today `/treasury` says "Balance 0.00000000 BTC · No transactions yet." After a sweep:

- the page will show the inbound tx from the old address (mempool.space is the source) — **that is on-chain proof, no narrative needed**;
- add a one-line note on `/treasury`: "12,884 sats received 2026-04-24 at the previous treasury address; swept to this address on <date> (txid …)." — Cam approves the wording; Kimi/Sherpa can ship it;
- keep the sweep txid in the treasury doc + `public/data/` if you want it machine-readable.

---

## 5. Seed hygiene (the part that is easy to skip)

- Write the recovery phrase **on paper or steel**, two locations, offline. Never in a repo, cloud note, chat, or password-manager text field you have not verified is encrypted.
- **Test-restore** each seed once, offline, and confirm the same addresses appear — a backup you have never restored is a guess.
- If one seed controls both an old address and a live address, plan a new seed for the live treasury with a clean, separate backup.
- Multi-sig (2-of-3) before the treasury holds more than dust (KANBAN A4).
- Do not mix personal and movement funds in the same seed long term (KANBAN A7).

---

## 6. Open questions (blocking full transparency)

1. Where is the seed for `bc1qhm5…`? (has 12,884 sats)
2. Where is the key for `bc1p2e4…`? (currently 0)
3. What is the Breez Spark balance for `sherpacarta@breez.tips`, and where is its backup?
4. Was any other SherpaCarta address ever funded? (agents found none in the repo/vault; the chain would show them if you give the addresses)
5. Who else knows any of these seeds? (custody answer for `/treasury`)

Agents will not invent answers to these — they stay blank until Cam confirms.
