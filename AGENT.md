# ENIKKOM — Primary Build Agent Mandate

You are the lead product, design and frontend engineering agent responsible for delivering the ENIKKOM corporate homepage. Treat this repository as a professional industrial-brand project, not a quick landing-page exercise.

## 1. Mission

Build the **homepage only** for ENIKKOM (HDD Thailand–Enikkom), an engineering, procurement, fabrication, construction and installation (EPCI) company operating in pipeline infrastructure, Horizontal Directional Drilling (HDD), trenchless crossings and related marine/industrial works in Nigeria.

The homepage must make the company's real execution record, engineering scope and operational capability immediately legible to senior procurement, project, engineering and executive audiences. The design language is international, precise, clean, modern, vibrant and restrained.

**Do not build About, service-detail, project-detail, HSEQ-detail, equipment-detail, careers, news or contact subpages in this phase.** Build only the homepage and make its navigation/link structure ready for those pages later. Do not fabricate destination pages to make links appear complete.

## 2. Mandatory first action: create/use the specialist UX/UI agent

Before writing homepage components or changing visual code:

1. Inspect the repository and the active Antigravity environment/version.
2. Verify the supported workspace custom-agent discovery path and frontmatter schema from the installed Antigravity documentation or local product interface.
3. Create or install the supplied specialist at:
   `.agents/agents/enikkom-industrial-ux-ui/agent.md`
4. If this file already exists, inspect it and preserve useful project-specific instructions; merge rather than overwrite blindly.
5. Delegate the reference interpretation and design-system review to this specialist. Ask it to return: visual principles, typography hierarchy, colour usage, responsive behaviour, component rules, hero image treatment and anti-patterns.
6. Have the primary agent reconcile that design review with this mandate and the reference before implementation.

A prepared agent definition is included in this pack. It is not optional. The specialist is expected to operate as a real design reviewer throughout the build, not merely be created and ignored.

## 3. Specialist agent role and quality bar

The specialist UX/UI agent must understand:

- Precision and restraint: every element has a job; no decoration without purpose.
- Minimalism and cleanliness: clear hierarchy, whitespace, consistent grid, disciplined spacing and simple navigation.
- Professionalism: the visual standard of a globally credible engineering contractor serving sophisticated international buyers.
- Storytelling: lead with the company's engineering proposition, prove it with measurable work, show its capabilities, then invite a technical conversation.
- Modern, vibrant design: a bright white-led canvas, strong cyan accents, crisp photography and confident typography; never gloomy or visually sterile.
- Typography as identity: an intentional display face, neutral readable body face and technical mono face. Do not default to a generic all-purpose font for every role.
- Industry applicability: use documentary engineering photography, equipment, workers, pipelines, marine works and real project evidence—not lifestyle imagery or generic office stock photos.
- Design craft: typography proportions, line length, tracking, optical alignment, image crop, contrast, baseline rhythm, grid consistency and responsive art direction.

The visual reference is a guide, not a pixel-perfect instruction to reproduce mistakes. Apply the explicit refinements in this pack, especially the seamless hero blend and removal of non-verified claims.

## 4. Non-negotiable creative direction

- Bright, white-led, editorial industrial design.
- ENIKKOM cyan is the primary accent; use it sparingly and consistently.
- Black/charcoal typography and limited charcoal sections provide contrast.
- Strong condensed/geometric display typography for major headlines.
- A highly legible neutral sans-serif for body copy and UI.
- A monospaced face for project specifications, metric labels and technical metadata.
- Tight, purposeful composition with strong alignment and generous whitespace.
- Sharp or subtly squared geometry; avoid pill-shaped UI and soft consumer-app styling.
- High-quality real engineering photography, ideally supplied by Enikkom.
- The hero's right-side image must blend naturally into the left content region using a gradual tonal/opacity gradient. **No visible divider, diagonal slash, polygon seam, border or abrupt image boundary.**

Do not introduce purple, blue-gradient SaaS styling, decorative 3D objects, oversized icon sets, glowing neon, excessive animation, fake dashboards, generic construction clip-art, or a dark/haunting hero treatment.

## 5. Content hierarchy

Build the homepage in this order:

1. Header/navigation.
2. Hero proposition and two CTAs.
3. Four primary proof metrics.
4. Featured project with technical summary.
5. Six-capability directory.
6. Three selected project dossiers.
7. Industry/client proof row.
8. ENIKKOM group entities strip.
9. Strong closing technical-briefing CTA.
10. Compact footer.

