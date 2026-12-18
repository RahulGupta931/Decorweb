---
name: Decor House — Lamps, Jhumars, Jhalar Lights & Clay Decor
description: Full-width, cinematic home decor dealer website with a Tesla-style navigation and section rhythm, 3D scroll motion, and reserved image slots.
colors:
  primary: "#C8A15A"        # brass / warm gold (lamp light)
  secondary: "#B5643C"      # terracotta (clay decor)
  background: "#0F0D0B"     # night: makes lights glow
  surface: "#1A1714"
  light-bg: "#F6F1EA"       # cream, for daytime / clay sections
  text: "#F4EDE3"
  text-dark: "#24201C"
  muted: "#A39A8F"
typography:
  display:
    fontFamily: Fraunces
    fontFamilyStack: "\"Fraunces\", Georgia, \"Times New Roman\", serif"
    fontSize: clamp(44px, 7vw, 104px)
    fontWeight: 500
  heading-1:
    fontFamily: Fraunces
    fontSize: clamp(36px, 5vw, 64px)
    fontWeight: 500
  heading-2:
    fontFamily: Manrope
    fontFamilyStack: "\"Manrope\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif"
    fontSize: 28px
    fontWeight: 600
  heading-3:
    fontFamily: Manrope
    fontSize: 20px
    fontWeight: 600
  body:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: 450
rounded:
  md: 8px
  button: 4px               # Tesla-style, near-square buttons
  card: 12px
components:
  button:
    primary:
      background: "#C8A15A"
      color: "#0F0D0B"
      radius: 4px
      padding: "12px 32px"
      minWidth: 240px
      fontSize: 14px
      fontWeight: 600
    secondary:
      background: "rgba(244,237,227,0.85)"
      color: "#24201C"
      radius: 4px
      padding: "12px 32px"
      minWidth: 240px
  card:
    background: "#1A1714"
    radius: 12px
    padding: 16px
    border: "1px solid rgba(244,237,227,0.12)"
  link:
    color: "#F4EDE3"
    textDecoration: none
    fontWeight: 500
---

# Decor House — Website Design & Implementation Plan

> "Decor House" is a placeholder brand name. Replace it everywhere once the final name is fixed.

---

## 1. Goal

A full-width, cinematic showroom website for a **home decor dealer** selling:

| Category | Examples |
|---|---|
| Lamps | Table lamps, floor lamps |
| Side Lamps | Bedside lamps, wall sconces |
| Jhumars | Chandeliers (crystal, brass, modern) |
| Jhalar Lights | Hanging fringe lights, festive string lights |
| Table Pots | Ceramic / metal planters and decorative pots |
| Clay Decor | Terracotta diyas, vases, idols, handmade décor |

**What the site must do**

1. Make the products look premium through light, motion and big photography.
2. Get enquiries: WhatsApp, call, and a dealer / bulk enquiry form (this is a dealer, not an online checkout store).
3. Let customers browse by category.
4. Be easy to update: images go into fixed slots with known names and sizes.

**Out of scope for v1:** cart, payments, user accounts, CMS. (Can be added in Phase 2 if needed.)

---

## 2. Inspiration: what we take from Tesla.com

| Tesla pattern | How we adapt it |
|---|---|
| Transparent top nav over full-screen hero; logo left, menu centre, utility links right | Same. Logo left, categories centre, "Enquire" + WhatsApp icon right. Nav turns solid on scroll. |
| Hover on a nav item opens a **full-width flyout panel** with product thumbnails | Hovering "Lighting" or "Decor" opens a panel showing each category as an image tile with name + "Explore" link. |
| Every section is **one full screen** (100vh), one product, big title, 2 buttons at the bottom | Each category gets one full-screen section: title, one-line tagline, buttons **"Explore Collection"** + **"Enquire Now"**. |
| Text changes colour (dark/light) depending on the image behind it | Each section has a `data-theme="dark" / "light"`; the nav and text colours switch with it. |
| Smooth snap from one section to the next | Soft scroll snapping on desktop, free scroll on mobile. |
| Mobile: hamburger opens a side drawer with a simple list | Same: slide-in drawer, category list, WhatsApp + Call buttons at the bottom. |
| Minimal copy, product does the talking | Max ~12 words per section headline + tagline. |

