# SherpaCarta — Read. Sign. Verify. (65 s homepage film)

**Built:** 2026-12-29 · **Runtime:** 65.0 s · **Format:** 1920×1080, 30 fps · **Voice:** TTS (calm documentary) · **Captions:** burned in
**Placed:** homepage `#watch` (top 20%, after the transparency card) + `/film` own-film card

## Script (voiceover)

1. The internet runs on rules. Most of them were written to serve someone else.
2. SherpaCarta is a charter — a hundred and fourteen short articles for digital life. Privacy. Access. Free expression. And control of your own data.
3. It isn't law. It's a declaration. Free, public domain — and open to change. Rights can only expand, never shrink.
4. Signing takes thirty seconds. It stays on your device. Nothing leaves your browser.
5. And the text is checkable. Every page prints its one fingerprint — a SHA-256 hash. Download the file, run one command, compare.
6. That same fingerprint goes to Satohash, so its age can be anchored on Bitcoin. And the status is shown honestly: pending, or confirmed.
7. Read it. Sign it. Verify it. SherpaCarta dot org.

Voice starts at 0.60 / 6.62 / 18.07 / 29.56 / 36.02 / 46.93 / 57.49 s (sum 58.75 s of voice inside 65 s).

## Scenes

| # | In | Out | On screen |
|---|----|-----|-----------|
| S1 | 0.00 | 6.40 | Fine-print "terms" wall fades up; serif question "Who wrote the rules?" |
| S2 | 6.35 | 17.80 | "SherpaCarta" · 114 · four pillars (Privacy, Access, Free expression, Your data) with article refs |
| S3 | 17.80 | 29.30 | "Not law." → "A declaration." · CC0 badge · "Rights may only expand — never shrink." (Art. 114) |
| S4 | 29.30 | 35.80 | Sign card: field → "Sign locally" → "Signed on this device ✓" → "No account · no server · nothing leaves your browser" |
| S5 | 35.80 | 46.70 | Fingerprint `1221d748778836ee…d6ab09e5` in 4 lines · `$ sha256sum charter.txt` · check ✓ |
| S6 | 46.70 | 57.30 | Hash → Satohash stamp `307e2f8a` → Bitcoin block PENDING · "No checkmark until Bitcoin says so." |
| S7 | 57.30 | 65.00 | "Read it. Sign it. Verify it." → sherpacarta.org |

## Truth rules kept on screen

- "It isn't law. It's a declaration." — never "law".
- The stamp is shown as **PENDING** (Satohash stamp `307e2f8a`, status pending at render time); no checkmark is drawn for Bitcoin.
- Hash shown is `SHA-256(charter.txt)` — the same value as `/api/v1/hash.json` and the site footer.

## Rebuild

```bash
cd video/read-sign-verify
npx hyperframes check
npx hyperframes render --quality delivery -f 30 -o out.mp4 --background
ffprobe -v error -show_entries format=duration -of csv=p=0 out.mp4
# poster (10.5 s frame) and deploy copy
ffmpeg -y -ss 10.5 -i out.mp4 -frames:v 1 -vf scale=1280:-2 -q:v 3 ../../public/video/read-sign-verify-poster.jpg
cp out.mp4 ../../public/video/read-sign-verify.mp4
```

VO files are `vo/01.mp3 … vo/07.mp3` (OpenAI TTS, speed 0.95, calm-documentary instructions). Fonts are self-hosted copies of the site's `public/fonts/` (cormorant 400/700, outfit 400/600, dmmono 400/500) so the render needs no network fonts.
