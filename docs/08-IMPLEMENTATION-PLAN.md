# 08 — Implementation Plan and Agent Workflow

## Phase 0 — Load context

1. Read `AGENT.md` and all docs in this directory.
2. Inspect the repository and existing deployment stack.
3. Open `reference/approved-homepage-reference.png` at full size.
4. Create/verify `.agents/agents/enikkom-industrial-ux-ui/agent.md` and activate/delegate to it.

## Phase 1 — Design interpretation

The specialist agent should produce a concise design review covering:
- Visual hierarchy from header to footer.
- Hero balance, natural image blend and image focal point.
- Display/body/mono font pairing and responsive scale.
- Data emphasis and technical information density.
- Capability and dossier presentation.
- Mobile content order and responsive adaptation.
- Risks that might make the page too dark, noisy, generic or brochure-like.

The primary agent resolves the design and implementation decisions before coding.

## Phase 2 — Content/data model

Create a typed, central data model for:
- Header navigation.
- Proof metrics.
- Featured project.
- Capability taxonomy.
- Project dossiers.
- Partner/client names.
- Group entities.
- Footer locations and contact destinations.

Each metric/project entry should include internal verification metadata or an approval boolean. Do not show unapproved content publicly.

## Phase 3 — Build the homepage

Recommended component sequence:
1. Header and accessible mobile nav.
2. Hero with seamless image gradient.
3. Proof metric strip.
4. Featured project with technical panel.
5. Capability directory.
6. Three selected project dossiers.
7. Approved partner row.
8. Approved group entity strip.
9. Technical briefing CTA.
10. Footer.

Implement responsive rules as each component is built; do not leave mobile adaptation until the end.

## Phase 4 — Content and asset integration

Request the approved ENIKKOM logo, hero image, project images, project specifications and evidence for metrics. Temporary imagery can be used only during development and must be tracked in a replacement list. Keep the layout robust if an image is missing; do not render broken image icons.

## Phase 5 — Specialist design QA

Delegate a screenshot review to `enikkom-industrial-ux-ui` at minimum:
- 1440 × 1000 desktop.
- 1024 × 768 tablet/laptop.
- 390 × 844 mobile.

The specialist checks typography, spacing, line breaks, image blend, content density, project data legibility, colour balance and visual authority. Fix critical/high-priority issues.

## Phase 6 — Engineering QA

Run project-appropriate:
- Lint.
- Typecheck.
- Production build.
- Unit/component tests if present.
- Browser checks for mobile menu, anchor links, CTA behaviour and image loading.

Check keyboard accessibility, reduced motion, contrast and horizontal overflow.

## Phase 7 — Homepage approval gate

Present the completed homepage for user review. Do not proceed to additional pages until the user approves the homepage.

## Antigravity custom-agent references

Antigravity documentation currently describes workspace-scoped custom agents as Markdown definitions discoverable under `.agents/agents/` (including `<name>.md` or `<name>/agent.md` structures depending on the interface/version). The included agent is placed at `.agents/agents/enikkom-industrial-ux-ui/agent.md`.

- [Antigravity — Custom subagents](https://antigravity.google/docs/subagents)
- [Antigravity — Agents command](https://antigravity.google/docs/cli/commands/agents)
- [Antigravity — Custom agents announcement](https://antigravity.google/blog/introducing-custom-agents)

Before relying on frontmatter options or invocation syntax, confirm the schema supported by the user's installed Antigravity version. The content of the specialist agent remains the source of its design mandate even if metadata needs minor adjustment.
