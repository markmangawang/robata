# Robata Kidapawan

Website of Robata, the Japanese grill and izakaya by Chef Alexander Sebastian on Quezon Boulevard,
Kidapawan City. Built with [EmDash](https://docs.emdashcms.com) (CMS on Astro) and
[EmVB](https://emvb.dev) (visual page builder). Node, SQLite, local uploads.

## Run it

Needs Node 22.23.4 or newer.

```bash
npm install
npm run dev            # http://localhost:4340
```

On a new computer the database is empty:

1. Open http://localhost:4340/_emdash/admin and create your account.
2. Open **Pages VisualBuilder** and press **Set up EmVB**.
3. Run `npm run design:push` to publish the design, photos and pages.

If `.env` is missing, create it with `npx emdash secrets generate --write .env`.

| Command | Does |
| --- | --- |
| `npm test` | Checks the design documents, menu data and search data |
| `npm run typecheck` | Type check |
| `npm run build`, `npm start` | Production build and server |
| `npm run design:push` | Creates what is missing on the site, and changes nothing else |
| `npm run design:push -- --force` | **Overwrites** styles, theme parts and pages, including edits made in EmVB |

## Edit the site

Everything on the pages is edited in the admin, not in code.

| To change | Go to |
| --- | --- |
| Dishes and prices | Pages VisualBuilder > Menu, then click a price list |
| Platters | Pages VisualBuilder > Platters, and the short list on Home |
| Address, hours, phone | Pages VisualBuilder > Visit, and Theme Builder > Footer and Section: Visit |
| Header and phone menu | Theme Builder > Header, Mobile menu |
| Phone action bar | Theme Builder > Footer |
| Colours, fonts, sizes | EmVB > Site styles (see [DESIGN.md](DESIGN.md)) |

Prices and hours also appear on Home (the opening and the "From ₱…" lines) and in the search data
([design/content/business.mjs](design/content/business.mjs)). Change them there as well.

## Folders

```
design/            The design as code
  content/         Business facts, menu and platters
  lib/             Builders for EmVB elements
  media/           Photos and logo
  pages/           One file per page
  theme/           Header, footer, mobile menu, visit section, 404
  site-styles.mjs  Colours, type, spacing and classes
  push.mjs         Publishes all of it through the API
public/            site.css (only what EmVB cannot do), pattern, favicon
seed/              EmDash schema
src/               Astro layout, routes, security headers, search data
```

## Before going live

- Confirm the hours, menu and prices with Robata. They come from its Facebook page: the menu from
  July 2026, the platters from December 2026, and hours that Facebook marks as about two years old.
- Set `EMDASH_DATA_DIR` to a folder on a persistent volume, and `EMDASH_SITE_URL` to the public address.
- Keep the same `EMDASH_ENCRYPTION_KEY`, and never commit `.env`.
- Back up `data.db` and `uploads/`. They hold the site and are not in git.
