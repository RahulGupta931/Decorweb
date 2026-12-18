# Images — where to put your photos

Put files in this folder (`public/images/`) with **exactly** these names. `.webp` is preferred; `.jpg` and `.png` also work.
No code changes needed: once a file exists it replaces the line drawing and its grey label. Then run `npm run build` again.

Apple-style tip: shoot products on a plain light-grey or white background, centred, with soft shadow. Lights switched on.

## Products (most important)
Each product has 3 photos named after its `slug` in `lib/data.ts`:
- `<slug>-1` main photo (square, 1500×1500), also shown on cards
- `<slug>-2` second angle (shown when hovering a card)
- `<slug>-3` detail / lifestyle shot

Example: `crystal-tier-jhumar-1.webp`, `crystal-tier-jhumar-2.webp`, `crystal-tier-jhumar-3.webp`.

## Home page
| File name | Where | Size |
|---|---|---|
| `hero-main`, `hero-decor`, `hero-furniture` | Hero stage, one per collection (Lighting, Décor, Furniture); transparent PNG or WebP cut-outs work best | 1400×1400 |
| `nav-jhumars`, `nav-lamps`, `nav-side-lamps`, `nav-jhalar-lights`, `nav-table-pots`, `nav-clay-decor`, `nav-ceramics`, `nav-tables`, `nav-chairs`, `nav-accent-furniture`, `nav-festive` | Category strip | 448×336 |
| `banner-jhumars`, `banner-jhalar` | Full-screen banners | 2560×1440 |
| `tile-lamps`, `tile-clay-decor`, `tile-side-lamps`, `tile-table-pots`, `tile-ceramics` | 2-up promo tiles | 1400×1000 |
| `size-18`, `size-24`, `size-30` | Jhumar size guide | 800×600 |
| `room-living-room`, `room-bedroom`, `room-pooja-room`, `room-balcony`, `room-events` | Shop by room | 1800×900 |
| `review-1` … `review-6` | Customer photos (round) | 200×200 |
| `og-image.jpg` | Link preview on WhatsApp | 1200×630 |

## Category pages
`jhumars-hero`, `lamps-hero`, `side-lamps-hero`, `jhalar-lights-hero`, `table-pots-hero`, `clay-decor-hero`, `ceramics-hero`, `tables-hero`, `chairs-hero`, `accent-furniture-hero`, `festive-hero` — 2560×1200.

## About / Contact
`about-founder` (1200×1500), `showroom` (1200×1500).
