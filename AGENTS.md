Website of Robata (branches in Kidapawan, Davao and General Santos): EmDash (a CMS on Astro) with the EmVB visual page builder. See README.md for running and folders, DESIGN.md for the design system.

## Commands

```bash
npm run dev              # Start the Astro dev server on port 4340 (4321 belongs to another project)
npm test                 # Design documents, menu data, search data
npm run typecheck        # astro check
npm run design:push      # Publish design/ to the running site; creates only what is missing
npx emdash types      # Regenerate TypeScript types from a running site
```

The admin UI is at `http://localhost:4340/_emdash/admin`.

## Key Files

| File                     | Purpose                                                                            |
| ------------------------ | ---------------------------------------------------------------------------------- |
| `astro.config.mjs`       | Astro config with `emdash()` integration, database, and storage                    |
| `src/live.config.ts`     | EmDash loader registration (boilerplate -- don't modify)                           |
| `seed/seed.json`         | Schema only: the `pages` collection and site title                                 |
| `emdash-env.d.ts`        | Generated types for collections (auto-regenerated on dev server start)             |
| `src/layouts/Base.astro` | Base layout with EmDash wiring (menus, search, page contributions)                 |
| `src/pages/`             | Astro pages -- all server-rendered                                                 |

## Skills

Agent skills are in `.agents/skills/`. Load them when working on specific tasks:

- **building-emdash-site** -- Querying content, rendering Portable Text, schema design, seed files, site features (menus, widgets, search, SEO, comments, bylines). Start here.
- **creating-plugins** -- Building EmDash plugins with hooks, storage, admin UI, API routes, and Portable Text block types.
- **emdash-cli** -- CLI commands for content management, seeding, type generation, and visual editing flow.

## Documentation

The EmDash docs are available as an MCP server at `https://docs.emdashcms.com/mcp`. When you need to verify an API, hook, config option, field type, or pattern, call `search_docs` against the live documentation rather than relying on training-data recall. The docs reflect current behaviour; assumptions may not.

This template ships with `.mcp.json`, `.cursor/mcp.json`, and `.vscode/mcp.json` so Claude Code, Cursor, and VS Code auto-discover the docs server. Other tools (OpenCode, Windsurf, etc.) need a manual one-time setup -- see [docs.emdashcms.com/docs-mcp](https://docs.emdashcms.com/docs-mcp).

## Rules

- All content pages must be server-rendered (`output: "server"`). No `getStaticPaths()` for CMS content.
- Image fields are objects (`{ src, alt }`), not strings. Use `<Image image={...} />` from `"emdash/ui"`.
- `entry.id` is the slug (for URLs). `entry.data.id` is the database ULID (for API calls like `getEntryTerms`).
- When Astro's cache is enabled, pass content-query hints to `Astro.cache.set(cacheHint)`. Use the `WithCacheHint` variants for site settings, menus, taxonomies, and widget areas rendered by cached routes.
- Taxonomy names in queries must match the seed's `"name"` field exactly (e.g., `"category"` not `"categories"`).

## EmVB and the design

- Pages, header, footer and 404 are EmVB documents. Their code is in `design/`; the live copy is in the database.
- `design:push -- --force` overwrites edits made in EmVB. Ask the user before running it once they have edited the site.
- Content must stay editable in EmVB. Use `public/styles/site.css` only for what EmVB has no setting for.
- Class names follow Client-First. EmVB allows at most 100 site classes.
- Do not invent facts about the restaurant. Facts live in `design/content/`; phone numbers use dashes (0947-382-3747).
- Four font files at most, weights included.
- Never commit `.env`, `data.db` or `uploads/`.