We **do not** copy Tesla's logo, text, images or exact look; we borrow only the layout rhythm and navigation behaviour.

---

## 3. Visual Design Direction

**Mood:** "Light in a dark room." Most sections are dark so lamps, jhumars and jhalar lights glow. Clay and pot sections switch to warm cream daylight, which gives contrast and rhythm while scrolling.

- **Colours:** see the frontmatter at the top of this file. Brass gold (`#C8A15A`) is the only accent on dark sections; terracotta (`#B5643C`) is used only in clay / pot sections.
- **Fonts:** Fraunces (an elegant serif) for big headlines; Manrope (a clean sans) for everything else. Both are free on Google Fonts. Self-host the `woff2` files.
- **Buttons:** near-square (4px radius), 240px min width, like Tesla. Primary = gold, Secondary = translucent cream.
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px.
- **Grain:** a very light film-grain overlay (2–3% opacity) on dark sections for a cinematic feel.
- **Light glow:** soft radial gradient "halos" behind lit products, animated with motion (see section 6).

---

## 4. Navigation Spec

```
┌───────────────────────────────────────────────────────────────────────┐
│ DECOR HOUSE     Lighting   Decor   Collections   About   Contact    ☎ 🟢 [Enquire] │
└───────────────────────────────────────────────────────────────────────┘
```

**Desktop (≥ 1024px)**

- Height 56px, transparent, fixed to the top.
- After scrolling 40px: background becomes `rgba(15,13,11,0.75)` with `backdrop-filter: blur(16px)`.
- Text colour follows the theme of the section currently under the nav (light or dark).
- **Hover pill:** a soft rounded highlight slides under the hovered menu item (Tesla effect).
- **Mega flyout** (on hover or keyboard focus of "Lighting" / "Decor"):
  - Full-width panel slides down (300ms, ease-out); the page behind blurs and dims.
  - **Lighting:** Lamps · Side Lamps · Jhumars · Jhalar Lights. Each is an image tile (slot `nav-*`) + name + "Explore" / "Enquire" text links.
  - **Decor:** Table Pots · Clay Decor · Festive Collection.
  - Right column: plain links — New Arrivals, Bulk / Dealer Orders, Catalogue PDF download.
- Right side: phone icon (`tel:`), WhatsApp icon (`wa.me` link), "Enquire" button.

**Mobile (< 1024px)**

- Logo left, "Menu" button right.
- Drawer slides in from the right, full height, with a list of categories (each with arrow), then About, Contact.
- Bottom of drawer: two big buttons, **WhatsApp** and **Call**.
- A floating WhatsApp button stays at the bottom-right on every page.

**Accessibility:** flyout opens on Enter/Space and closes on Esc; focus is trapped in the drawer; all icons have `aria-label`s.

---

## 5. Site Map

```
/                     Home (cinematic one-pager, full-screen sections)
/lighting/lamps
/lighting/side-lamps
/lighting/jhumars
/lighting/jhalar-lights
/decor/table-pots
/decor/clay-decor
/collections/festive   (Diwali / wedding season)
/about
/contact              (enquiry form + map + showroom hours)
```

All category pages use **one shared template** (section 8).

---

## 6. Home Page: Section by Section

Each section is 100vh, full-bleed. `[IMG: slot-name]` marks a reserved image space (full list in section 9).

### 6.1 Hero: "Light Up Every Corner" (cinematic)

**Layout:** full-screen dark stage. Background `[IMG: hero-bg]` (a dim, styled room). Centre-front: `[IMG: hero-jhumar]` (a chandelier cut-out PNG hanging from the top). Left and right: `[IMG: hero-lamp-left]`, `[IMG: hero-lamp-right]` (cut-out lamps). Optional `[VIDEO: hero-loop]` replaces the background if a video is available.

