---
version: alpha
name: Emberline
description: >-
  A clean, modern, minimal and bold design system for productive web
  applications. Warm neutrals, Inter typography on a 2px/4px rhythm, soft
  elevation and a single high-energy accent, Ember Orange (#FF5C16),
  reserved for the actions that matter. Ships accessible light and dark themes.
colors:
  # ── Brand ─────────────────────────────────────────────
  primary: "#FF5C16"
  primary-hover: "#EE5410"
  primary-active: "#D94B0D"
  on-primary: "#1A0800"
  primary-strong: "#B83F0A"
  primary-container: "#FFE8DC"
  on-primary-container: "#7A2A05"
  inverse-primary: "#FF8A50"
  # ── Secondary (charcoal) ──────────────────────────────
  secondary: "#26211E"
  secondary-hover: "#38322E"
  on-secondary: "#F7F5F3"
  # ── Tertiary (info blue) ──────────────────────────────
  tertiary: "#1D4ED8"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#E0E8FF"
  on-tertiary-container: "#1E3A8A"
  # ── Neutrals & surfaces (light) ───────────────────────
  neutral: "#F7F5F3"
  background: "#F7F5F3"
  on-background: "#1A1714"
  surface: "#FFFFFF"
  surface-container-low: "#FAF9F7"
  surface-container: "#F4F2EF"
  surface-container-high: "#ECE9E5"
  on-surface: "#1A1714"
  on-surface-variant: "#57514B"
  on-surface-disabled: "#6B645E"
  outline: "#857E77"
  outline-variant: "#E3DFDA"
  inverse-surface: "#26211E"
  inverse-on-surface: "#F7F5F3"
  scrim: "rgba(20, 16, 12, 0.56)"
  # ── Status (light) ────────────────────────────────────
  error: "#B91C1C"
  error-hover: "#A61B1B"
  on-error: "#FFFFFF"
  error-container: "#FDE8E8"
  on-error-container: "#8A1414"
  success: "#157F3D"
  on-success: "#FFFFFF"
  success-container: "#E3F5EA"
  on-success-container: "#0E5A2B"
  warning-container: "#FEF3C7"
  on-warning-container: "#7A3E00"
  # ── Dark theme ────────────────────────────────────────
  dark-background: "#121110"
  dark-surface: "#1A1816"
  dark-surface-container: "#221F1D"
  dark-surface-container-high: "#2B2825"
  dark-on-surface: "#F3F1EE"
  dark-on-surface-variant: "#B5ADA6"
  dark-on-surface-disabled: "#9C958F"
  dark-outline: "#8C857E"
  dark-outline-variant: "#3A3633"
  dark-primary: "#FF5C16"
  dark-primary-hover: "#FF7A3D"
  dark-primary-active: "#EE5410"
  dark-on-primary: "#1A0800"
  dark-primary-container: "#4A1C06"
  dark-on-primary-container: "#FFD7C2"
  dark-secondary: "#F3F1EE"
  dark-secondary-hover: "#D9D4CF"
  dark-on-secondary: "#1A1816"
  dark-tertiary: "#8AB4FF"
  dark-on-tertiary: "#14213D"
  dark-error: "#FF8A8A"
  dark-error-hover: "#FFA3A3"
  dark-on-error: "#3A1414"
  dark-error-container: "#3A1414"
  dark-on-error-container: "#FF8A8A"
  dark-success: "#4ADE80"
  dark-on-success: "#0E2A18"
  dark-success-container: "#0E2A18"
  dark-on-success-container: "#4ADE80"
  dark-warning-container: "#2E2104"
  dark-on-warning-container: "#FBBF24"
  dark-info-container: "#14213D"
  dark-on-info-container: "#8AB4FF"
  dark-inverse-surface: "#F3F1EE"
  dark-inverse-on-surface: "#1A1714"
  dark-inverse-primary: "#B83F0A"
  dark-scrim: "rgba(0, 0, 0, 0.64)"
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-display:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.005em
  title-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  label-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.02em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
  data-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    fontFeature: "'tnum' 1, 'cv11' 1"
  data-display:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.02em
    fontFeature: "'tnum' 1"
rounded:
  none: 0px
  xs: 2px
  sm: 4px
  md: 6px
  lg: 8px
  xl: 12px
  2xl: 16px
  full: 9999px
spacing:
  none: 0px
  3xs: 2px
  2xs: 4px
  xs: 6px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
  4xl: 64px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
  columns: 12
  container-max: 1280px
components:
  # ── Buttons ───────────────────────────────────────────
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
    height: 40px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-primary-active:
    backgroundColor: "{colors.primary-active}"
    textColor: "{colors.on-primary}"
  button-primary-disabled:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.on-surface-disabled}"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
    height: 40px
  button-secondary-hover:
    backgroundColor: "{colors.secondary-hover}"
    textColor: "{colors.on-secondary}"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
    height: 40px
  button-outline-hover:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: 40px
  button-ghost-hover:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary-container}"
  button-destructive:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-error}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
    height: 40px
  button-destructive-hover:
    backgroundColor: "{colors.error-hover}"
    textColor: "{colors.on-error}"
  button-sm:
    typography: "{typography.label-sm}"
    padding: "{spacing.md}"
    height: 32px
  button-lg:
    typography: "{typography.label-lg}"
    padding: "{spacing.xl}"
    height: 48px
  icon-button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-variant}"
    rounded: "{rounded.md}"
    size: 40px
  button-primary-dark:
    backgroundColor: "{colors.dark-primary}"
    textColor: "{colors.dark-on-primary}"
  button-primary-hover-dark:
    backgroundColor: "{colors.dark-primary-hover}"
    textColor: "{colors.dark-on-primary}"
  button-primary-active-dark:
    backgroundColor: "{colors.dark-primary-active}"
    textColor: "{colors.dark-on-primary}"
  button-primary-disabled-dark:
    backgroundColor: "{colors.dark-surface-container-high}"
    textColor: "{colors.dark-on-surface-disabled}"
  button-secondary-dark:
    backgroundColor: "{colors.dark-secondary}"
    textColor: "{colors.dark-on-secondary}"
  button-secondary-hover-dark:
    backgroundColor: "{colors.dark-secondary-hover}"
    textColor: "{colors.dark-on-secondary}"
  button-outline-dark:
    backgroundColor: "{colors.dark-surface}"
    textColor: "{colors.dark-on-surface}"
  button-ghost-hover-dark:
    backgroundColor: "{colors.dark-primary-container}"
    textColor: "{colors.dark-on-primary-container}"
  button-destructive-dark:
    backgroundColor: "{colors.dark-error}"
    textColor: "{colors.dark-on-error}"
  button-destructive-hover-dark:
    backgroundColor: "{colors.dark-error-hover}"
    textColor: "{colors.dark-on-error}"
  # ── Forms ─────────────────────────────────────────────
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: 40px
  input-disabled:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface-disabled}"
  input-error:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
  input-label:
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
  input-helper:
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.caption}"
  input-error-message:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.error}"
    typography: "{typography.caption}"
  checkbox:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    size: 18px
  checkbox-checked:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    size: 18px
  radio:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.full}"
    size: 18px
  switch-track-on:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.full}"
    width: 36px
    height: 20px
  switch-track-off:
    backgroundColor: "{colors.outline}"
    rounded: "{rounded.full}"
    width: 36px
    height: 20px
  input-dark:
    backgroundColor: "{colors.dark-surface-container}"
    textColor: "{colors.dark-on-surface}"
  input-disabled-dark:
    backgroundColor: "{colors.dark-surface-container-high}"
    textColor: "{colors.dark-on-surface-disabled}"
  input-helper-dark:
    backgroundColor: "{colors.dark-surface-container}"
    textColor: "{colors.dark-on-surface-variant}"
  input-error-message-dark:
    backgroundColor: "{colors.dark-surface}"
    textColor: "{colors.dark-error}"
  # ── Cards ─────────────────────────────────────────────
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  card-interactive-hover:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.on-surface}"
  card-dark:
    backgroundColor: "{colors.dark-surface}"
    textColor: "{colors.dark-on-surface}"
  # ── Navigation ────────────────────────────────────────
  nav-topbar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    padding: "{spacing.lg}"
    height: 64px
  nav-sidebar:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.on-surface-variant}"
    padding: "{spacing.md}"
    width: 256px
  nav-item:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: 36px
  nav-item-hover:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
  nav-item-active:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary-container}"
  tab:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.label-md}"
    padding: "{spacing.md}"
    height: 40px
  tab-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
  link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-strong}"
  nav-sidebar-dark:
    backgroundColor: "{colors.dark-background}"
    textColor: "{colors.dark-on-surface-variant}"
  nav-item-active-dark:
    backgroundColor: "{colors.dark-primary-container}"
    textColor: "{colors.dark-on-primary-container}"
  link-dark:
    backgroundColor: "{colors.dark-surface}"
    textColor: "{colors.dark-primary}"
  # ── Dashboards ────────────────────────────────────────
  stat-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  stat-value:
    textColor: "{colors.on-surface}"
    typography: "{typography.data-display}"
  stat-label:
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.label-md}"
  stat-delta-positive:
    backgroundColor: "{colors.success-container}"
    textColor: "{colors.on-success-container}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
  stat-delta-negative:
    backgroundColor: "{colors.error-container}"
    textColor: "{colors.on-error-container}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
  dashboard-canvas:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-background}"
    padding: "{spacing.xl}"
  dashboard-canvas-dark:
    backgroundColor: "{colors.dark-background}"
    textColor: "{colors.dark-on-surface}"
  # ── Tables ────────────────────────────────────────────
  table-header:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.label-sm}"
    padding: "{spacing.md}"
    height: 40px
  table-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    padding: "{spacing.md}"
    height: 48px
  table-row-hover:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.on-surface}"
  table-row-selected:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary-container}"
  table-cell-numeric:
    textColor: "{colors.on-surface}"
    typography: "{typography.data-md}"
  table-header-dark:
    backgroundColor: "{colors.dark-surface-container}"
    textColor: "{colors.dark-on-surface-variant}"
  table-row-dark:
    backgroundColor: "{colors.dark-surface}"
    textColor: "{colors.dark-on-surface}"
  table-row-hover-dark:
    backgroundColor: "{colors.dark-surface-container-high}"
    textColor: "{colors.dark-on-surface}"
  # ── Modals & overlays ─────────────────────────────────
  modal:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
    width: 480px
  modal-title:
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-sm}"
  modal-scrim:
    backgroundColor: "{colors.scrim}"
  modal-dark:
    backgroundColor: "{colors.dark-surface-container}"
    textColor: "{colors.dark-on-surface}"
  modal-scrim-dark:
    backgroundColor: "{colors.dark-scrim}"
  tooltip:
    backgroundColor: "{colors.inverse-surface}"
    textColor: "{colors.inverse-on-surface}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  tooltip-accent:
    backgroundColor: "{colors.inverse-surface}"
    textColor: "{colors.inverse-primary}"
  tooltip-dark:
    backgroundColor: "{colors.dark-inverse-surface}"
    textColor: "{colors.dark-inverse-on-surface}"
  tooltip-accent-dark:
    backgroundColor: "{colors.dark-inverse-surface}"
    textColor: "{colors.dark-inverse-primary}"
  toast:
    backgroundColor: "{colors.inverse-surface}"
    textColor: "{colors.inverse-on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  toast-dark:
    backgroundColor: "{colors.dark-inverse-surface}"
    textColor: "{colors.dark-inverse-on-surface}"
  # ── Badges & alerts ───────────────────────────────────
  badge-neutral:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "{spacing.sm}"
    height: 24px
  badge-brand:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary-container}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
  badge-success:
    backgroundColor: "{colors.success-container}"
    textColor: "{colors.on-success-container}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
  badge-warning:
    backgroundColor: "{colors.warning-container}"
    textColor: "{colors.on-warning-container}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
  badge-error:
    backgroundColor: "{colors.error-container}"
    textColor: "{colors.on-error-container}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
  badge-info:
    backgroundColor: "{colors.tertiary-container}"
    textColor: "{colors.on-tertiary-container}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
  alert-info:
    backgroundColor: "{colors.tertiary-container}"
    textColor: "{colors.on-tertiary-container}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  status-dot-success:
    backgroundColor: "{colors.success}"
    textColor: "{colors.on-success}"
    rounded: "{rounded.full}"
    size: 8px
  status-dot-info:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    rounded: "{rounded.full}"
    size: 8px
  status-dot-success-dark:
    backgroundColor: "{colors.dark-success}"
    textColor: "{colors.dark-on-success}"
  status-dot-info-dark:
    backgroundColor: "{colors.dark-tertiary}"
    textColor: "{colors.dark-on-tertiary}"
  badge-success-dark:
    backgroundColor: "{colors.dark-success-container}"
    textColor: "{colors.dark-on-success-container}"
  badge-warning-dark:
    backgroundColor: "{colors.dark-warning-container}"
    textColor: "{colors.dark-on-warning-container}"
  badge-error-dark:
    backgroundColor: "{colors.dark-error-container}"
    textColor: "{colors.dark-on-error-container}"
  badge-info-dark:
    backgroundColor: "{colors.dark-info-container}"
    textColor: "{colors.dark-on-info-container}"
  divider:
    backgroundColor: "{colors.outline-variant}"
    height: 1px
  divider-dark:
    backgroundColor: "{colors.dark-outline-variant}"
    height: 1px
  input-border-dark:
    backgroundColor: "{colors.dark-outline}"
    width: 1px
