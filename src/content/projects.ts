import { HOMEPAGE_ASSETS } from './assets';

/**
 * ENIKKOM Featured Project & Selected Project Dossiers
 *
 * Truthfulness rule (docs/04-CONTENT-AND-DATA.md):
 * Candidate project names, measurements, diameters, and `DELIVERED` status tags
 * are gated by `approvedForPublication: false` until verified against official
 * completion documents and client disclosure permissions.
 *
 * Discrepancy logged from Gate B design review:
 * - P-002 (Escravos River Crossing) appears as `2,700 m` in reference/approved-homepage-reference.png
 *   and `2,780 m` in docs/03-HOMEPAGE-SPEC.md & docs/04-CONTENT-AND-DATA.md.
 *   Both figures remain withheld pending source completion file verification.
 */

export interface TechnicalSpecItem {
  key: string;
  value: string;
}

export interface FeaturedProjectConfig {
  eyebrow: string;
  approvedForPublication: boolean;
  /** Rendered ONLY when approvedForPublication === true */
  provisional: {
    titlePrefix: string;
    titleHighlight: string;
    summary: string;
    specs: TechnicalSpecItem[];
    sourceDocument: string;
  };
  /** Factual verified fallback rendered while project records await sign-off */
  verifiedFallback: {
    titlePrefix: string;
    titleHighlight: string;
    summary: string;
    specs: TechnicalSpecItem[];
  };
  ctaLabel: string;
  image: typeof HOMEPAGE_ASSETS.featuredCorridor;
}

export const FEATURED_PROJECT: FeaturedProjectConfig = {
  eyebrow: 'FEATURED EXECUTION',
  approvedForPublication: false,
  provisional: {
    titlePrefix: '3.1 KM ',
    titleHighlight: 'RIVER CROSSING',
    summary:
      'A trenchless Horizontal Directional Drilling pipeline installation delivered in Nigeria.',
    specs: [
      { key: 'LENGTH', value: '3,100 m' },
      { key: 'DIAMETER', value: '16 inch' },
      { key: 'METHOD', value: 'HDD (Trenchless)' },
      { key: 'ENVIRONMENT', value: 'River / Swamp' },
      { key: 'STATUS', value: 'DELIVERED' },
    ],
    sourceDocument:
      'Pending project completion file, as-built survey verification, and client disclosure approval.',
  },
  verifiedFallback: {
    titlePrefix: 'RIVER & SWAMP ',
    titleHighlight: 'HDD CROSSINGS',
    summary:
      'Trenchless Horizontal Directional Drilling engineered for complex river and swamp corridors in Nigeria.',
    specs: [
      { key: 'CORRIDOR', value: 'River / Swamp' },
      { key: 'METHOD', value: 'HDD (Trenchless)' },
      { key: 'DELIVERY', value: 'EPCI Execution' },
      { key: 'REGION', value: 'Nigeria' },
      { key: 'DOSSIER', value: 'Available on Request' },
    ],
  },
  ctaLabel: 'VIEW EXECUTION PROFILES',
  image: HOMEPAGE_ASSETS.featuredCorridor,
};

export interface ProjectDossier {
  id: string;
  title: string;
  lengthMetres?: number;
  diameter?: string;
  environment: string;
  methodOrScope: string;
  status: 'Delivered' | 'In progress' | 'Pending verification';
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  sourceDocument?: string;
  approvedForPublication: boolean;
}

