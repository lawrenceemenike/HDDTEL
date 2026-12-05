/**
 * ENIKKOM Asset Registry
 *
 * All photography entries below are temporary unbranded development placeholders
 * created strictly to match the approved layout and art direction.
 * Replace each file with approved original ENIKKOM photography prior to public release.
 */

export type AssetStatus = 'approved-brand-asset' | 'temporary-dev-placeholder';

export interface ImageAssetRecord {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  placement: string;
  status: AssetStatus;
  replacementNote: string;
}

export const HOMEPAGE_ASSETS = {
  hero: {
    id: 'asset-hero',
    src: '/images/hero-hdd-operation.jpg',
    width: 1600,
    height: 900,
    alt: 'Heavy-duty Horizontal Directional Drilling rig aligning a steel pipeline along an active earth workfront in daylight with site engineers on duty',
    placement: '01 — Hero right-hand seamless blend (Homepage & Services)',
    status: 'temporary-dev-placeholder',
    replacementNote:
      'Replace with approved high-resolution ENIKKOM daylight photograph showing branded HDD rig, pipeline pullback, and site crew with clear left-side negative space.',
  },
  featuredCorridor: {
    id: 'asset-featured-corridor',
    src: '/images/featured-river-corridor.jpg',
    width: 1600,
    height: 900,
    alt: 'Aerial view of a broad river and tropical forest corridor alongside a cleared pipeline right-of-way in Nigeria',
    placement: '03 — Featured project panoramic band',
    status: 'temporary-dev-placeholder',
    replacementNote:
      'Replace with approved aerial or river-crossing project documentation photograph once featured crossing is confirmed.',
  },
  dossierSwamp: {
    id: 'asset-dossier-swamp',
    src: '/images/dossier-swamp-corridor.jpg',
    width: 1280,
    height: 800,
    alt: 'Steel pipeline string staged along a cleared swamp corridor in daylight',
    placement: '05 — Project dossier 1 (Swamp corridor)',
    status: 'temporary-dev-placeholder',
    replacementNote:
      'Replace with approved project documentation photograph for P-001 once disclosure rights are confirmed.',
  },
  dossierRiver: {
    id: 'asset-dossier-river',
    src: '/images/dossier-river-crossing.jpg',
    width: 1280,
    height: 800,
    alt: 'Broad river channel with cleared shoreline staging area for trenchless pipeline crossing',
    placement: '05 — Project dossier 2 (River crossing)',
    status: 'temporary-dev-placeholder',
    replacementNote:
      'Replace with approved project documentation photograph for P-002 once disclosure rights are confirmed.',
  },
  dossierRoad: {
    id: 'asset-dossier-road',
    src: '/images/dossier-road-corridor.jpg',
    width: 1280,
    height: 800,
    alt: 'Large-diameter coated steel pipeline aligned along a compacted onshore corridor',
    placement: '05 — Project dossier 3 (Onshore / road corridor)',
    status: 'temporary-dev-placeholder',
    replacementNote:
      'Replace with approved project documentation photograph for P-003 once disclosure rights are confirmed.',
  },
  serviceHdd: {
    id: 'asset-service-hdd',
    src: '/images/service-hdd-crossings.jpg',
    width: 1280,
    height: 800,
    alt: 'Horizontal Directional Drilling maxi-rig pulling a steel pipeline section into an underground crossing bore',
    placement: 'Services — 01 HDD & Trenchless Crossings',
    status: 'temporary-dev-placeholder',
    replacementNote:
      'Replace with approved original ENIKKOM HDD rig crossing photograph.',
  },
  servicePipeline: {
    id: 'asset-service-pipeline',
    src: '/images/service-pipeline-construction.jpg',
    width: 1280,
    height: 800,
    alt: 'Pipeline welder executing a mainline weld along a cleared tropical construction corridor',
    placement: 'Services — 02 Pipeline Construction',
    status: 'temporary-dev-placeholder',
    replacementNote:
      'Replace with approved original ENIKKOM pipeline welding and installation photograph.',
  },
  serviceFabrication: {
    id: 'asset-service-fabrication',
    src: '/images/service-steel-fabrication.jpg',
    width: 1280,
    height: 800,
    alt: 'Industrial welder fabricating heavy steel pipe spools and tank structural assemblies',
    placement: 'Services — 03 Steel & Metal Fabrication',
    status: 'temporary-dev-placeholder',
    replacementNote:
      'Replace with approved original ENIKKOM fabrication yard photograph.',
  },
  serviceFacilities: {
    id: 'asset-service-facilities',
    src: '/images/service-production-facilities.jpg',
    width: 1280,
    height: 800,
    alt: 'Process vessels, pipe manifolds, and elevated access platforms at an oil and gas production facility',
    placement: 'Services — 04 Production Facilities',
    status: 'temporary-dev-placeholder',
    replacementNote:
      'Replace with approved original ENIKKOM production facility construction photograph.',
  },
  serviceDredging: {
    id: 'asset-service-dredging',
    src: '/images/service-dredging-marine.jpg',
    width: 1280,
    height: 800,
    alt: 'Barge-mounted marine excavator dredging a river access channel bordered by tropical vegetation',
    placement: 'Services — 05 Dredging & Marine Works',
    status: 'temporary-dev-placeholder',
    replacementNote:
      'Replace with approved original ENIKKOM marine dredging photograph.',
  },
  serviceCivil: {
    id: 'asset-service-civil',
    src: '/images/service-civil-construction.jpg',
    width: 1280,
    height: 800,
    alt: 'Marine piling rig and field crew constructing a concrete and steel jetty over river water',
    placement: 'Services — 06 Civil Construction: Piling, Jetties & Bridges',
    status: 'temporary-dev-placeholder',
    replacementNote:
      'Replace with approved original ENIKKOM piling, jetty, or bridge construction photograph.',
  },
} as const satisfies Record<string, ImageAssetRecord>;
