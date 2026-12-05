# ENIKKOM — Antigravity Build Handover

This pack is the implementation brief for the **ENIKKOM / HDD Thailand–Enikkom homepage only**. The immediate objective is to reproduce the approved visual direction as a responsive, production-quality landing page. Do not begin the remaining website pages until the homepage has been implemented, reviewed and explicitly approved.

## Start here

1. Open the project repository in Antigravity.
2. Read `AGENT.md` in full.
3. Inspect the existing repository and identify its framework, package manager, conventions and deployment setup before changing anything.
4. Create or verify the dedicated specialist agent at `.agents/agents/enikkom-industrial-ux-ui/agent.md`. A ready-to-use definition is included in this pack.
5. Have that specialist review the reference and design-system brief before implementation.
6. Follow `docs/03-HOMEPAGE-SPEC.md`, then validate against `docs/07-ACCEPTANCE-TESTS.md`.

## Pack contents

| File | Purpose |
|---|---|
| `AGENT.md` | Main project mandate and multi-agent orchestration rules |
| `.agents/agents/enikkom-industrial-ux-ui/agent.md` | Specialist UX/UI agent definition for Antigravity |
| `docs/01-PRODUCT-BRIEF.md` | Positioning, audience, goals and scope boundaries |
| `docs/02-DESIGN-SYSTEM.md` | Visual principles, colours, typography, spacing and components |
| `docs/03-HOMEPAGE-SPEC.md` | Section-by-section homepage requirements and copy direction |
| `docs/04-CONTENT-AND-DATA.md` | Data fields, source status and proof/claim verification rules |
| `docs/05-ASSETS-AND-PHOTOGRAPHY.md` | Photography, logo and image treatment guidance |
| `docs/06-TECHNICAL-IMPLEMENTATION.md` | Responsive, accessibility, SEO, performance and implementation guidance |
| `docs/07-ACCEPTANCE-TESTS.md` | Definition of done and review checklist |
| `docs/08-IMPLEMENTATION-PLAN.md` | Recommended build sequence and handoff gates |
| `reference/approved-homepage-reference.png` | User-supplied homepage reference (1024 × 1536) |

## Design reference and final decisions

The supplied screenshot is the approved source for overall layout, content hierarchy and visual direction. One later refinement overrides the screenshot: **the hero photograph must blend into the text side with a soft, natural gradient; do not retain a visible diagonal divider, hard mask edge or vertical line.**

The site should feel like a confident international engineering contractor: bright, precise, disciplined, editorial and technically credible. It should not look dark, haunting, militaristic, cyberpunk, generic SaaS or like a template construction theme.

## Antigravity custom-agent support

Current Antigravity documentation describes workspace custom agents as Markdown files with YAML frontmatter, discoverable under `.agents/agents/`. This pack includes a workspace-scoped agent definition. The primary agent must confirm the active Antigravity surface/version and adjust only the metadata fields if its supported schema differs. See the official Antigravity documentation linked in `docs/08-IMPLEMENTATION-PLAN.md`.
