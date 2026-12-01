# AGENTS.md — homesintulesprings.com

Next.js 15 App Router with `output: 'export'`: every page is static HTML in `out/`. Vercel deploys `main` to Production at https://www.homesintulesprings.com/ (the apex redirects to `www`). npm only; `package-lock.json` is the lockfile.

## Build and live checks

```bash
npm ci
npm run build                                               # static export in out/
npx serve out -l 4173 &                                     # clean URLs, like Vercel
node scripts/live-checks.mjs --base http://localhost:4173   # before pushing
node scripts/live-checks.mjs                                # production
```

`scripts/live-checks.mjs` crawls every sitemap URL and fails on: a non-200 or redirected URL, anything but one H1, JSON-LD that does not parse or holds a raw `<`, AggregateRating or Review markup, FAQ JSON-LD that is not visible on the page, a phone number missing from `scripts/live-checks.config.json`, a page without 702-500-1942, and a broken `llms.txt`. Long titles and metas, canonical mismatches, and dead Calendly links are warnings only.

`.github/workflows/live-checks.yml` runs the production check after every successful Production deployment. Run it by hand from the Actions tab, with an optional public `base` URL.

## Ship rules

- Before pushing, run `git fetch origin main`. If `main` moved since you started, rebase, rebuild, and re-run live checks. Where you and another agent changed the same lines, keep theirs and re-plan yours. Never force-push `main`.
- Every new fact (price, count, date, ZIP, HOA fee, builder, statistic) needs a source. Put the source sentence, URL, and the date you read it in the commit message. ZIP claims need an MLS number or the builder's sales-office address.
- 702-500-1942 is this site's tracking line (Dr. Jan Duffy's decision, Dec 1, 2026). Phone changes need her approval. When she approves one, update `allowedPhones` in `scripts/live-checks.config.json` in the same commit.
- The home FAQ lives in `lib/home-area-faq.ts`. Render the visible FAQ and the FAQPage JSON-LD from that one module. No visible FAQ, no FAQPage markup.
- Escape `<` as `\u003c` inside JSON-LD strings. No AggregateRating or Review markup.
- Fair Housing: no protected-class references or proxies (family-friendly, safe or secure neighborhood, good schools, exclusive or established community). Describe square footage, amenities, school names, and commute times instead. Name schools without ratings or rankings.
- Do not modify `components/idx/*` without explicit approval.
