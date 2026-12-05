# 05 — Assets and Photography Direction

## Supplied reference

`reference/approved-homepage-reference.png` is the selected visual reference. Use it to understand overall composition, order and density; do not use the screenshot itself as a page background or as a substitute for individual assets.

## Asset priority order

1. Approved original ENIKKOM photography/video.
2. Approved project documentation photographs supplied by the company or project owner.
3. Licensed industrial photography appropriate to the exact capability.
4. Temporary stock images only during development, clearly recorded for replacement.

Do not generate fake visual evidence of a named ENIKKOM project. Do not use an image of a different contractor's branded machinery as though it belongs to Enikkom.

## Required image set

| Placement | Preferred content | Composition guidance |
|---|---|---|
| Hero | HDD rig, installed pipeline, site engineer/crew, active workfront | Wide landscape; daytime; subject on right/centre-right; enough low-detail space on left for text |
| Featured project | River/swamp corridor, aerial pipeline route or pullback operation | Wide panoramic image; visibly communicates scale and terrain |
| Project dossier 1 | Arepo project image once confirmed | Horizontal crop; show pipe, route or workfront |
| Project dossier 2 | Escravos project image once confirmed | Horizontal crop; river and crossing context |
| Project dossier 3 | Agbor project image once confirmed | Horizontal crop; pipeline/road corridor context |
| Optional capability thumbnails | HDD, pipeline, geotechnical survey, dredging/piling, fabrication, fleet | Consistent photographic treatment and crop; avoid repetitive images |

## Hero image blend

The photo is placed on the right but must blend into the left copy region. No visible line or edge. Use a CSS overlay/mask with a sufficiently wide transition area; for example, a left-to-right white gradient fading gradually to transparent. Tune the gradient per crop and breakpoint so there is no pale band or hard seam.

Example concept (adapt to the framework):

```css
.hero-media::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    #fff 0%,
    rgba(255,255,255,.98) 24%,
    rgba(255,255,255,.82) 38%,
    rgba(255,255,255,.28) 54%,
    rgba(255,255,255,0) 70%
  );
}
```

The actual stops must be tuned to the chosen photograph, not copied mechanically. The final view should read as a seamless composition.

## Image engineering requirements

- Prefer WebP/AVIF with appropriate fallback if supported by the existing framework.
- Provide width/height or aspect-ratio to prevent layout shift.
- Use `fetchpriority="high"` / framework equivalent for the hero where appropriate.
- Lazy-load below-the-fold photography.
- Use descriptive alt text focused on the visible activity; do not keyword-stuff.
- Use object-position carefully to protect the rig, pipe, worker and site context at mobile widths.
- Optimise file sizes; do not ship original multi-megabyte camera images directly without processing.

## Logo assets

Use the official ENIKKOM logo file supplied by the company where possible (SVG preferred). Do not recreate the logo from text or redraw its icon. Keep clear space and correct proportions. If no official vector is supplied, use the available transparent raster asset temporarily and record it as an asset dependency.
