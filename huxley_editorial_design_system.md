---
name: "Huxley Editorial"
description: "A formal, high-contrast magazine-style editorial design system pairing off-white alabaster surfaces, deep charcoal ink, and subtle warm terracotta accents."
---

## Overview

Huxley Editorial is a formal, magazine-inspired design system modeled after contemporary cultural and streetwear publications. It pairs generous negative space, crisp hairline dividers, and high-contrast Didone serif display typography with geometric sans-serif body copy and technical monospace callouts. The aesthetic is calm, authoritative, and tactile—foregrounding photography and structured editorial specifications without decorative clutter.

## Colors

The palette is anchored in warm off-white alabaster surfaces and deep charcoal ink, punctuated by a restrained terracotta accent for primary actions, active indicators, and technical callout highlights. Semantic roles adapt cleanly between light and dark modes while preserving WCAG AA contrast.

- **Primary & Accent:** Terracotta (`#954524` in light mode) provides a warm, understated focal point for primary CTAs, active timeline markers, and highlighted medical badges.
- **Surfaces & Ink:** Warm off-white (`#FFF8F6`) and deep charcoal (`#221A17`) establish formal magazine contrast, with subtle tonal surface steps (`surface-container-low`, `surface-container`) for cards and modal overlays.
- **Dividers:** Hairline `outline-variant` rules (`#DBC1B8`) structure sections and tables without heavy borders.

```yaml
colors:
  light:
    primary: "#954524"
    on-primary: "#FFFFFF"
    primary-container: "#B45D3A"
    on-primary-container: "#FFFDFF"
    secondary: "#7F5443"
    on-secondary: "#FFFFFF"
    secondary-container: "#FEC5B0"
    on-secondary-container: "#7A4F3F"
    tertiary: "#00676B"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#008287"
    on-tertiary-container: "#F6FFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F6"
    on-background: "#221A17"
    surface: "#FFF8F6"
    surface-dim: "#E7D7D1"
    surface-bright: "#FFF8F6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF1EC"
    surface-container: "#FCEAE5"
    surface-container-high: "#F6E5DF"
    surface-container-highest: "#F0DFDA"
    on-surface: "#221A17"
    surface-variant: "#F8DDD4"
    on-surface-variant: "#55433C"
    outline: "#88726B"
    outline-variant: "#DBC1B8"
    inverse-surface: "#382E2B"
    inverse-on-surface: "#FFEDE8"
    inverse-primary: "#FFB59A"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#FFB59A"
    on-primary: "#5A1B00"
    primary-container: "#B45D3A"
    on-primary-container: "#FFFDFF"
    secondary: "#F2BAA5"
    on-secondary: "#4A2719"
    secondary-container: "#673F30"
    on-secondary-container: "#E3AC98"
    tertiary: "#75D5DA"
    on-tertiary: "#003739"
    tertiary-container: "#008287"
    on-tertiary-container: "#F6FFFF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1A120F"
    on-background: "#F0DFDA"
    surface: "#1A120F"
    surface-dim: "#1A120F"
    surface-bright: "#413733"
    surface-container-lowest: "#140C0A"
    surface-container-low: "#221A17"
    surface-container: "#261E1B"
    surface-container-high: "#312825"
    surface-container-highest: "#3D332F"
    on-surface: "#F0DFDA"
    surface-variant: "#55433C"
    on-surface-variant: "#DBC1B8"
    outline: "#A38C84"
    outline-variant: "#55433C"
    inverse-surface: "#F0DFDA"
    inverse-on-surface: "#382E2B"
    inverse-primary: "#974726"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A three-family editorial hierarchy: **Playfair Display** delivers dramatic, high-contrast Didone headlines and oversized section numerals; **Raleway** provides crisp geometric sans-serif clarity for body prose and UI controls; **Red Hat Mono** anchors technical dimension callouts, timestamps, medical dates, and tabular specifications.

```yaml
typography:
  display-xl:
    fontFamily: "Playfair Display"
    fontSize: 72px
    fontWeight: 600
    lineHeight: 76px
    letterSpacing: -1.5px
  display-xl-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 52px
    fontWeight: 600
    lineHeight: 58px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Raleway"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Raleway"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Raleway"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Raleway"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 1px
  label-sm:
    fontFamily: "Raleway"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 1.2px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Desktop uses a 12-column fluid editorial grid with an asymmetric 50/50 split-screen scrollytelling stage: a sticky full-height portrait frame on the left and a generous, single-column scrollable editorial stream on the right. Below the `lg` breakpoint, the portrait stacks cleanly above the editorial sections. A strict 8px base rhythm governs component padding and section separation.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 40px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** and **crisp 1px hairline dividers** (`outline-variant`) rather than drop shadows. Primary content sits on `surface` (`#FFF8F6`), structured cards sit on `surface-container-low` (`#FFF1EC`) or `surface-container-lowest` (`#FFFFFF`), and modal overlays use a clean `scrim` backdrop with a sharp-edged elevated surface.

## Shapes

Architectural, razor-sharp corners reinforce the print-magazine aesthetic. Cards, buttons, and modal containers use minimal `2px` or `4px` radii, while status pills and interactive tags use `full` pill geometry when functioning as floating callouts.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Motion is restrained, editorial, and purposeful. Scroll-triggered section reveals and interactive modal transitions use smooth deceleration curves (`cubic-bezier(0.2, 0, 0, 1)`), while button hover states respond crisply within `150ms`. All motion honors `prefers-reduced-motion` and animates only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Copy is formal, concise, and journalistic—written like a curated dossier or feature profile rather than casual pet-app prose. Section titles use title case, technical labels use uppercase tracking, and all measurements, dates, and schedules use tabular numerals (`tabular-nums`) for effortless scanning.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