**Text:**
- Headline (display font): *Light Up Every Corner*
- Tagline: *Lamps, jhumars, jhalar lights and handmade clay décor.*
- Buttons: **Explore Collection** · **Enquire on WhatsApp**

**Intro sequence (plays once on load, ~3.2s total):**

| Time | What happens |
|---|---|
| 0.0s | Screen fully black. A single warm dot of light appears at the centre. |
| 0.3s | The dot expands into a radial glow; the room (`hero-bg`) fades in from 0 to 60% brightness, as if a lamp was switched on. |
| 0.8s | The jhumar drops in from above (translateY −120% → 0) with a gentle spring and settles with a small swing (rotate ±2° easing to 0). |
| 1.2s | Side lamps rise from below with a slight blur → sharp, staggered 150ms. Their glow halos flicker twice (like a bulb warming up) and stay on. |
| 1.6s | Headline reveals word by word (mask slide-up, 80ms stagger). |
| 2.2s | Tagline fades up; buttons fade up; nav fades in from the top. |
| 2.6s+ | Idle loop: floating dust/light particles drift upward (canvas, ~60 particles); jhumar sways very slowly (±0.6°, 6s loop); glows "breathe" (opacity 0.85 ↔ 1). |

**Mouse / tilt parallax (desktop, and gyroscope on mobile if permitted):**
Background moves 10px, lamps 20px, jhumar 30px, in the direction of the cursor, giving real depth.

**On scroll out of the hero (pinned for 100vh of scroll):**
- Camera "pushes in": jhumar scales 1 → 1.6 and moves up; side lamps slide out left/right.
- Headline fades and blurs out.
- The jhumar's glow expands to fill the screen with warm gold, which becomes the background of the next section (seamless transition).

**Reduced motion:** if the user has `prefers-reduced-motion`, show the final composed frame instantly, no particles, no pinning.

### 6.2 Category Reel: "Our World of Light & Clay"

Horizontal scroll section (vertical scroll moves cards sideways, pinned).
Six large cards, each `[IMG: cat-lamps]`, `[IMG: cat-side-lamps]`, `[IMG: cat-jhumars]`, `[IMG: cat-jhalar]`, `[IMG: cat-pots]`, `[IMG: cat-clay]`.

**3D effect:** cards sit on a curved path: centre card is flat and full-size; cards to the sides rotate on the Y axis (±25°), scale to 0.85 and dim. As you scroll, cards rotate through the centre like a carousel drum. Hover on a card: it tilts toward the cursor (max 8°) with a light sheen sweeping across.

### 6.3 Jhumars (Tesla-style product section)

Full-screen `[IMG: sec-jhumar]`. Title: *Jhumars* · Tagline: *Crystal, brass and modern chandeliers.* · Buttons: Explore / Enquire.

**Motion: "Light-up on scroll"**: the section starts dark (image at 25% brightness). As it scrolls into view, brightness goes up to 100% and a glow halo grows behind the jhumar, like switching it on. Crystal sparkle sprites twinkle at random points (5–8 small star shapes).

### 6.4 Jhalar Lights

`[IMG: sec-jhalar]` + optional `[VIDEO: jhalar-loop]`.
Title: *Jhalar Lights* · Tagline: *Festive glow for every celebration.*

**Motion: "Curtain of lights"**: rows of light strands (SVG/CSS lines with small bulbs) drop down from the top one by one, staggered, then twinkle in a wave pattern (left → right). The product image is revealed behind the strands.

### 6.5 Lamps & Side Lamps (split screen)

Two halves side by side: `[IMG: sec-lamps]` left, `[IMG: sec-side-lamps]` right. Each half has its own title + buttons.

**Motion: "Split reveal"**: the two halves start pushed together off-screen and slide open from the centre like doors; each image has a slow Ken Burns zoom (1.0 → 1.08). On hover, a half expands to 60% width and the other shrinks to 40%.