export interface VerifiedExecutionProfile {
  id: string;
  title: string;
  specs: TechnicalSpecItem[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  inquiryTopic: string;
}

/**
 * Provisional candidate dossiers from docs/04-CONTENT-AND-DATA.md.
 * Set `approvedForPublication: true` individually once confirmed against project records.
 */
export const PROVISIONAL_PROJECT_DOSSIERS: ProjectDossier[] = [
  {
    id: 'P-001',
    title: 'AREPO SWAMP CROSSING',
    lengthMetres: 3100,
    diameter: '16 inch',
    environment: 'Swamp',
    methodOrScope: 'HDD Crossing (EPCI)',
    status: 'Pending verification',
    image: HOMEPAGE_ASSETS.dossierSwamp.src,
    imageWidth: HOMEPAGE_ASSETS.dossierSwamp.width,
    imageHeight: HOMEPAGE_ASSETS.dossierSwamp.height,
    imageAlt: HOMEPAGE_ASSETS.dossierSwamp.alt,
    sourceDocument:
      'Requires final project label, length (3,100 m), diameter (16 in), completion status, and disclosure sign-off.',
    approvedForPublication: false,
  },
  {
    id: 'P-002',
    title: 'ESCRAVOS RIVER CROSSING',
    lengthMetres: 2780,
    diameter: '12 inch + 2 inch bundle',
    environment: 'River',
    methodOrScope: 'HDD Crossing (EPCI)',
    status: 'Pending verification',
    image: HOMEPAGE_ASSETS.dossierRiver.src,
    imageWidth: HOMEPAGE_ASSETS.dossierRiver.width,
    imageHeight: HOMEPAGE_ASSETS.dossierRiver.height,
    imageAlt: HOMEPAGE_ASSETS.dossierRiver.alt,
    sourceDocument:
      'Resolve 2,780 m (docs/03 & 04) vs 2,700 m (visual reference) discrepancy against completion file before publishing.',
    approvedForPublication: false,
  },
  {
    id: 'P-003',
    title: 'AGBOR ROAD CROSSING',
    lengthMetres: 1900,
    diameter: '36 inch',
    environment: 'Road Corridor',
    methodOrScope: 'HDD Crossing',
    status: 'Pending verification',
    image: HOMEPAGE_ASSETS.dossierRoad.src,
    imageWidth: HOMEPAGE_ASSETS.dossierRoad.width,
    imageHeight: HOMEPAGE_ASSETS.dossierRoad.height,
    imageAlt: HOMEPAGE_ASSETS.dossierRoad.alt,
    sourceDocument:
      'Requires final project label, length (1,900 m), diameter (36 in), completion status, and disclosure sign-off.',
    approvedForPublication: false,
  },
];

/**
 * Verified terrain & execution profiles displayed while candidate dossiers
 * remain gated pending project-record and client disclosure approval.
 */
export const VERIFIED_EXECUTION_PROFILES: VerifiedExecutionProfile[] = [
  {
    id: 'EP-01',
    title: 'SWAMP CORRIDOR CROSSINGS',
    specs: [
      { key: 'ENVIRONMENT', value: 'Swamp & Wetland Terrain' },
      { key: 'METHOD', value: 'Horizontal Directional Drilling' },
      { key: 'SCOPE', value: 'EPCI & Trenchless Pullback' },
      { key: 'REGION', value: 'Nigeria' },
      { key: 'RECORD', value: 'Dossier on Request' },
    ],
    image: HOMEPAGE_ASSETS.dossierSwamp.src,
    imageWidth: HOMEPAGE_ASSETS.dossierSwamp.width,
    imageHeight: HOMEPAGE_ASSETS.dossierSwamp.height,
    imageAlt: HOMEPAGE_ASSETS.dossierSwamp.alt,
    inquiryTopic: 'Swamp Corridor HDD Execution Dossier',
  },
  {
    id: 'EP-02',
    title: 'RIVER & MARINE CROSSINGS',
    specs: [
      { key: 'ENVIRONMENT', value: 'River & Coastal Waterways' },
      { key: 'METHOD', value: 'Maxi-Rig HDD & Marine Spread' },
      { key: 'SCOPE', value: 'Subsurface Crossing (EPCI)' },
      { key: 'REGION', value: 'Nigeria' },
      { key: 'RECORD', value: 'Dossier on Request' },
    ],
    image: HOMEPAGE_ASSETS.dossierRiver.src,
    imageWidth: HOMEPAGE_ASSETS.dossierRiver.width,
    imageHeight: HOMEPAGE_ASSETS.dossierRiver.height,
    imageAlt: HOMEPAGE_ASSETS.dossierRiver.alt,
    inquiryTopic: 'River & Marine Crossing Dossier',
  },
  {
    id: 'EP-03',
    title: 'ONSHORE & ROAD CORRIDORS',
    specs: [
      { key: 'ENVIRONMENT', value: 'Highways & Congested Corridors' },
      { key: 'METHOD', value: 'Trenchless Crossing & Boring' },
      { key: 'SCOPE', value: 'Pipeline Construction & Installation' },
      { key: 'REGION', value: 'Nigeria' },
      { key: 'RECORD', value: 'Dossier on Request' },
    ],
    image: HOMEPAGE_ASSETS.dossierRoad.src,
    imageWidth: HOMEPAGE_ASSETS.dossierRoad.width,
    imageHeight: HOMEPAGE_ASSETS.dossierRoad.height,
    imageAlt: HOMEPAGE_ASSETS.dossierRoad.alt,
    inquiryTopic: 'Onshore & Road Corridor Crossing Dossier',
  },
];
