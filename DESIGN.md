# Design system

The source is [design/site-styles.mjs](design/site-styles.mjs); the live version is EmVB > Site styles.
See it rendered at `/style-guide` (hidden from search engines).

## Idea

Robata means fireside. The site is the grill at night: charcoal grounds, a name that lights up
in warm white, and Robata's own photo of beef over flames, cut out so it burns behind the name. Japanese
headings run downwards in Mincho, in the colour of embers. The logo keeps its white card and red frame.
Corners are square and photos overlap the edges of sections.

## Colour

| Variable | Value | Use |
| --- | --- | --- |
| `background` | `#181513` | Charcoal, the page ground, with the texture `public/patterns/charcoal.webp` |
| `surface` | `#26211E` | Raised sections |
| `border` | `#4A423C` | Lines |
| `text-primary`, `text-secondary` | `#F6F1EA`, `#BDB3A8` | Text |
| `ember` | `#E0A063` | Japanese headings, hovered links |
| `brand-red`, `brand-red-dark` | `#D3161B`, `#A80F14` | Main button and its hover, platter band. Too dark for text on charcoal |

## Type

Four font files, weights included. Do not add a fifth.

- **Antonio 700**, uppercase: h1, h2 and h3. It has no ₱, so never set prices in it.
- **Archivo 400 and 700**: everything else, including prices.
- **Shippori Mincho 600**: Japanese, and the giant ROBATA. Its R, O, B, A and T are our own drawings in the
  same file, with the logo's tall proportions and brush-cut strokes. It has no other Latin letters. To
  change them, edit `design/robata-letters.py` and run it on the font file. `public/fonts` holds kana and the kanji in use (35 KB instead
  of 1.4 MB). Other kanji show in the visitor's own Mincho until the file is cut again.

Sizes grow with the window, from 375 to 1440px: h1 50 to 108, h2 40 to 68, h3 26 to 34, h4 20 to 24,
lead 18 to 21, body 16 to 17, small 14. The giant ROBATA is sized in site.css, from the window's width
and the height the text leaves. `text-style-statement` sets a sentence at h2 size.

## Spacing

`spacing-01` to `07`: 4, 8, 12, 16, 24, 32, 48px. `08`: 48 to 72. `09`: 72 to 128.

## Class names: Client-First

- Utilities use dashes: `text-size-lead`, `background-color-surface`.
- Components use one underscore: `hero_component`, `hero_content`, `menu-nav_link`.
- Variants start with `is-`: `is-secondary`, `is-large`, `is-landscape`.
- Every section: `section_name` > `padding-global` > `container-large` > `padding-section-*`.

EmVB ids allow no underscore, so `hero_component` is `.emvb-k-hero-component` in CSS.

## Components

- **Button**: red. `is-secondary` is an outline. In a branch page's hero, the Messenger button is an icon from 768px up.
- **Sign** (`sign_component`): Japanese, written downwards. `is-large` for a section's own heading.
  Decorative, so always `aria-hidden`.
- **Photo** (`image_wrapper` + `image_cover`): 4:5, or `is-landscape` 4:3, `is-square` 1:1.
- **Action bar** (`action-bar_component`): phones only, in the Footer part: Menu, Platters, Branches.
  The footer keeps 65px free for it.
- **Hero** (`hero_*`): the giant name in front of the fire cutout, then the h1. The letters are a soft white gradient, easy on the eyes beside the flames, and the photo shows faintly through them.
- **Fireside** (`fireside_*`): two photos that overlap the next section.
- **Doorway** (`doorway_*`, `noren_*`): the About hero. The kitchen behind a red noren, the split curtain of a
  Japanese restaurant, with ろばた (robata) on its three panels. The cloth covers the photo's ceiling, so a new photo
  needs its faces below the top quarter.
- **Counter** (`counter_*`): dishes in one row. They pass sideways on a computer; visitors swipe on a phone.
- **Branch card** (`branch_*`): on Home and the food pages, from the "Section: Branches" theme part.
- **Price list**: EmVB's Price list element, styled in site.css.

## Motion

[src/scripts/motion.ts](src/scripts/motion.ts) (GSAP, ScrollTrigger, SplitText) finds these classes on any page:

| Class | What happens |
| --- | --- |
| `hero_component` | ROBATA shrinks into the logo, the fire grows, sparks rise |
| `section_counter` | The dishes pass sideways |
| `text-style-statement` | Words darken one by one, from 50% so they stay readable |
| `doorway_component` | The noren swings away, the kitchen comes closer |
| `room_media` | The lamps come up |
| `image_wrapper` | The photo drifts inside its frame (not inside links) |
| `sign_component` | The characters are written from top to bottom |
| `footer_component` | The waves drift |

- The letters heat up in CSS, so it starts with the first paint.
- The finished state is in site.css, so the page is complete without the script. It does not load for
  visitors who ask for reduced motion, and the EmVB editor shows the plain layout.
- The long scenes are `position: sticky` with their height set in CSS, so nothing jumps when GSAP starts.
- Animate only `transform`, `opacity`, `scrollLeft` and the CSS variables `--light`, `--wave`, `--nav`, `--logo`.

## site.css

Only for what EmVB has no setting for: vertical text, the hero, the overlapping photos, the counter,
the scroll scenes, hover zoom, focus rings, price leaders and the wave pattern. It is written into every
page. EmVB's element rules weigh one class, so a rule that replaces one starts with `.emvb-root`.

## Search titles

`ROBATA | PAGE - What a searcher wants to know`, 60 characters at most or Google cuts it off. Write the whole
title in the page's SEO panel. A page without one shows `ROBATA | PAGE NAME`.
