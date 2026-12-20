# Robata

Website of Robata, the Japanese grill and izakaya by Chef Alexander Sebastian, with branches in
Kidapawan City, Davao City (two) and General Santos City. Built with [EmDash](https://docs.emdashcms.com) (CMS on Astro) and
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
| Address, hours, phone | Pages VisualBuilder > the branch's page, and Theme Builder > Footer and Section: Branches |
| Header and phone menu | Theme Builder > Header, Mobile menu |
| Phone action bar | Theme Builder > Footer |
| Colours, fonts, sizes | EmVB > Site styles (see [DESIGN.md](DESIGN.md)) |

Prices also appear on Home (the opening and the "From ₱…" lines). Hours, addresses and phones also feed
the search data ([design/content/business.mjs](design/content/business.mjs)). Change them there as well.

## Folders

```
design/            The design as code
  content/         Business facts, menu and platters, alt text of the photos
  lib/             Builders for EmVB elements
  media/           Photos and logo
  pages/           One file per page
  theme/           Header, footer, mobile menu, branches section, 404
  site-styles.mjs  Colours, type, spacing and classes
  push.mjs         Publishes all of it through the API
public/            site.css (only what EmVB cannot do), Mincho font, patterns, favicon
seed/              EmDash schema
src/               Astro layout, routes, scroll motion (scripts/motion.ts), headers, search data
```

## Before going live

- Confirm the hours, menu and prices with Robata. They come from its Facebook page: the menu from
  July 2026, the platters from December 2026, and hours that Facebook marks as about two years old.
- Ask Robata for the menus and prices in Davao and General Santos (the site has Kidapawan's), the hours on
  Tulip Drive, and which phone number General Santos uses: its page and a post disagree.
- After the launch, add the site to Google Search Console with `/sitemap.xml`, and link each branch's
  Google Business Profile and Facebook page to its own page here (such as `/kidapawan`).
- Set `EMDASH_DATA_DIR` to a folder on a persistent volume, and `EMDASH_SITE_URL` to the public address.
  Both must also be set when you run `npm run build`: the build fixes the folder, and without the address
  photos are not resized.
- Let the host or proxy compress `.js` and `.css` files. The site compresses only its pages.
- Put a CDN in front of `/_image` if you can. Photos are resized on request and may be cached for good.
- Keep the same `EMDASH_ENCRYPTION_KEY`, and never commit `.env`.
- Back up `data.db` and `uploads/`. They hold the site and are not in git.
