# Physics Alumni Society, Madras Christian College

Redesigned website, built with [Astro](https://astro.build) and published to GitHub Pages on every push to `main`.

## Turning on the site (once)

In the repository's **Settings > Pages**, set **Source** to **GitHub Actions**. On a free GitHub plan the repository must be public for Pages to work.

## Editing

| To change | Edit |
|---|---|
| Lectures, meets, donors, scholarships, committee | the files in `src/data/` |
| The two articles | `src/content/` |
| Meet date and venue, email, payment link | `src/site.ts` (also `src/pages/meet-2027.astro` and `public/meet-2027.ics`) |
| Photographs | `src/assets/img/` |

## Running it locally

```
npm ci
npm run dev
```

`npm run build` then `npm run check` verifies that no internal link is broken.

## Before this becomes the official site

- Set `NOINDEX` to `false` in `src/site.ts` so search engines list it.
- Set `SITE_URL` and `BASE_PATH` if it moves to another address.
