# Design system

The source is [design/site-styles.mjs](design/site-styles.mjs); the live version is EmVB > Site styles.
See it rendered at `/style-guide` (hidden from search engines).

## Idea

Robata's own logo sets the look: black letters in a red frame. The frame comes back as small vertical
**signs** in Japanese, like the boards outside an izakaya. Concrete grey comes from the room, and the
seigaiha waves from Robata's platter menu. Corners are square, grounds are flat and photos lead.

## Colour

| Variable | Value | Use |
| --- | --- | --- |
| `background` | `#ECEBE8` | Concrete, the page ground |
| `surface` | `#FFFFFF` | White sections, header, signs |
| `surface-inverse` | `#141211` | Sumi black sections, footer |
| `brand-red` | `#D3161B` | Main button, sign frame, platter band |
| `brand-red-dark` | `#A80F14` | Main button, hover |
| `text-primary`, `text-secondary` | `#141211`, `#55504B` | Text on light |
| `text-inverse`, `text-inverse-muted` | `#FFFFFF`, `#C4BEB8` | Text on dark |
| `border`, `border-inverse` | `#C9C6C0`, `#47413D` | Lines |

## Type

- **Antonio 700**, uppercase: h1, h2, h3. It has no ₱, so never set prices in it.
- **Archivo 400, 500, 700**: everything else, including prices.
- **Japanese**: the visitor's system font. EmVB cannot import Japanese web fonts (120 files per weight).

Sizes grow with the window, from 375 to 1440px: h1 50 to 108, h2 40 to 68, h3 26 to 34, h4 20 to 24,
lead 18 to 21, body 16 to 17, small 14.

## Spacing

`spacing-01` to `07`: 4, 8, 12, 16, 24, 32, 48px. `08`: 48 to 72. `09`: 72 to 128.

## Class names: Client-First

- Utilities use dashes: `text-size-lead`, `background-color-sumi`.
- Components use one underscore: `hero_component`, `hero_content`, `menu-nav_link`.
- Variants start with `is-`: `is-secondary`, `is-on-dark`, `is-landscape`.
- Every section: `section_name` > `padding-global` > `container-large` > `padding-section-*`.

EmVB ids allow no underscore, so `hero_component` is `.emvb-k-hero-component` in CSS.

## Components

- **Button**: red. `is-secondary` outlines it on light grounds, `is-on-dark` on black and red.
- **Sign** (`sign_component`): one per section at most. Decorative, so always `aria-hidden`.
- **Photo** (`image_wrapper` + `image_cover`): 4:5, or `is-landscape` 4:3, `is-square` 1:1.
- **Action bar** (`action-bar_component`): phones only, in the Footer part. Menu, Call, Messenger and
  Directions stay under the thumb. The footer keeps 65px free for it.
- **Price list**: EmVB's Price list element, styled in site.css.

## site.css

Only for what EmVB has no setting for: vertical text, the full-bleed hero photo, hover zoom, focus
rings, price leaders and the wave pattern. EmVB writes left and right as `inline-start` and
`inline-end`, which become top and bottom in vertical text, so sign padding is set there too.
