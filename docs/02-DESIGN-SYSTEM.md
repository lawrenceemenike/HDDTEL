# 02 — Visual Design System

## Design premise

The selected visual direction is **bright industrial editorial**: a white-led canvas, confident condensed typography, cyan identity accents, precise gridlines and documentary engineering photography. The site must feel established and accomplished, not gloomy or theatrical.

The approved reference image is `reference/approved-homepage-reference.png`. Preserve its core order and visual density, while applying the later explicit instruction that the hero image must blend naturally into the copy area without a visible seam.

## Colour tokens

| Token | Value | Use |
|---|---|---|
| `--color-white` | `#FFFFFF` | Main canvas and navigation |
| `--color-paper` | `#F5F7F8` | Alternate neutral section backgrounds |
| `--color-ink` | `#101820` | Primary headings and body text |
| `--color-charcoal` | `#111820` | Closing CTA and footer |
| `--color-muted` | `#5C6770` | Supporting copy and secondary labels |
| `--color-cyan` | `#00D1DF` | Primary accent, active state, CTA and data highlights |
| `--color-cyan-dark` | `#008C9B` | Hover/pressed treatment if needed |
| `--color-border` | `#D9E0E4` | Dividers and table rules |
| `--color-border-dark` | `rgba(255,255,255,.18)` | Rules on dark surfaces |

Cyan is an accent, not a background for every section. White should remain dominant. Use black/charcoal only for text, small contrast zones, footer and final CTA. Do not introduce purple, blue gradients, red CTA buttons or amber as a new brand colour.

## Typography system

Create a deliberate three-role system. Preferred starting point:

| Role | Typeface direction | Application |
|---|---|---|
| Display | Barlow Condensed (700–800) or a well-supported DIN-style condensed face | Hero headline, major section titles, metrics |
| Body/UI | Inter or IBM Plex Sans | Navigation, paragraph copy, controls |
| Technical/data | IBM Plex Mono or JetBrains Mono | Metric labels, project metadata, dossier fields |

Requirements:
- Avoid using a single generic sans-serif for all roles.
- Display headings should be uppercase where appropriate, compact and strongly weighted without becoming sci-fi or stencil-like.
- Body copy should be neutral, calm and highly legible.
- Technical labels should use consistent uppercase, tabular numerals and measured tracking.
- Establish a responsive type scale with `clamp()` and test real line breaks at all breakpoints.
- Do not use faux bold or rely on browser-synthesised weights when a proper font weight is available.
- Load fonts efficiently; provide robust system fallbacks.

## Layout and grid

- Desktop content max width: approximately 1440px; use fluid side gutters that scale from 24px to 56px.
- Use a consistent 12-column or equivalent grid at desktop.
- Base spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 88, 112px.
- Use 1px neutral dividers to organise metrics and technical data.
- Use square or subtly squared geometry; default border radius 0–2px, with only photographic clipping allowed to be slightly softer if it serves the composition.
- Keep cards and modules flat; avoid floating-card shadows and decorative elevation.
- Keep maximum paragraph width controlled (roughly 55–65 characters where possible).

## Hero image blend — final refinement

Hero has text on the left and a large image on the right. It must look like one continuous hero composition.

Implementation guidance:
- Use a large landscape image, positioned right/center with a responsive focal point.
- Blend the image into the left content area with a broad white-to-transparent gradient or a CSS mask. The gradient must be soft and gradual, not a sharp vertical fade.
- There must be no diagonal slash, polygon edge, visible line, border or hard split.
- Keep enough negative space behind the text; do not place high-detail equipment directly under the headline.
- Prefer authentic daylight photography with natural colour and visible operational context.
- Mobile: stack the text first, then show the hero image as a clean full-width image or background continuation; do not overlay tiny text across an over-busy crop.

## Buttons and interaction

- Primary CTA: cyan fill, ink text, squared corners, uppercase label, compact arrow icon.
- Secondary CTA: white/transparent fill with fine ink border; clear hover/focus treatment.
- Avoid pill buttons, large corner radii, animated gradients or excessive icon decoration.
- Keep motion short, quiet and purposeful. Prefer 150–220ms state transitions.
- Respect reduced-motion preferences.

## Photography and image treatment

- Documentary, credible, high-resolution industrial images.
- Prefer actual Enikkom HDD rigs, pipeline installation, river/swamp crossings, welding, site crews and equipment.
- Use daylight or neutral natural light for the hero.
- Keep colour realistic. Do not heavily desaturate the page or add horror-film grading.
- Avoid overlaid stock-photo captions and images with visible unrelated brand marks.

## Visual anti-patterns

No dark/haunting full-page aesthetic, no neon glows, no glassmorphism, no purple/blue gradients, no red CTA, no diagonal hero divider, no excessive icons, no generic cartoon construction symbols, no rounded SaaS cards, no decorative stats without evidence and no filler sections.