### 6.6 Featured Product in 3D: "Turn It Around"

Pinned section. A single hero product (e.g. a signature table lamp) rotates as you scroll.

- **Option A (no 3D model needed):** an image sequence `[IMG-SEQ: lamp-360/001..036.webp]`: 36 photos shot on a turntable every 10°. Scroll scrubs through frames on a `<canvas>`.
- **Option B (if a 3D model is available later):** `[MODEL: lamp.glb]` rendered with Three.js; scroll rotates it 360° and the light inside turns on at 50%.

Three short feature callouts appear at scroll points 25% / 50% / 75%, with thin lines pointing to parts of the lamp (e.g. *Handwoven shade*, *Brass base*, *Warm LED, 2700K*).

**Start with Option A.** It is simpler and works with any camera.

### 6.7 Table Pots (light theme)

Cream background (`#F6F1EA`), dark text. `[IMG: sec-pots]`.
Title: *Table Pots* · Tagline: *Ceramic and metal planters for living spaces.*

**Motion: "Floating gallery"**: 5 pot cut-outs `[IMG: pot-1..5]` float at different depths; scrolling moves them at different speeds (parallax layers) and each rotates slightly (±4°). The nearest pot is sharp, the farthest slightly blurred (depth of field).

### 6.8 Clay Decor (light theme, terracotta accent)

`[IMG: sec-clay]` + `[IMG: clay-1..4]`.
Title: *Handmade Clay Decor* · Tagline: *Shaped by hand, fired with care.*

**Motion: "Potter's wheel"**: the main clay piece sits on a circle that rotates as you scroll. Around it, small clay items appear in a ring. A hand-drawn SVG line (the "clay trail") draws itself along the scroll path. Background gets a subtle paper/clay texture.

### 6.9 Room Inspiration: "See It In Your Home"

A **before / after slider**: `[IMG: room-before]` (plain room, lights off) and `[IMG: room-after]` (same room decorated, lights on). Drag the handle (or scroll) to compare. This sells the transformation.

### 6.10 Why Us + Numbers

Four counters that count up when visible: *Years in business*, *Products*, *Happy customers*, *Cities served*. (Fill in real numbers.) Plus 3 short points: Wholesale & retail prices · Custom orders for weddings & events · Pan-India delivery (edit to match the business).

### 6.11 Testimonials

Auto-sliding cards with customer name, city, quote, and optional `[IMG: review-1..6]` photo of the product in their home.

### 6.12 Showroom / Visit Us

`[IMG: showroom]` full-width, with an overlay card: address, hours, phone, "Get Directions" (Google Maps link), embedded map.

### 6.13 Final Call to Action

Dark section, one hanging bulb `[IMG: cta-bulb]` that swings slightly. Headline: *Let's Light Up Your Space.* Buttons: **WhatsApp Us** · **Request Catalogue**.

### 6.14 Footer

Logo, category links, contact details, social icons (Instagram, Facebook, YouTube), GST number, copyright.

---

## 7. Global Motion System

| Effect | Where | How |
|---|---|---|
| Smooth inertia scroll | Whole site (desktop) | Lenis |
| Pinned / scrubbed scenes | Hero exit, category reel, 3D lamp, potter's wheel | GSAP ScrollTrigger |
| Text reveal (mask slide-up, word stagger) | Every section title | GSAP + split words into `<span>` |
| Image reveal (clip-path wipe from bottom) | Every section image | GSAP, `clip-path: inset(100% 0 0 0)` → `inset(0)` |
| Glow / light-on | Lighting sections | CSS radial-gradient + `filter: brightness()` animated by scroll |
| Parallax layers | Hero, pots | `data-speed` attribute, moved by ScrollTrigger |
| 3D card tilt | Category reel, product cards | CSS `perspective` + `rotateX/rotateY` from cursor position |
| Magnetic buttons | Primary CTAs | Button moves up to 6px toward the cursor |
| Custom cursor | Desktop only | Small gold dot; grows into a ring with "View" over images |
| Page transition | Between pages | Gold curtain wipe (400ms) |
| Section theme switch | Nav + body | `IntersectionObserver` reads `data-theme` |