---

# Emberline

## Overview

**Emberline** is a design system for productive web applications such as admin consoles, SaaS dashboards, internal tools and data-heavy workflows. Its personality is **clean, modern, minimal and bold**. Interfaces are calm and quiet, and one confident accent marks the next action.

- **Calm foundation, loud intent.** About 90% of any screen is warm neutrals: off-white canvas, white surfaces and charcoal ink. Ember Orange (`#FF5C16`) is the remaining 10%. It is reserved for primary actions, the current selection and brand moments.
- **Clarity over decoration.** Hierarchy comes from typography, spacing and soft elevation, not from gradients, illustrations or extra colours.
- **Dense but breathable.** Built for people who spend all day in the product. Default density suits tables and forms, and the 2px/4px rhythm allows precise compact layouts without crowding.
- **Accessible by default.** Every text/background pair in the token set meets WCAG 2.2 AA (4.5:1). Light and dark themes are equal citizens.
- **Framework-agnostic.** Tokens map directly to CSS custom properties, Tailwind theme values, DTCG `tokens.json` or native platform variables. Nothing here assumes React, Vue or any specific library.

**Audience:** professionals doing focused work, such as operators, analysts, support teams and managers. **Emotional target:** confident, efficient, trustworthy, with a spark of energy.

### How an AI coding agent should apply this system

