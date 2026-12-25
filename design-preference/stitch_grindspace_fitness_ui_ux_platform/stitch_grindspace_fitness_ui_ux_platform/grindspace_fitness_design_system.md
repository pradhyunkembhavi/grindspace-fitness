---
name: "Grindspace Fitness Design System"
description: "Bold, dark-mode industrial athletic design system for Grindspace Fitness featuring Electric Lime (#C6FF00) accents, Space Grotesk display typography, and high-contrast modular surfaces."
---

## Overview

Grindspace Fitness is an international performance-first gym brand built around the ethos *"BUILT BY DISCIPLINE. DEFINED BY GRIND."* The visual language combines **High-Contrast Minimalism** with **Modern Industrial Precision**: deep obsidian surfaces (`#090909` to `#171717`), razor-sharp `#292929` structural hairlines, cinematic athletic photography, and disciplined Electric Lime (`#C6FF00`) highlights reserved strictly for primary actions, active states, and key performance metrics.

Target audiences span dedicated strength athletes, busy professionals seeking a premium training environment, and gym administrators managing memberships, schedules, and payments. Every interface prioritizes immediate scannability, zero decorative clutter, and tactile authority.

---

## Colors

The palette is strictly dark-mode native. Rather than pure `#000000`, it uses `#090909` as the primary canvas and steps outward through `#111111` and `#171717` to establish depth without heavy drop shadows. Electric Lime (`#C6FF00`) is the sole chromatic brand accent and must always pair with `#090909` (`on-primary`) for text and icons.

- **Primary (`#C6FF00`):** Electric Lime. Reserved for primary CTAs, active navigation indicators, featured membership borders, and key metric highlights.
- **Surface Hierarchy (`#090909` → `#111111` → `#171717`):** Primary background (`surface`), secondary section/sidebar background (`surface-container-low`), and card/panel background (`surface-container`).
- **Text (`#FFFFFF` / `#A3A3A3`):** Pure white (`on-surface`) for headings and primary data; neutral gray (`on-surface-variant`) for supporting copy and metadata.
- **Borders (`#292929`):** Subtle 1px structural dividers (`outline-variant`) separating cards, table rows, and navigation rails.
- **Semantic Status:** Success (`#22C55E`), Error (`#EF4444`), and Warning (`#F59E0B`) are used strictly for membership statuses, payment states, and form validation.

```yaml
colors:
  primary: "#C6FF00"
  on-primary: "#090909"
  primary-hover: "#BEF500"
  primary-container: "#273500"
  on-primary-container: "#D9FF78"
  surface: "#090909"
  on-surface: "#FFFFFF"
  surface-container-low: "#111111"
  surface-container: "#171717"
  surface-container-high: "#1F1F1F"
  on-surface-variant: "#A3A3A3"
  outline: "#404040"
  outline-variant: "#292929"
  success: "#22C55E"
  on-success: "#090909"
  success-container: "#0F291A"
  on-success-container: "#4ADE80"
  error: "#EF4444"
  on-error: "#1C1C1C"
  error-container: "#2D1212"
  on-error-container: "#FCA5A5"
  warning: "#F59E0B"
  on-warning: "#090909"
  warning-container: "#2B1F09"
  on-warning-container: "#FCD34D"
```

---

## Typography

A three-family contrast pairing drives hierarchy: **Space Grotesk** for bold, architectural headlines (often uppercase with tight tracking), **Instrument Sans** for clean, legible body copy and dashboard controls, and **Space Mono** for transaction IDs, dates, pricing figures, and tabular telemetry.

All levels exceeding `32px` include a `-mobile` counterpart for responsive viewports (`390px`). Numeric figures, currency (`₹`), and dates always use `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 68px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.75px
  display-md:
    fontFamily: "Space Grotesk"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -1px
  display-md-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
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
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Space Grotesk"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.5px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.6px
  mono-md:
    fontFamily: "Space Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
```

---

## Layout & Spacing

Marketing pages use a **12-column Fixed-Max-Width Grid** (`max-w-[1280px]`) with generous vertical breathing room (`64px`–`96px` section spacing on desktop, `48px` on mobile). Authenticated User and Admin Dashboards use a **persistent 260px dark sidebar** on desktop (`lg:` and above) paired with a fluid main workspace (`p-6` to `p-8`), collapsing into a slide-over drawer on tablet (`768px`) and mobile (`390px`).

All spacing follows a strict `4px` / `8px` modular grid.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  section: 80px
```

---

## Elevation & Depth

Depth is achieved through **tonal surface stepping** (`#090909` → `#111111` → `#171717` → `#1F1F1F`) and crisp `1px` borders (`#292929`). Drop shadows are minimal and subtle (`0 8px 24px rgba(0, 0, 0, 0.45)`), reserved for floating dropdowns, sticky headers, and modal dialogs. Avoid neon glow blobs, heavy gradients, or glassmorphism blurs that obscure legibility.

---

## Shapes

Corners sit cleanly in the **10px–16px** architectural range for cards, buttons, inputs, and modals, balancing industrial precision with modern usability. Status badges and pills use `full` (`9999px`) or `sm` (`6px`) depending on context.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  full: 9999px
```

---

## Motion & Micro-interaction

Interactions are crisp, immediate, and restrained—never bouncy or decorative. State transitions on buttons, links, and cards animate `color`, `background-color`, `border-color`, `opacity`, or `transform` only. All motion respects `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

---

## Voice & Content Strategy

- **Tone:** Disciplined, direct, confident, athletic. No fluff, no buzzwords ("elevate", "reimagine", "seamless").
- **Capitalisation:** Display headlines and primary CTAs use **ALL CAPS** (`YOUR LIMITS ARE MADE TO BE BROKEN.`, `EXPLORE MEMBERSHIPS`) for architectural impact; body copy, table headers, and form labels use **Sentence case** or clean **Title Case**.
- **Action Labels:** Use concrete verb-outcome phrases (`Explore Memberships`, `Choose Plan`, `Proceed to Razorpay`, `Renew Membership`, `Update Password`).
- **Currency & Dates:** All pricing is formatted in Indian Rupees (`₹2,000`, `₹5,000`, `₹9,000`, `₹12,000`) with `tabular-nums`. Dates use `DD MMM YYYY` (e.g., `15 Jan 2027`).
- **Do's and Don'ts:**
  - **Do** keep Electric Lime (`#C6FF00`) high-impact by reserving it for primary CTAs, active nav states, and featured highlights.
  - **Do** maintain exact membership pricing (`₹2,000` / 1 Month, `₹5,000` / 3 Months, `₹9,000` / 6 Months, `₹12,000` / 12 Months) with no invented discounts.
  - **Don't** collect or display raw credit card inputs on Checkout—use Razorpay checkout initiation only.
  - **Don't** invent real street addresses, phone numbers, or social handles; use clean placeholders.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