**Timing rules:** UI motion 200–400ms; reveals 600–900ms; ease `power3.out` for entrances, `power2.inOut` for scrubbed scenes. Never animate layout properties (width/top); use `transform` and `opacity` only.

**Reduced motion:** a single check (`matchMedia('(prefers-reduced-motion: reduce)')`) turns off Lenis, pinning, particles and parallax; content simply fades in.

**Mobile:** keep reveals, light-on and image-sequence lamp; turn off custom cursor, magnetic buttons, mouse parallax and particles (or cut to 20).

---

## 8. Category Page Template

Used by all 6 category pages.

1. **Category hero** (70vh): `[IMG: {cat}-hero]`, title, one-line description, breadcrumb. Light-on or clay-wheel motion depending on category.
2. **Filter bar** (sticky): material, size, price range, "Festive" tag. Client-side filtering only.
3. **Product grid**: 3 columns desktop / 2 tablet / 1 mobile. Each card: `[IMG: {cat}-p{n}]` (4:5), name, material, size, optional price, buttons **"Enquire"** (opens WhatsApp with the product name pre-filled) and **"Details"**. Hover: second image cross-fades in (`[IMG: {cat}-p{n}-alt]`), card tilts slightly.
4. **Product quick-view modal**: image gallery (up to 5 images), description, specs table, WhatsApp enquiry button.
5. **Related categories strip**, then the shared final CTA and footer.

**Product data** lives in one file, `src/data/products.json`, so adding a product = adding one entry + its images. Example:

```json
{
  "id": "jhumar-crystal-01",
  "category": "jhumars",
  "name": "Royal Crystal Jhumar",
  "material": "Crystal & Brass",
  "size": "24 in dia",
  "price": null,
  "tags": ["festive", "bestseller"],
  "images": ["jhumars-p1.webp", "jhumars-p1-alt.webp"]
}
```

`"price": null` shows "Price on request".

---

## 9. Image Slot List (upload guide)

Put files in `public/images/` with **exactly these names**. Use **WebP** (or JPG; we convert at build). Until real images arrive, each slot shows a placeholder box with its slot name and size written on it.

| Slot name | Used in | Ratio | Recommended size | Notes |
|---|---|---|---|---|
| `hero-bg` | Hero background | 16:9 | 2560×1440 | Dim, styled room; dark tones |
| `hero-bg-mobile` | Hero (mobile) | 9:16 | 1080×1920 | Vertical crop |
| `hero-jhumar` | Hero centre | free | 1600px tall | **Transparent PNG/WebP cut-out** |
| `hero-lamp-left`, `hero-lamp-right` | Hero sides | free | 1200px tall | Transparent cut-outs |
| `hero-loop` (video, optional) | Hero background | 16:9 | 1920×1080, MP4 + WebM, ≤ 6 MB, 8–15s loop, no sound | |
| `nav-lamps`, `nav-side-lamps`, `nav-jhumars`, `nav-jhalar`, `nav-pots`, `nav-clay`, `nav-festive` | Nav flyout tiles | 4:3 | 800×600 | Product on clean background |
| `cat-lamps` … `cat-clay` (6) | Category reel | 3:4 | 1200×1600 | |
| `sec-jhumar`, `sec-jhalar`, `sec-lamps`, `sec-side-lamps`, `sec-pots`, `sec-clay` | Full-screen sections | 16:9 (+ 9:16 `-mobile` version) | 2560×1440 | Lit, lifestyle shots |
| `jhalar-loop` (video, optional) | Jhalar section | 16:9 | 1920×1080 | Twinkling lights |
| `lamp-360/001.webp` … `036.webp` | 3D lamp | 1:1 | 1400×1400 | Turntable photos every 10°, same light & position |
| `pot-1` … `pot-5` | Floating gallery | free | 1000px tall | Transparent cut-outs |
| `clay-1` … `clay-4` | Clay ring | free | 1000px tall | Transparent cut-outs |
| `room-before`, `room-after` | Before/after | 16:9 | 2400×1350 | **Same camera position** in both |
| `review-1` … `review-6` | Testimonials | 1:1 | 600×600 | Optional |
| `showroom` | Visit us | 21:9 | 2560×1100 | |
| `cta-bulb` | Final CTA | free | 1200px tall | Transparent cut-out |
| `{cat}-hero` (6) | Category pages | 16:9 | 2560×1440 | |
| `{cat}-p{n}`, `{cat}-p{n}-alt` | Product cards | 4:5 | 1200×1500 | Main + hover image |
| `logo.svg`, `logo-light.svg` | Nav/footer | — | SVG | Dark and light versions |
| `og-image` | Social share preview | 1.91:1 | 1200×630 | |

