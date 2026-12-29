# Deployment — sherpacarta

**Production:** https://sherpacarta.org
**GitHub:** https://github.com/kitsboy/sherpacarta (branch: `main`)
**Deployer:** Cloudflare Pages ↔ GitHub integration — **every push to `main` builds and publishes**. There is no wrangler step and no deployed credential.

## Cold, repeatable deploy flow

```bash
cd <checkout> && git pull                     # main, clean
# make edits, bump SW cache + ?v= + BUILD together
npm run check:public && npm run check:release # (all check:* gates; see package.json)
git add -A && git commit -m "…" && git push origin main
# verify the NEW build string is served — never trust "action was green":
curl -s https://sherpacarta.org/ | grep -oE "BUILD [0-9]+|v=[0-9]+"
curl -s https://sherpacarta.org/sw.js | grep -oE "sherpacarta-v[0-9.]+"
```

Current stamps: BUILD **812** · SW **v9.16** · asset **v=927**.

## What each workflow does

- `.github/workflows/deploy.yml` — builds the commit and polls production until the new SHA is live (verification guard, not the deployer).
- `repository-contracts.yml`, `security-contracts.yml`, `trust-checks.yml`, `lighthouse.yml` — honesty gates on push.

## Notes

- Version stamps are hand-managed in `?v=` query strings and `const CACHE` in `public/sw.js`. Bump both on any JS/CSS/HTML change.
- Never add `_redirects` rules that loop (`/path /path.html 200`). Prefer extensionless links.
- Break-glass manual deploy exists (`workflow_dispatch`), needs repo secret `CLOUDFLARE_PAGES_TOKEN` — fallback only.
- Full detail: `SOURCE-OF-TRUTH.md`.
