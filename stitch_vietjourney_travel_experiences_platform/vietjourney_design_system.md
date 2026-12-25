---
name: "VietJourney Design System"
description: "Clean, photography-led travel experiences booking design system with crisp white surfaces, deep navy typography, and vibrant orange action cues."
---

## Overview

VietJourney is a travel experiences booking platform focused exclusively on Vietnam. The design system balances an energetic, trustworthy booking experience with editorial travel photography. It uses a **Corporate / Modern** aesthetic: generous white surfaces, crisp hairline dividers, deep navy ink for high legibility, and vibrant orange calls to action that guide travelers from discovery to booking without visual clutter.

## Colors

The palette pairs a crisp white canvas (`#FFFFFF`) and deep navy ink (`#1A2B49`) with a vibrant orange (`#FF5533`) reserved for primary search and booking actions, plus warm amber (`#FFB800`) for verified star ratings and semantic badge hues for scarcity and savings.

```yaml
colors:
  primary: "#1A2B49"
  on-primary: "#FFFFFF"
  primary-container: "#EDF0FF"
  on-primary-container: "#1A2B49"
  brand-orange: "#FF5533"
  brand-orange-hover: "#E64525"
  on-brand-orange: "#192A48"
  secondary: "#0071EB"
  on-secondary: "#FFFFFF"
  star-amber: "#FFB800"
  badge-scarcity: "#C62828"
  on-badge-scarcity: "#FFFFFF"
  discount-red: "#C62828"
  success: "#1B7A43"
  on-success: "#FFFFFF"
  surface: "#FFFFFF"
  on-surface: "#1A2B49"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F5F7FA"
  surface-container: "#EBEEF2"
  surface-container-high: "#E1E5EC"
  on-surface-variant: "#5A6577"
  outline: "#75777E"
  outline-variant: "#DCE0E6"
  footer-bg: "#1A2B49"
  on-footer: "#FFFFFF"
  on-footer-muted: "#B6C7EC"
```

## Typography

VietJourney uses a modern geometric and neo-grotesque sans-serif pairing: **Plus Jakarta Sans** for display, section headings, and card titles, and **Instrument Sans** for body copy, metadata, ratings, and form controls. **Spline Sans Mono** is reserved for optional reference codes. Currency figures (`₫`) and review counts use `tabular-nums` for clean vertical scanning.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 48px
    fontWeight: 800
    lineHeight: 56px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 30px
    fontWeight: 800
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.1px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop uses a centered container (`max-w-[1280px]`) inside a `1440px` viewport with `32px` horizontal gutters, 4-column activity card grids, and generous vertical section rhythm (`56px`–`64px` between major sections). Mobile (`390px`) uses a fluid single-column or 2-column compact grid with `16px` horizontal page margins and stacked search controls.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 56px
  page-margin: 16px
```

## Elevation & Depth

Surfaces rely on crisp `1px` hairline borders (`outline-variant`) and subtle, diffused ambient shadows on interactive cards, floating search bars, and wishlist buttons. Hero headlines sit over a dark gradient scrim (`rgba(15, 25, 45, 0.55)` to transparent) to guarantee high text contrast over photography.

## Shapes

Cards and destination tiles use `12px` (`md`) rounded corners, badges use `4px` (`sm`), and the primary search bar, interest pills, and primary Search button use pill-shaped `9999px` (`full`) radii.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate: card image zoom and shadow lift settle in `200ms`, while button and link color transitions complete in `120ms`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  card-hover:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is written in clear, inviting English using sentence case for titles and buttons. Tour titles follow the format `Destination: Activity Title` or `From Origin: Activity Title`. Prices always display in Vietnamese Dong (`₫`) with dot/comma thousand separators (`1,250,000 ₫`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