1. **Tokens are the source of truth.** Use the YAML tokens exactly. Never invent a hex value, font size, radius or spacing value that is not defined here. If something is missing, choose the nearest existing token and leave a comment.
2. **Emit tokens as CSS custom properties first**, for example `--color-primary`, `--space-lg`, `--radius-md`, `--font-body-md-size`. Components then consume variables, never raw values.
3. **Theme by swapping variables, not components.** Light values live on `:root`. Dark values (`dark-*` tokens) override the same variable names under `[data-theme="dark"]` and inside `@media (prefers-color-scheme: dark)` when the user hasn't chosen a theme.
4. **Use component tokens for states.** `button-primary`, `button-primary-hover`, `button-primary-active` and `button-primary-disabled` are one component across four states. A `-dark` suffix gives the dark-theme override for that entry.
5. **One primary action per view.** If a screen has two orange buttons, demote one to `button-secondary` or `button-outline`.
6. **Verify accessibility** before shipping: contrast, focus visibility, keyboard paths and reduced motion. See [Accessibility](#accessibility).

## Colors

The palette has one bold accent on warm, slightly earthy neutrals. Neutrals lean warm (red-brown undertone) so they sit comfortably beside orange and never look clinical next to it.

### Brand

- **Ember Orange, `primary` (#FF5C16):** the brand colour and the only fill for primary actions, checked controls, active switches and key brand moments. It is a fill colour, not a text colour on light backgrounds.
- **On Primary (#1A0800):** near-black warm ink placed on orange. **White text on #FF5C16 is only 3.09:1 and fails WCAG AA**, so orange buttons always carry dark text (6.30:1). This is a deliberate, bold signature of the system.
- **Primary Hover (#EE5410) / Primary Active (#D94B0D):** progressively deeper orange for interaction feedback. Both keep ≥4.6:1 with `on-primary`.
- **Primary Strong (#B83F0A):** "burnt orange" for orange *text* on light surfaces: links, ghost buttons and focus rings (5.59:1 on white).
- **Primary Container (#FFE8DC) / On Primary Container (#7A2A05):** a soft peach tint for selected rows, active nav items and brand badges (8.25:1).
- **Inverse Primary (#FF8A50):** orange used on dark inverse surfaces such as tooltips.

### Supporting roles

- **Secondary, Charcoal (#26211E):** solid secondary buttons, inverse surfaces and strong emphasis. `on-secondary` is #F7F5F3 (14.64:1).
- **Tertiary, Signal Blue (#1D4ED8):** informational states, info badges and the second data-viz series. Never used for primary actions.
- **Neutral, Warm Paper (#F7F5F3):** the page/canvas background (`background`).

### Surfaces and text (light theme)

| Token | Hex | Role |
|:--|:--|:--|
| `background` | #F7F5F3 | App canvas behind cards |
| `surface` | #FFFFFF | Cards, inputs, modals, top bar |
| `surface-container-low` | #FAF9F7 | Sidebar, table header, hover rows |
| `surface-container` | #F4F2EF | Hovered nav items, disabled inputs |
| `surface-container-high` | #ECE9E5 | Neutral badges, disabled buttons |
| `on-surface` | #1A1714 | Primary text (17.85:1 on white) |
| `on-surface-variant` | #57514B | Secondary text, labels, icons (≥7:1) |
| `on-surface-disabled` | #6B645E | Disabled text (kept ≥4.5:1 on purpose) |
| `outline` | #857E77 | Input and control borders (4.0:1, exceeds 3:1 non-text) |
| `outline-variant` | #E3DFDA | Dividers, card borders (decorative only) |
| `scrim` | rgba(20, 16, 12, 0.56) | Modal backdrop |

### Status

| Role | Solid | Container / On-container |
|:--|:--|:--|
| Error | `error` #B91C1C on white text (6.47:1) | #FDE8E8 / #8A1414 |
| Success | `success` #157F3D (5.08:1 with white) | #E3F5EA / #0E5A2B |
| Warning | none (warning is not a fill) | #FEF3C7 / #7A3E00 |
| Info | `tertiary` #1D4ED8 | #E0E8FF / #1E3A8A |

Warning is deliberately amber/yellow, not orange, so it is never confused with the brand accent. Always pair a status colour with an icon or text label.

### Dark theme

Dark mode is a set of tonal layers built up from a warm near-black. Elevated surfaces get *lighter*, never darker. Each `dark-*` token replaces its light counterpart of the same role:

| Light token | Dark token | Dark hex |
|:--|:--|:--|
| `background` | `dark-background` | #121110 |
| `surface` | `dark-surface` | #1A1816 |
| `surface-container` | `dark-surface-container` | #221F1D |
| `surface-container-high` | `dark-surface-container-high` | #2B2825 |
| `on-surface` | `dark-on-surface` | #F3F1EE |
| `on-surface-variant` | `dark-on-surface-variant` | #B5ADA6 |
| `on-surface-disabled` | `dark-on-surface-disabled` | #9C958F |
| `outline` | `dark-outline` | #8C857E |
| `outline-variant` | `dark-outline-variant` | #3A3633 |
| `primary` | `dark-primary` | #FF5C16 (unchanged brand) |
| `primary-hover` | `dark-primary-hover` | #FF7A3D (hover *lightens* in dark) |
| `primary-active` | `dark-primary-active` | #EE5410 |
| `secondary` / `secondary-hover` | `dark-secondary` / `dark-secondary-hover` | #F3F1EE / #D9D4CF, text `dark-on-secondary` #1A1816 (secondary flips to a light fill so it stays visible) |
| `tertiary` | `dark-tertiary` | #8AB4FF / on #14213D |
| `primary-strong` (orange text) | `dark-primary` | #FF5C16 (5.73:1 on `dark-surface`) |
| `primary-container` | `dark-primary-container` | #4A1C06 / text #FFD7C2 |
| `error` / `error-hover` | `dark-error` / `dark-error-hover` | #FF8A8A / #FFA3A3, on #3A1414 |
| `success` | `dark-success` | #4ADE80 / on #0E2A18 |
| `success-container` | `dark-success-container` | #0E2A18 / text #4ADE80 |
| `warning-container` | `dark-warning-container` | #2E2104 / text #FBBF24 |
| `tertiary-container` | `dark-info-container` | #14213D / text #8AB4FF |
| `inverse-surface` | `dark-inverse-surface` | #F3F1EE / text #1A1714 (tooltips, toasts) |
| `inverse-primary` | `dark-inverse-primary` | #B83F0A |
| `scrim` | `dark-scrim` | rgba(0, 0, 0, 0.64) |

Brand orange stays exactly #FF5C16 in both themes, so the brand reads the same everywhere.

## Typography

The whole system uses **Inter** (variable font, with fallback stack `Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`). One family keeps it minimal. Boldness comes from tight tracking and heavy weights at the top of the scale.

Levels are named by **semantic role, not by HTML tag**. An `` in a card can use `headline-sm`. Pick the role, then the element.

| Token | Size / Line | Weight | Tracking | Use |
|:--|:--|:--|:--|:--|
| `display-lg` | 48 / 56 | 700 | -0.02em | Marketing hero, empty-state hero (max 1 per page) |
| `headline-display` | 40 / 48 | 700 | -0.02em | Onboarding and landing headers |
| `headline-lg` | 32 / 40 | 700 | -0.015em | Page titles |
| `headline-md` | 24 / 32 | 600 | -0.01em | Section titles |
| `headline-sm` | 20 / 28 | 600 | -0.005em | Card and modal titles |
| `title-md` | 16 / 24 | 600 | 0 | List item titles, emphasised inline headings |
| `body-lg` | 18 / 28 | 400 | 0 | Intro paragraphs, long-form reading |
| `body-md` | 16 / 24 | 400 | 0 | Default body text and input values |
| `body-sm` | 14 / 20 | 400 | 0 | Table cells, dense UI copy |
| `label-lg` | 16 / 24 | 600 | 0 | Large buttons |
| `label-md` | 14 / 20 | 600 | 0 | Buttons, form labels, nav items, tabs |
| `label-sm` | 12 / 16 | 600 | 0.02em | Badges, table headers (may be uppercase) |
| `caption` | 12 / 16 | 400 | 0 | Helper text, timestamps, metadata |
| `data-md` | 14 / 20 | 500 | 0 | Numeric table cells (`tnum` tabular figures) |
| `data-display` | 32 / 40 | 700 | -0.02em | KPI values on stat cards (`tnum`) |

Rules:
- Use only weights **400, 500, 600 and 700**.
- Every line-height is a multiple of 4px, so text sits on the spacing grid.
- Numbers that line up in columns or update live **must** use `data-md`/`data-display`, which enable tabular figures so digits don't shift.
- Uppercase is allowed only on `label-sm` (table headers, overlines), and always with its positive tracking.
- Body text line length: 60–80 characters (`max-width: 72ch`).
- Respect user font scaling: implement sizes in `rem` (16px = 1rem) in production CSS.

## Layout

### Spacing scale

The system runs on a **4px base unit with a 2px micro-step**. The smallest steps (2, 4, 6, 8) handle fine adjustments inside components: icon gaps, badge padding, checkbox offsets. Larger steps (12 → 64) handle composition between components.

| Token | Value | Typical use |
|:--|:--|:--|
| `3xs` | 2px | Hairline offsets, icon-to-text nudge |
| `2xs` | 4px | Gap inside badges, label-to-input gap |
| `xs` | 6px | Tooltip padding, tight icon gaps |
| `sm` | 8px | Gap between inline controls, badge horizontal padding |
| `md` | 12px | Input/cell padding, nav item padding |
| `lg` | 16px | Button horizontal padding, form field gap |
| `xl` | 24px | Card/modal padding, grid gutter |
| `2xl` | 32px | Section spacing, desktop page margin |
| `3xl` | 48px | Large section breaks |
| `4xl` | 64px | Page-level vertical rhythm, hero spacing |

Never use values off this scale (no 10px, 14px, 20px paddings).

### Grid and breakpoints

- **12-column fluid grid** (`columns: 12`), `gutter` 24px, max content width `container-max` 1280px, centred.
- **Page margins:** `margin-mobile` 16px below 640px; `margin-desktop` 32px from 1024px up (24px in between).
- **Breakpoints:** `sm` 640px · `md` 768px · `lg` 1024px · `xl` 1280px · `2xl` 1536px.
- **App shell:** 64px top bar (`nav-topbar`), 256px sidebar (`nav-sidebar`) from 1024px up. Below 1024px the sidebar collapses into a drawer opened from the top bar.
- **Dashboards:** stat cards in a responsive grid of `repeat(auto-fill, minmax(240px, 1fr))` with a 24px gap. Charts span 6 or 12 columns.
- **Forms:** single column, max width 560px, 16px between fields, 32px between field groups.
- **Touch targets:** at least 40×40px for pointer UIs and 44×44px on touch. Small (32px) buttons get invisible hit-area padding on touch devices.

## Elevation & Depth

Depth is **soft and quiet**. Shadows are low-opacity, warm-tinted (based on `on-surface` #1A1714 rather than pure black) and diffuse. In light mode, hierarchy comes mainly from **surface tone + a 1px `outline-variant` border**. Shadows only add lift.

| Level | Used for | CSS `box-shadow` (light) |
|:--|:--|:--|
| 0 Flat | Canvas, table rows, sidebar | `none` |
| 1 Raised | Cards, stat cards, inputs on canvas | `0 1px 2px 0 rgba(26, 23, 20, 0.06), 0 1px 1px 0 rgba(26, 23, 20, 0.04)` |
| 2 Floating | Dropdowns, popovers, hovered interactive cards, sticky headers | `0 4px 12px -2px rgba(26, 23, 20, 0.08), 0 2px 4px -1px rgba(26, 23, 20, 0.04)` |
| 3 Overlay | Modals, dialogs, toasts | `0 16px 40px -8px rgba(26, 23, 20, 0.16), 0 4px 12px -4px rgba(26, 23, 20, 0.08)` |

**Dark theme:** shadows barely show on dark backgrounds, so elevation is expressed by **lighter surface tone** (`dark-surface` → `dark-surface-container` → `dark-surface-container-high`) plus a 1px `dark-outline-variant` border. If a shadow is used, it is `0 8px 24px -4px rgba(0, 0, 0, 0.48)` at level 2–3 only.

### Borders

| Use | Width | Colour |
|:--|:--|:--|
| Card, divider, table row separator | 1px | `outline-variant` / `dark-outline-variant` |
| Input, checkbox, radio, outline button | 1px | `outline` / `dark-outline` |
| Input hover | 1px | `on-surface-variant` |
| Input focus | 1px border `primary-strong` + focus ring | see focus ring |
| Input error | 1px | `error` / `dark-error` |
| Selected card / active tab indicator | 2px | `primary` |

### Focus ring

All interactive elements use a single, consistent focus treatment, shown on `:focus-visible` only:

- **Light:** `outline: 2px solid #B83F0A; outline-offset: 2px;` (`primary-strong`, 5.59:1 against white).
- **Dark:** `outline: 2px solid #FF5C16; outline-offset: 2px;` (`dark-primary`, ≥4.7:1 on all dark surfaces).

Never remove focus outlines without replacing them with this ring.

### Motion

Motion is functional and brief: 120ms for hover/press colour changes, 200ms for popovers and menus, 240ms for modals and drawers, using `cubic-bezier(0.2, 0, 0, 1)`. Animate only `opacity`, `transform`, `background-color`, `border-color` and `box-shadow`. Under `prefers-reduced-motion: reduce`, drop transforms and keep only opacity fades of ≤120ms.

## Shapes

The shape language is **softly geometric**: small, consistent radii that feel modern and precise rather than bubbly. The scale climbs in 2px steps at the small end, so nested shapes stay harmonious.

| Token | Value | Applies to |
|:--|:--|:--|
| `none` | 0px | Tables, full-bleed bars, dividers |
| `xs` | 2px | Inline code, focus-adjacent inner shapes, progress bars |
| `sm` | 4px | Checkboxes, tooltips, small tags |
| `md` | 6px | **Buttons, inputs, selects, nav items, icon buttons** (default control radius) |
| `lg` | 8px | **Cards, stat cards, alerts, dropdown menus** |
| `xl` | 12px | Modals, drawers, large panels |
| `2xl` | 16px | Marketing / empty-state feature blocks |
| `full` | 9999px | Badges, pills, avatars, switches, radio buttons, status dots |

**Nesting rule:** inner radius = outer radius − padding (minimum `xs`). For example, a button inside a 12px-radius modal keeps its own 6px radius; it doesn't inherit 12px.

Icons: a 1.5px-stroke outline icon set on a 24px grid (16px and 20px sizes in dense UI), coloured with `currentColor`.

## Components

Every component below lists its tokens in front matter. Hover, active, disabled and `-dark` variants are separate entries with related names. States that tokens cannot express (borders, focus, shadows) are specified here.

### Buttons

| Variant | Tokens | When to use |
|:--|:--|:--|
| Primary | `button-primary` (+ `-hover`, `-active`, `-disabled`, and `-dark` versions of each) | The single most important action on the view |
| Secondary | `button-secondary` (+ `-hover`, `-dark`, `-hover-dark`) | Strong but non-primary actions ("Export", "Invite") |
| Outline | `button-outline` (+ `-hover`, `-dark`) | Default for most actions, Cancel in dialogs; 1px `outline` border |
| Ghost | `button-ghost` (+ `-hover`, `-hover-dark`) | Low-emphasis inline actions, toolbar actions; transparent background in practice |
| Destructive | `button-destructive` (+ `-hover`, `-dark`, `-hover-dark`) | Irreversible actions, ideally confirmed in a modal |
| Icon | `icon-button` | Icon-only actions; **must** have `aria-label` and a tooltip |

- **Sizes:** `button-sm` 32px · default 40px · `button-lg` 48px. Label is `label-md` (`label-sm` small, `label-lg` large); icon gap is `sm` (8px), icons 16/20px.
- **States:**
  - *Default*: as tokens. Level-0 elevation; primary may use level 1.
  - *Hover*: `-hover` background; transition 120ms.
  - *Active/pressed*: `-active` background, plus `transform: translateY(1px)` (skipped under reduced motion).
  - *Focus-visible*: the system focus ring.
  - *Disabled*: `button-primary-disabled` colours for all filled variants; outline/ghost use `on-surface-disabled` text. Set `cursor: not-allowed`, no hover change, and use `disabled` / `aria-disabled="true"`.
  - *Loading*: keep the width, replace the label with a 16px spinner plus visually hidden "Loading…" text, set `aria-busy="true"`, and block repeat clicks.
- Labels are verbs in sentence case ("Save changes"), never all caps.

### Forms

- **Text input / select / textarea:** `input` tokens. 40px height (textarea min 96px), 12px horizontal padding, 1px `outline` border, `md` radius, `body-md` value text, placeholder in `on-surface-variant`.
- **Anatomy:** `input-label` above the field (4px gap) → field → `input-helper` or `input-error-message` below (4px gap). Required fields mark the label with " *" and set `aria-required="true"`. Never use placeholder text as the only label.
- **States:**
  - *Hover*: border becomes `on-surface-variant`.
  - *Focus*: border `primary-strong` + focus ring.
  - *Error*: `input-error` with a 1px `error` border, an error icon, and an `input-error-message` linked via `aria-describedby`, plus `aria-invalid="true"`.
  - *Disabled*: `input-disabled` / `input-disabled-dark`.
  - *Read-only*: `surface-container-low` background with no border change.
- **Checkbox:** 18px box, `sm` radius, 1px `outline` border; checked uses `checkbox-checked` (orange fill, dark check mark); indeterminate shows a dark dash on the orange fill.
- **Radio:** 18px circle, 1px `outline` border; selected uses a 2px `primary` ring with an 8px `primary` centre dot.
- **Switch:** `switch-track-on` / `switch-track-off`, 36×20px, a 16px white thumb with level-1 shadow; use `role="switch"` and `aria-checked`.
- **Validation:** validate on blur and on submit, not on every keystroke. On submit, move focus to the first invalid field and show a summary for long forms.

### Cards

- `card`: white surface, 1px `outline-variant` border, `lg` radius, 24px padding, level-1 elevation. In dark mode, `card-dark` with a `dark-outline-variant` border and no shadow.
- **Anatomy:** header (`headline-sm` title, optional `body-sm` description and trailing actions) → content → optional footer separated by a `divider`, actions right-aligned.
- **Interactive cards** (whole card clickable): `card-interactive-hover` background plus level-2 elevation on hover, focus ring on the card, a single link/button target (no nested interactive elements). A selected card gets a 2px `primary` border.

### Navigation

- **Top bar (`nav-topbar`):** 64px tall, `surface` background, 1px bottom `outline-variant` border. Holds the logo (left), global search, then notifications and the user menu (right). Sticky; gains level-2 elevation once content scrolls under it.
- **Sidebar (`nav-sidebar`):** 256px wide, `surface-container-low` background (dark: `nav-sidebar-dark`), 12px padding, items grouped with `label-sm` uppercase group headers.
- **Nav item:** `nav-item` (36px, `md` radius, 20px icon + `label-md`). Hover is `nav-item-hover`. The current page uses `nav-item-active` (peach container, dark-orange text), with `aria-current="page"`.
- **Tabs:** `tab` / `tab-active`. The active tab has `on-surface` text and a 2px `primary` bottom indicator. Use `role="tablist"`/`tab`/`tabpanel` and arrow-key navigation.
- **Links:** `link` uses `primary-strong`, underlined on hover and always underlined inside body copy. In dark mode, `link-dark` uses `dark-primary`.
- **Breadcrumbs:** `body-sm` in `on-surface-variant`, `/` separators, current page in `on-surface` with `aria-current="page"`.

### Dashboards

- **Canvas:** `dashboard-canvas` (`background` #F7F5F3 / `dark-background`) with 24px padding. White cards sit on the warm canvas.
- **Stat card:** `stat-card` contains `stat-label` (`label-md`, `on-surface-variant`) → `stat-value` (`data-display`) → `stat-delta-positive` / `stat-delta-negative` pill with an arrow icon **and** a sign ("+12.4%"). Colour is never the only signal.
- **Charts:** series 1 `primary` #FF5C16, series 2 `tertiary` #1D4ED8, series 3 `secondary` #26211E, series 4 `outline` #857E77. Gridlines `outline-variant`, axes in `caption` / `on-surface-variant`. Lines 2px, bar radius `xs` on the top corners. Provide a data table or text summary as an accessible alternative.
- **Empty / loading:** skeletons use `surface-container` blocks with the target radius; empty states give a `headline-sm` message, a `body-sm` explanation and one primary action.

### Tables

- **Header:** `table-header`, 40px tall, `label-sm` text (sentence case, or uppercase with tracking), `surface-container-low` background, sticky on scroll.
- **Rows:** `table-row`, 48px default (36px compact density), `body-sm`, 1px `outline-variant` bottom border, no zebra striping.
- **States:** hover is `table-row-hover`. Selected is `table-row-selected` with the leading checkbox checked. Focus-visible on a row draws the focus ring inset (`outline-offset: -2px`).
- **Numbers:** `table-cell-numeric` (`data-md`, tabular figures), right-aligned. Text is left-aligned. Status uses badges.
- **Sorting:** clickable header with a sort icon and `aria-sort`. **Pagination** or virtualisation beyond 50 rows. Long text truncates with an ellipsis and its full value in a `title`/tooltip.
- **Responsiveness:** horizontal scroll inside the card below 768px, with the first column sticky.
- Dark mode: `table-header-dark`, `table-row-dark`, `table-row-hover-dark`.

### Modals

- **Container:** `modal`, 480px wide by default (sm 400px, lg 640px, max `calc(100vw - 32px)`), `xl` radius, 24px padding, level-3 elevation. Dark: `modal-dark`.
- **Backdrop:** `modal-scrim` / `modal-scrim-dark`.
- **Anatomy:** `modal-title` (`headline-sm`) with a close icon-button → `body-md` content → footer actions right-aligned with an 8px gap: secondary action (outline) on the left, primary/destructive on the right.
- **Behaviour:** `role="dialog"` with `aria-modal="true"` and `aria-labelledby` pointing at the title. Focus moves to the first focusable element (or the title) on open, is trapped while open, and returns to the trigger on close. `Esc` and the close button dismiss it; backdrop click dismisses non-destructive modals only. Body scroll is locked.
- Enter: fade + scale 0.98 → 1 in 240ms; reduced motion: fade only.

### Feedback & overlays

- **Badges:** `badge-neutral`, `badge-brand`, `badge-success`, `badge-warning`, `badge-error`, `badge-info` (and `-dark` variants): 24px tall, `full` radius, `label-sm`, 8px horizontal padding, optional 8px status dot (`status-dot-*`).
- **Alerts / inline banners:** `alert-info` pattern (container colour + on-container text, `lg` radius, 16px padding, leading icon). Swap in success/warning/error container tokens for other statuses. Use `role="status"`, or `role="alert"` for errors.
- **Toasts:** `toast` / `toast-dark` (inverse surface and text, `body-sm`, `lg` radius), level 3, bottom-right, auto-dismiss after 5s (never for errors), pause on hover/focus.
- **Tooltips:** `tooltip` / `tooltip-dark` (inverse surface, `caption`, `sm` radius, 6px padding, max-width 240px), shown after 300ms on hover **and** focus, dismissed with `Esc`. Brand emphasis inside tooltips uses `tooltip-accent`.
- **Dividers:** `divider` / `divider-dark`, 1px.

## Accessibility

- **Contrast:** all text tokens meet WCAG 2.2 AA (≥4.5:1). Large/bold display text and non-text UI (borders, icons, focus rings) meet ≥3:1. Key verified pairs: `on-primary` on `primary` 6.30:1 · `primary-strong` on white 5.59:1 · `on-surface-variant` on `surface-container` 7.00:1 · `dark-primary` on `dark-surface` 5.73:1 · `dark-on-surface-variant` on `dark-surface-container-high` 6.62:1.
- **Never put white text on #FF5C16** (3.09:1). Never use #FF5C16 as text on light backgrounds; use `primary-strong`.
- **Colour is never the only signal:** status needs an icon or text, links in prose are underlined, chart series get labels or patterns, and deltas carry a +/− sign.
- **Keyboard:** every interactive element is reachable by Tab in visual order and activatable with Enter/Space. Composite widgets (tabs, menus, radio groups) use arrow keys. A "Skip to content" link is the first focusable element.
- **Focus:** always visible via `:focus-visible` with the system ring; never trapped except inside modals.
- **Semantics:** use native elements first (`button`, `a`, `input`, `table`, `dialog`), and ARIA only to fill gaps. Every icon-only control has an accessible name.
- **Theme preference:** honour `prefers-color-scheme` by default, let users override it, and persist the choice. Honour `prefers-reduced-motion` and `forced-colors` (use `CanvasText`/`Highlight` system colours, and keep borders visible because shadows disappear).
- **Text scaling:** layouts survive 200% zoom and 400% reflow (320px width) without horizontal page scroll.

## Do's and Don'ts

### Do

- Do use Ember Orange (`primary`) for **one** primary action per view and for current-selection indicators.
- Do put `on-primary` (#1A0800) text on every orange fill.
- Do use `primary-strong` (#B83F0A) whenever orange must be read as text on a light surface.
- Do build hierarchy with type roles, spacing and surface tone before reaching for colour or shadow.
- Do keep all spacing on the 2/4/6/8/12/16/24/32/48/64 scale and all radii on the defined `rounded` scale.
- Do use `md` (6px) for controls, `lg` (8px) for cards and `xl` (12px) for modals, consistently.
- Do implement light and dark themes from the same variable names so components never fork.
- Do use tabular figures (`data-md`, `data-display`) for all numeric data.
- Do provide hover, active, focus-visible, disabled, loading and error states for every interactive component.
- Do pair every status colour with an icon or text label.

### Don't

- Don't put white text on #FF5C16. It fails WCAG AA at 3.09:1.
- Don't use orange for large background areas, page headers, or more than ~10% of a screen.
- Don't use orange for warnings or errors; warning is amber, error is red.
- Don't introduce new colours, gradients, fonts or font weights outside this file.
- Don't use heavy, dark or coloured shadows; keep elevation soft and warm-tinted, and use tonal layers in dark mode.
- Don't mix radius families in one view (e.g. pill buttons next to 6px inputs).
- Don't use off-scale spacing like 10px, 14px or 20px.
- Don't remove focus outlines or rely on hover-only affordances.
- Don't use placeholder text as a field label.
- Don't place two primary buttons side by side; demote one to secondary or outline.

## Agent Implementation Guide

A minimal, framework-agnostic starting point. Generate the full variable set from the tokens above (for example `npx @google/design.md export --format css-tailwind DESIGN.md` or `--format dtcg`), then layer the theme switch on top:

```css
:root {
  --color-primary: #FF5C16;
  --color-on-primary: #1A0800;
  --color-primary-strong: #B83F0A;
  --color-background: #F7F5F3;
  --color-surface: #FFFFFF;
  --color-on-surface: #1A1714;
  --color-on-surface-variant: #57514B;
  --color-outline: #857E77;
  --color-outline-variant: #E3DFDA;
  --focus-ring: #B83F0A;
  --shadow-1: 0 1px 2px 0 rgba(26, 23, 20, 0.06), 0 1px 1px 0 rgba(26, 23, 20, 0.04);
  --radius-control: 6px;
  --radius-card: 8px;
  --font-sans: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  color-scheme: light;
}

[data-theme="dark"] {
  --color-primary: #FF5C16;
  --color-on-primary: #1A0800;
  --color-primary-strong: #FF5C16;
  --color-background: #121110;
  --color-surface: #1A1816;
  --color-on-surface: #F3F1EE;
  --color-on-surface-variant: #B5ADA6;
  --color-outline: #8C857E;
  --color-outline-variant: #3A3633;
  --focus-ring: #FF5C16;
  --shadow-1: none;
  color-scheme: dark;
}
/* Repeat the dark block inside @media (prefers-color-scheme: dark)
   scoped to :root:not([data-theme="light"]) to follow the OS setting. */

:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
```

Checklist before an agent considers a screen done:

1. Every colour, size, radius and spacing value maps to a token in this file.
2. At most one `button-primary` is visible per view.
3. The screen renders correctly in both light and dark themes.
4. All interactive elements show hover, focus-visible and disabled states; async actions show loading.
5. It can be navigated with the keyboard alone, and modals trap and restore focus.
6. `npx @google/design.md lint DESIGN.md` reports no errors after any edit to this file.