**Photo tips:** shoot lighting products **switched on** in a dim room; shoot clay and pots in soft daylight. Keep a consistent background per category.

---

## 10. Tech Stack

Kept small on purpose: a static site is fast, cheap to host, and needs no server.

| Need | Choice | Why |
|---|---|---|
| Build tool | **Vite** (multi-page) | Fast, simple, outputs plain static files |
| Markup / styles | HTML + modern CSS (custom properties, `clamp()`, container queries) | No framework needed for a content site |
| Scroll animation | **GSAP + ScrollTrigger** (free) | Industry standard for pinned/scrubbed scenes |
| Smooth scroll | **Lenis** | Light, works with ScrollTrigger |
| 3D model (only if Option B in 6.6) | **Three.js** | Load only on the page that needs it |
| Particles / image sequence | Plain `<canvas>` | No library needed |
| Images | `vite-imagetools` or a one-time `sharp` script | Make WebP/AVIF + 3 sizes for `srcset` |
| Enquiry form | Formspree / Web3Forms (free tier) or Google Form | No backend to maintain |
| Hosting | Netlify / Vercel / Cloudflare Pages (free) | Free HTTPS + CDN |

If the business later wants a CMS (edit products without a developer), move to **Astro + a headless CMS**; the HTML/CSS/JS from v1 carries over.

### Folder structure

```
decor-house/
├─ index.html
├─ lighting/ lamps.html, side-lamps.html, jhumars.html, jhalar-lights.html
├─ decor/    table-pots.html, clay-decor.html
├─ collections/festive.html
├─ about.html
├─ contact.html
├─ public/
│  ├─ images/          ← upload images here (names from section 9)
│  ├─ video/
│  └─ fonts/
└─ src/
   ├─ styles/
   │  ├─ tokens.css    ← colours, fonts, spacing from the frontmatter
   │  ├─ base.css
   │  ├─ nav.css
   │  └─ sections.css
   ├─ js/
   │  ├─ main.js       ← Lenis + ScrollTrigger setup, reduced-motion check
   │  ├─ nav.js        ← flyout, drawer, theme switching
   │  ├─ hero.js       ← intro timeline, parallax, particles, scroll-out
   │  ├─ reveals.js    ← shared text/image reveals
   │  ├─ scenes.js     ← per-section scroll scenes (reel, light-on, jhalar, split, pots, clay)
   │  ├─ sequence.js   ← 360° lamp canvas
   │  └─ catalog.js    ← product grid, filters, quick-view, WhatsApp links
   └─ data/products.json
```

### Image placeholder (until photos arrive)

```html
<figure class="slot" data-slot="sec-jhumar" style="aspect-ratio:16/9">
  <img src="/images/sec-jhumar.webp" alt="Crystal jhumar glowing in a living room"
       loading="lazy" onerror="this.remove()">
</figure>
```

