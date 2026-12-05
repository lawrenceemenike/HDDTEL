# 07 — Acceptance Tests and Definition of Done

## Visual acceptance

- [ ] The page reads as a premium industrial engineering brand, not a generic construction template.
- [ ] White-led, bright visual tone dominates; dark surfaces are limited and purposeful.
- [ ] The ENIKKOM cyan is used consistently and sparingly.
- [ ] Typography has a distinctive display/body/technical hierarchy.
- [ ] Major headings, metric numerals and dossier labels align to a consistent grid.
- [ ] There is no purple/blue gradient, red CTA, pill-heavy UI or unnecessary decorative effects.
- [ ] Hero image and copy form one continuous composition.
- [ ] No visible line, diagonal edge, border or abrupt split appears between hero image and text.
- [ ] Hero photography looks natural, confident and technically relevant, not haunting or over-graded.
- [ ] Page content is concise; no large brochure-style narrative or redundant sections have crept back in.

## Content/data acceptance

- [ ] Every displayed metric is backed by a named, approved source.
- [ ] Every project title, length, diameter, environment, scope and status is verified.
- [ ] No invented LTI, HSEQ, project count, delivery percentage, fleet specification or geographic coverage metric is published.
- [ ] Partner/client names and logos have approved relationship statements and permission.
- [ ] Group entity names and relationships are confirmed.
- [ ] No false market-leading or record claim is published.
- [ ] No sample copy, lorem ipsum, fake links or internal editorial notes are visible.

## Functional acceptance

- [ ] Desktop navigation points to the correct section anchors.
- [ ] Mobile navigation opens, closes, supports keyboard and exposes correct ARIA state.
- [ ] Hero CTAs work.
- [ ] Capability items have meaningful interaction or a real destination.
- [ ] Project section links/controls work without leading to dead routes.
- [ ] Technical briefing CTA opens the approved enquiry path.
- [ ] Footer links are valid and do not point to missing policy pages.

## Responsive acceptance

- [ ] No horizontal overflow at 360px, 390px, 430px, 768px, 1024px, 1280px and 1440px+.
- [ ] Hero headline wraps naturally and does not collide with its image.
- [ ] Image subject remains visible at mobile breakpoints.
- [ ] Metrics remain readable and aligned.
- [ ] Project specs remain readable without tiny text.
- [ ] Capability titles fit and remain scannable.
- [ ] Dossier content stacks cleanly.
- [ ] Footer remains usable on small screens.

## Accessibility/performance acceptance

- [ ] One H1 and logical heading hierarchy.
- [ ] Keyboard focus is visible and logical.
- [ ] Interactive elements have accessible names.
- [ ] Image alt text is meaningful.
- [ ] Contrast meets WCAG AA for normal text and controls.
- [ ] Reduced-motion preference is honoured.
- [ ] Hero image is optimised and prioritised; below-fold imagery is lazy-loaded.
- [ ] Images reserve layout space to prevent CLS.
- [ ] No browser console errors or failed local assets.
- [ ] Project build, lint and typecheck commands pass (where configured).

## Specialist sign-off

The `enikkom-industrial-ux-ui` agent must perform a screenshot review on desktop and mobile and return a prioritised list of findings. Critical and high-priority findings must be resolved before the primary agent reports completion.

## Final delivery report

The primary agent must provide:
- Summary of delivered homepage components.
- Files changed/created.
- Desktop and mobile viewport sizes reviewed.
- Build/lint/typecheck/test results.
- Data/claims that still need management approval.
- Assets still required from Enikkom.
- Local preview and run commands.
- Explicit confirmation that other pages were not built.
