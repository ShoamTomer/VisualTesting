# Visual Testing — cms.plaee.cloud

Lightweight visual + sanity testing for **https://cms.plaee.cloud/** (the public
"BitMart | Prediction Market" site) using [Playwright](https://playwright.dev)
(TypeScript) for browser automation and [Chromatic](https://www.chromatic.com) for
screenshot storage and pixel diffing.

What it checks:
1. **Visual diffs** — the homepage and one category page (catches misaligned divs / layout shifts).
2. **Category nav** — the top-nav categories (Crypto, Sports, Politics, …) are present.
3. **Number sanity** — key numbers actually render (percentages, `Vol $…`, `Portfolio $…`) and aren't blank.

> The site is **public — no login required**. There are no credentials to manage.

## Setup

```bash
npm install
npx playwright install chromium
cp .env.example .env   # then fill in CHROMATIC_PROJECT_TOKEN
```

`.env` values:

| Var | What |
| --- | --- |
| `CMS_BASE_URL` | `https://cms.plaee.cloud` |
| `CHROMATIC_PROJECT_TOKEN` | from Chromatic (see below) |

## Run the tests

```bash
npm test            # homepage + category tests, produces Chromatic archives
npm run report      # open the Playwright HTML report (screenshots, traces)
```

## Chromatic (visual diffing)

1. Sign up at [chromatic.com](https://www.chromatic.com) (you can log in with GitHub),
   create a project, copy the **project token** into `.env` as `CHROMATIC_PROJECT_TOKEN`.
2. Chromatic ties baselines to git commits, so commit your work first:
   ```bash
   git add -A && git commit -m "visual tests"
   ```
3. Upload archives + run the diff:
   ```bash
   npm run chromatic          # reads CHROMATIC_PROJECT_TOKEN from .env
   # or: npx chromatic --playwright -t <token>
   ```
4. Open the review URL it prints. The **first run is the baseline**; later runs show
   visual diffs to approve or reject.

## Adjusting the tests

To record selectors for new things to check, open the site in Playwright's recorder:

```bash
npm run codegen
```

- `tests/homepage.spec.ts` — homepage snapshot + category-nav + number checks.
- `tests/category.spec.ts` — opens one category (change the `CATEGORY` constant to
  `Sports`, `Politics`, `Culture`, `Economics`, `Companies`, or `"FIFA World Cup"`).

## Layout

```
playwright.config.ts     # single chromium project, desktop 1280×800, baseURL
tests/homepage.spec.ts   # homepage snapshot + nav + number assertions
tests/category.spec.ts   # category snapshot + checks
.env                     # CMS_BASE_URL + Chromatic token (gitignored)
```

## Notes
- **Live data caveat:** this is a real prediction market, so the numbers/percentages
  change between runs. The **layout** visual test is stable; expect Chromatic to flag the
  changing *numbers* as diffs — that's normal, just review/approve them (or we can narrow
  snapshots to stable areas later).
- Desktop only (1280×800) for now. Add a mobile viewport later by adding another project
  in `playwright.config.ts`.
- Never commit `.env` (already gitignored).