```css
.slot { position: relative; background: #1A1714; }
.slot::after {                         /* label shows only while the image is missing */
  content: attr(data-slot);
  position: absolute; inset: 0; display: grid; place-items: center;
  color: #A39A8F; font: 600 14px Manrope; border: 1px dashed #A39A8F55;
}
.slot img { position: relative; z-index: 1; width: 100%; height: 100%; object-fit: cover; }
```

Dropping a correctly named file into `public/images/` makes the image appear; no code change needed.

---

## 11. Performance Budget

| Metric | Target |
|---|---|
| Largest Contentful Paint | < 2.5s on 4G mobile |
| Cumulative Layout Shift | < 0.05 (every slot has a fixed `aspect-ratio`) |
| JS on home page | < 120 KB gzipped (GSAP + Lenis + own code) |
| Hero first image | Preloaded, ≤ 250 KB |

- Lazy-load everything below the hero; image sequence frames load only when the section is near.
- Serve AVIF/WebP with `srcset` (800 / 1600 / 2560 widths).
- Pause particles and videos when off-screen or when the tab is hidden.
- Three.js (if used) is loaded with dynamic `import()` only on that section.

---

## 12. SEO & Business Details

- Page titles like *"Jhumars & Chandeliers | Decor House, [City]"*.
- `LocalBusiness` structured data (name, address, phone, hours, geo).
- Google Business Profile link + reviews.
- Alt text on every product image (name + material + colour).
- Hindi/regional terms in copy where natural (jhumar, jhalar, diya) since customers search with them.
- Open Graph image (`og-image`) so WhatsApp shares show a nice preview.

**WhatsApp enquiry link format** (pre-filled message):
```
https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I'm%20interested%20in%20Royal%20Crystal%20Jhumar
```

---

## 13. Accessibility Checklist

- Text contrast ≥ 4.5:1 (gold on dark passes for large text; body text uses cream `#F4EDE3`).
- Full keyboard navigation of nav, flyouts, drawer, sliders, modal; visible focus ring (gold, 2px).
- `prefers-reduced-motion` respected everywhere (section 7).
- Videos are muted, have no essential info, and have a pause button.
- Semantic headings (one `h1` per page), landmarks (`header`, `nav`, `main`, `footer`).

---

## 14. Implementation Phases

| Phase | Work | Output |
|---|---|---|
| **1. Setup** (Day 1) | Vite project, tokens.css, fonts, folder structure, slot placeholder component | Running blank site |
| **2. Navigation** (Days 2–3) | Desktop nav, hover pill, mega flyouts, mobile drawer, theme switching, floating WhatsApp | Working nav on all breakpoints |
| **3. Hero** (Days 4–6) | Intro timeline, glow, particles, parallax, pinned scroll-out, reduced-motion version | Cinematic hero |
| **4. Home sections** (Days 7–12) | 6.2 → 6.14, one scene at a time, each with mobile + reduced-motion versions | Full home page |
| **5. Category pages** (Days 13–15) | Template, products.json, grid, filters, quick-view, WhatsApp links | 6 category pages + festive |
| **6. About / Contact** (Day 16) | Content pages, enquiry form, map | Complete site map |
| **7. Images** (when ready) | Drop photos into `public/images/`, run image optimisation, write alt texts | Real content |
| **8. QA & launch** (Days 17–18) | Lighthouse, real-phone testing (Android Chrome + iPhone Safari), cross-browser, SEO tags, deploy, connect domain | Live website |

**Testing on real devices matters:** scroll pinning and 3D effects behave differently on iPhone Safari and low-end Android; test each scene on both before moving on.

---

## 15. Information Needed From You

1. Final brand name and logo (SVG if possible).
2. Phone number, WhatsApp number, email, showroom address, opening hours, GST number.
3. Real numbers for the counters (years, products, customers, cities).
4. Whether to show prices or "Price on request".
5. 5–10 starter products per category (name, material, size, price or none).
6. Photos following the slot list in section 9 (highest priority: `hero-*`, the six `sec-*` images, and `logo`).
7. Social media links.
8. Domain name (if already bought).
