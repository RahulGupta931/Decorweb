# Images — where to put your photos

Put files in this folder (`public/images/`) with **exactly** these names. `.webp` is preferred; `.jpg` and `.png` also work.
No code changes needed: once a file exists it replaces the line drawing and its grey label. Then run `npm run build` again.

Apple-style tip: shoot products on a plain light-grey or white background, centred, with soft shadow. Lights switched on.

## Products (most important)
Each product's photos are named after its page address in `lib/client-products.ts`:
- `<slug>-1` main photo (square, 1500×1500), also shown on cards
- `<slug>-2` second angle (shown when hovering a card)
- `<slug>-3` detail / lifestyle shot

The products are listed there, one line each. The number of photos is part of the line: change it when you add or remove a photo (0 shows a line drawing).
After changing products or photos, run `npm run catalogue` with the site running to renew the PDF.

Example: `tall-arch-mirror-1.webp`, `tall-arch-mirror-2.webp`.

## Home page
| File name | Where | Size |
|---|---|---|
| `nav-<collection slug>` for each collection in `lib/data.ts` (e.g. `nav-metal-planters`, `nav-terracotta-lighting`) | Lighting, home, garden sections and the menus | 1500×1500 |
| `review-1` … `review-6` | Customer photos (round) | 200×200 |
| `og-image.jpg` | Link preview on WhatsApp | 1200×630 |

## Category pages
`<collection slug>-hero` for any collection (e.g. `metal-lighting-hero`, `ceramic-planters-hero`) — 2560×1200.

## About / Contact
`about-founder` (1200×1500), `showroom` (1200×1500).
