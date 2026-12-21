---
name: "CampusConnect Design System"
description: "A crisp, structured SaaS design system pairing deep academic navy, clean white surfaces, and light sky-blue accents for university collaboration."
---

## Overview

CampusConnect is built for university students managing coursework, study groups, shared notes, campus notices, and AI-assisted learning in one cohesive workspace. The interface pairs a grounded **Corporate / Modern** SaaS structure with approachable clarity: high-contrast dark navy navigation anchors the workspace, while crisp white cards and soft sky-blue highlights keep dense academic schedules scannable without visual fatigue.

The visual tone is **focused, reliable, and student-friendly**—built to feel fast and trustworthy like a modern productivity suite rather than a cluttered legacy university portal.

## Colors

The palette pairs deep academic navy (`#00142F` and `#0F294A`) for structural authority and primary actions with bright sky-blue (`#006398` and `#CCE5FF`) for active states, study highlights, and interactive accents, set against clean off-white (`#FAF9FC`) and pure white (`#FFFFFF`) card surfaces.

- **Primary:** Deep navy used for the persistent sidebar, primary calls to action, and brand identity.
- **Secondary:** Cerulean and light sky blue used for active navigation states, interactive links, progress bars, and informational badges.
- **Status Colors:** Semantic green, amber, and red tokens reserved strictly for assignment completion, upcoming deadlines, and overdue alerts.

```yaml
colors:
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#0F294A"
    on-primary: "#FFFFFF"
    primary-container: "#183152"
    on-primary-container: "#EBF1FF"
    secondary: "#006398"
    on-secondary: "#FFFFFF"
    secondary-container: "#CCE5FF"
    on-secondary-container: "#003351"
    tertiary: "#004C69"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#E3F3FF"
    on-tertiary-container: "#001E2C"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F5F7FA"
    on-background: "#1B1B1E"
    surface: "#FFFFFF"
    surface-dim: "#E3E8EF"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8FAFC"
    surface-container: "#EFF3F8"
    surface-container-high: "#E6ECF4"
    surface-container-highest: "#DCE4EF"
    on-surface: "#1B1B1E"
    surface-variant: "#E0E6EF"
    on-surface-variant: "#444B59"
    outline: "#6E7787"
    outline-variant: "#CBD5E1"
    inverse-surface: "#0F294A"
    inverse-on-surface: "#F2F5FA"
    inverse-primary: "#B0C8F1"
    shadow: "#0F294A"
    scrim: "#00142F"
  dark:
    primary: "#B0C8F1"
    on-primary: "#0F294A"
    primary-container: "#183152"
    on-primary-container: "#D5E3FF"
    secondary: "#93CCFF"
    on-secondary: "#003351"
    secondary-container: "#004B73"
    on-secondary-container: "#CCE5FF"
    tertiary: "#7BD0FF"
    on-tertiary: "#00354A"
    tertiary-container: "#004C69"
    on-tertiary-container: "#C4E7FF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0B1524"
    on-background: "#E3E8EF"
    surface: "#111D30"
    surface-dim: "#0B1524"
    surface-bright: "#24344D"
    surface-container-lowest: "#08101C"
    surface-container-low: "#152338"
    surface-container: "#1B2B44"
    surface-container-high: "#223450"
    surface-container-highest: "#2A3E5E"
    on-surface: "#E3E8EF"
    surface-variant: "#2D3B4E"
    on-surface-variant: "#B8C4D4"
    outline: "#8896AA"
    outline-variant: "#2F3F57"
    inverse-surface: "#E3E8EF"
    inverse-on-surface: "#0F294A"
    inverse-primary: "#0F294A"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

CampusConnect uses **Wix Madefor Display** for headings and page titles to give the platform a crisp geometric SaaS character, paired with **Instrument Sans** for body copy, form labels, and dense dashboard tables. **Spline Sans Mono** is used for course codes, timestamps, and quiz/code snippets.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Wix Madefor Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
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
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a **Fluid Responsive Grid** inside a persistent SaaS app shell. On desktop (`lg:` and above), a fixed `260px` dark navy sidebar anchors the left edge while the main workspace flows across a 12-column CSS Grid with `24px` gutters and `32px` page padding. On tablet (`md:`) and mobile (`<768px`), the sidebar collapses into a slide-over drawer triggered from the top bar, and multi-column grids stack cleanly into 1 or 2 columns.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface separation** (`#F5F7FA` canvas background beneath `#FFFFFF` cards) paired with crisp `1px` `outline-variant` borders and **subtle ambient navy-tinted shadows** (`0 2px 8px -2px rgba(15, 41, 74, 0.06)`). Elevated popovers, modals, and floating action bars step up to a slightly deeper soft shadow (`0 10px 24px -4px rgba(15, 41, 74, 0.10)`). Avoid heavy drop shadows or glassmorphism blurs.

## Shapes

Cards, panels, and inputs use approachable, modern rounded corners. Primary cards and containers use `16px` (`rounded-lg`), buttons and form inputs use `10px` or `12px` (`rounded-md`), and status pills, avatars, and filter chips use full pill radii (`rounded-full`). Nested elements inside a padded card step their radius down proportionally.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Hover and focus transitions on buttons, sidebar links, and cards resolve in `120ms` using `ease-out`, while drawers and modals enter in `220ms` with a gentle deceleration curve. Only `transform`, `opacity`, and color properties are animated.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Encouraging, clear, and academic-practical—never robotic or overly casual.
- **Capitalisation:** Sentence case for headings, labels, and buttons (`Add assignment`, `Download PDF`), with Title Case reserved for course names and proper nouns (`CS 301: Data Structures`).
- **Button and action labels:** Action-oriented verb phrases (`Upload notes`, `Send request`, `Generate quiz`).
- **Numbers and dates:** Use `tabular-nums` for due dates, progress percentages, and GPA/credit metrics; format dates as `Dec 19, 2026` or `Due in 2 days`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
