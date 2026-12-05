# 06 — Technical Implementation Guidance

## Repository-first rule

Before selecting tools, inspect the current repository. Reuse the existing framework, package manager, routing system, styling conventions, component library, image pipeline and deployment configuration. Do not scaffold a second app inside an existing app.

If the repository is empty, a reasonable default is a current stable Next.js App Router project with TypeScript and the smallest useful styling/dependency set. Do not add a UI kit simply to avoid writing a handful of components.

## Suggested component boundaries

Use reusable components with clear responsibilities. Names may follow the project's conventions:

- `SiteHeader`
- `HeroSection`
- `ProofMetrics`
- `FeaturedProject`
- `CapabilitiesIndex`
- `ProjectDossiers`
- `IndustryPartners`
- `GroupEntities`
- `TechnicalBriefingCTA`
- `SiteFooter`

Keep copy/data outside large JSX blocks where practical, for example:
- `src/content/homepage.ts`
- `src/content/projects.ts`
- `src/content/metrics.ts`

Use strongly typed data structures and make publication approval explicit for metrics and projects. Do not encode unapproved claims as ordinary strings scattered through components.

## Responsive behaviour

### Desktop (wide)
- Full header with horizontal nav.
- Hero as a two-zone composition with text left and photograph right; transition must be seamless.
- Four proof metrics in one band.
- Featured project as one panoramic horizontal module with a concise spec panel.
- Capabilities in a structured multi-column directory.
- Three project dossiers in a compact row.
- Partner and group rows.
- Final CTA and footer.

### Tablet
- Reduce header spacing and type scale.
- Allow metrics and capability directory to wrap without cramped columns.
- Keep project specifications readable; move them below image if needed.

### Mobile
- Compact header with accessible menu.
- Hero copy precedes the image in reading order; ensure image remains visually prominent.
- Metrics become a 2×2 grid or compact stacked rows.
- Featured project stacks image and specifications cleanly.
- Capabilities become a single-column list or 2-column compact list only where labels fit.
- Dossiers stack vertically; don't shrink desktop cards into unreadable miniatures.
- Partner/group names wrap or horizontally scroll accessibly; avoid clipping.
- CTA stacks headline and button.

Test widths around 360, 390, 430, 768, 1024, 1280 and 1440+ CSS pixels.

## Interaction

- Header links scroll to real section IDs.
- Primary and secondary hero CTAs resolve to real anchors or approved contact destinations.
- Capability items must have real target behaviour; do not use empty `href="#"`.
- Project dossier interactions should be minimal. A route to future detail pages can be represented by a stable, documented route only when it actually exists; until then use a safe anchor or disabled/omitted detail affordance.
- Mobile navigation must support keyboard, focus return, Escape and accessible expanded state.
- Provide visible focus rings.
- No auto-playing audio or background video.
- Use subtle hover/focus interactions; no animation required for core comprehension.

## Accessibility

- Semantic landmarks: header, nav, main, sections, footer.
- One clear H1; ordered H2/H3 hierarchy.
- Descriptive links/buttons; no icon-only controls without accessible labels.
- All interactive controls keyboard reachable.
- Meaningful alt text; decorative images have empty alt.
- Maintain WCAG AA contrast for body text and controls.
- Respect `prefers-reduced-motion`.
- Do not encode information using colour alone.

## SEO and metadata

Implement:
- Page title focused on ENIKKOM and specialist pipeline/HDD infrastructure.
- Clear meta description, concise and evidence-led.
- Open Graph/Twitter metadata with an approved hero image.
- Canonical URL only when the production domain is confirmed.
- Favicon from approved logo assets.
- Organization/LocalBusiness structured data only for verified legal name, URL, locations and contact data. Do not invent phone/address details.
- Correct robots and sitemap configuration according to the current deployment.

## Performance

- Optimise hero image and load it eagerly with appropriate priority.
- Lazy-load below-the-fold imagery.
- Avoid large animation libraries and heavy carousel packages.
- Avoid unnecessary client-side rendering; keep static content server-rendered where framework supports it.
- Use CSS for simple transitions.
- Prevent cumulative layout shift with aspect-ratio/dimensions.
- Test page weight and mobile network behaviour.

## Security and privacy

- Do not embed secrets or API keys in client code.
- Do not add tracking pixels/analytics until approved.
- Do not collect personal information in an unconnected fake form. If an enquiry form is implemented, validate inputs, provide a privacy notice and connect only to an approved backend/service.
- Use secure external link attributes where required.