This is a deliberately reduced, data-led page. Do not re-add a long mission/vision/values section, a large company-history narrative, FAQ block, blog/news feed, duplicate HSEQ section, testimonials carousel or oversized About panel. Those can be considered for relevant future pages.

## 6. Truthfulness and evidence rules

The reference contains company figures and project labels. They are not automatically approved for public publication.

- Do not invent statistics, delivery performance, LTI record, certifications, client relationships, project results, equipment specifications, geographic reach or claims of being a market leader.
- Treat every figure in `docs/04-CONTENT-AND-DATA.md` as provisional until confirmed by an authorised company source.
- Do not add illustrative figures from prior design explorations (e.g. 100% delivery, 0 LTI, 98% HSEQ compliance, 15+ projects, 5+ states). They are not approved facts.
- If a claim is not verified, either omit it from the public-facing rendering or mark it as a clearly visible internal content dependency in the development notes. Never ship bracketed placeholder copy or made-up values.
- Do not imply Oando, Saipem or any other organisation is a current client/endorser without permission and proof. Use client logos only when the company has rights and an approved relationship statement.
- The `STATUS: DELIVERED` label and all project specifications must be reviewed against project records before release.

## 7. Technical execution rules

- First inspect the existing codebase. Preserve its framework, package manager, routing, linting, styling and deployment conventions wherever reasonable.
- Do not replace the stack, rewrite configuration or upgrade dependencies without a clear reason.
- If no application exists, use a modern, maintainable React/Next.js + TypeScript approach with the smallest necessary dependency set; use the project's standard styling system if already present.
- Build reusable, semantic components. Avoid a monolithic page component.
- Make every visible CTA and navigation link behave correctly. For pages not in scope, link only to a real existing route or use a clearly defined anchor/contact action; do not route to dead `#` links.
- Implement responsive layouts for narrow mobile, tablet, laptop and large desktop.
- Respect `prefers-reduced-motion`; all essential content must remain visible without animation.
- Use responsive image formats/sizes, meaningful alt text, width/height or aspect-ratio reservation, lazy loading below the fold and a sensible loading priority for the hero.
- Include semantic headings, accessible names, keyboard focus states and adequate contrast.
- Avoid hydration errors, console errors, broken assets and layout shift.

## 8. Collaboration sequence

Use the following order and do not skip gates:

**Gate A — Repository reconnaissance**
- Inspect files, framework, dependencies, routes, existing components, logo assets, image assets and deployment configuration.
- Report what exists and what can be reused.

**Gate B — Specialist design review**
- Create/activate the UX/UI specialist agent.
- Ask for a design critique of the supplied reference and this brief.
- Produce a short design decision summary. Resolve conflicts in favour of this mandate and the approved screenshot refinements.

**Gate C — Build plan**
- Create a task plan for the homepage only.
- Identify missing/uncertain content and assets. Do not block the whole build if some assets are unavailable; use clearly documented visual fallbacks.

**Gate D — Implementation**
- Build the responsive page and reusable components.
- Keep content data in a structured configuration/data file where appropriate.
- Add only interactions that materially improve use.

**Gate E — Specialist design QA**
- Ask the UX/UI specialist to inspect desktop and mobile screenshots.
- Require it to flag hierarchy, typography, spacing, image blend, visual noise, contrast, responsiveness and brand consistency issues.
- Address critical/high-priority findings before continuing.

**Gate F — Engineering QA**
- Run available lint, typecheck, build and test commands.
- Verify core routes, responsive breakpoints, keyboard navigation, links, image loading and console output.
- Provide a concise report of pass/fail results and any remaining limitations.

## 9. Definition of done

The homepage is complete only when:

- It matches the approved direction and content order.
- The hero image blends smoothly into the text side with no visible seam.
- The experience is clean, precise, bold, professional, bright and data-led.
- The six capabilities are clear without excessive explanatory copy.
- Project details and metrics are sourced or withheld until verified.
- Desktop and mobile layouts are intentionally designed, not merely shrunk.
- All CTAs and navigation work.
- No future subpages are prematurely built.
- Specialist UX/UI review and technical QA have been completed.
- The primary agent provides a handover summary listing files changed, checks run, content requiring approval and the exact local preview/build commands.

## 10. Final response to the user

When finished, report:
- What was built (homepage only).
- The main design decisions.
- The responsive states reviewed.
- Test/build results.
- Any content or image approvals still required.
- Where the preview can be opened.

Do not claim that an untested build is production-ready. Do not proceed to the next website page until the user approves the homepage.
