import { HOMEPAGE_ASSETS, type ImageAssetRecord } from './assets';
import type { ProofMetricRecord } from './metrics';

/**
 * ENIKKOM Services Directory (`/services`) Data & Verification Register
 *
 * Truthfulness rules (docs/04-CONTENT-AND-DATA.md & Services Mandate §9):
 * Provisional figures (25+ YEARS, 9 HDD RIGS, 6 MACHINES, 3.1 KM, and
 * Arepo 3,100 m / Escravos 2,780 m / Agbor 1,900 m) are gated behind
 * `approvedForPublication: false` until verified against company records.
 */

export const SERVICES_HERO_CONTENT = {
  eyebrow: 'SERVICES',
  headlineLines: ['ENGINEERING', 'SERVICES FOR'] as const,
  headlineAccent: 'COMPLEX TERRAIN.',
  supportingCopy:
    'Specialist EPCI, pipeline infrastructure and trenchless solutions for demanding onshore, swamp and offshore environments.',
  primaryCta: {
    label: 'EXPLORE CAPABILITIES',
    href: '#services-grid',
  },
  secondaryCta: {
    label: 'VIEW PROJECT RECORD',
    href: '#proven-execution',
  },
};

export const SERVICES_METRICS: ProofMetricRecord[] = [
  {
    id: 'svc-metric-experience',
    provisionalValue: '25+ YEARS',
    provisionalLabel: 'Operational Experience',
    verifiedScopeHeadline: 'EPCI DELIVERY',
    verifiedScopeLabel: 'Operational Experience',
    approvedForPublication: false,
    verification: {
      owner: 'Company management / Authorised director',
      evidenceRequired: 'Incorporation and operating history verification.',
      status: 'Pending confirmation',
    },
  },
  {
    id: 'svc-metric-rigs',
    provisionalValue: '9 HDD RIGS',
    provisionalLabel: 'Specialized Trenchless Fleet',
    verifiedScopeHeadline: 'MAXI-RIG HDD',
    verifiedScopeLabel: 'Specialized Trenchless Fleet',
    approvedForPublication: false,
    verification: {
      owner: 'Equipment manager / Operations director',
      evidenceRequired: 'Current fleet register confirming owned/operational HDD rig count.',
      status: 'Pending confirmation',
    },
  },
  {
    id: 'svc-metric-machines',
    provisionalValue: '6 MACHINES',
    provisionalLabel: 'Thrust-Boring Machines',
    verifiedScopeHeadline: 'THRUST BORING',
    verifiedScopeLabel: 'Road & Corridor Boring Spreads',
    approvedForPublication: false,
    verification: {
      owner: 'Equipment manager / Operations director',
      evidenceRequired: 'Current equipment register confirming thrust-boring machine count.',
      status: 'Pending confirmation',
    },
  },
  {
    id: 'svc-metric-crossing',
    provisionalValue: '3.1 KM',
    provisionalLabel: 'Longest Documented HDD Crossing',
    verifiedScopeHeadline: 'LONG-REACH HDD',
    verifiedScopeLabel: 'River & Swamp Crossings',
    approvedForPublication: false,
    verification: {
      owner: 'Technical director',
      evidenceRequired: 'As-built survey and project completion report confirmation.',
      status: 'Pending confirmation',
    },
  },
];

export interface ServiceDiscipline {
  id: string;
  plannedSlug: string;
  title: string;
  description: string;
  inquiryScope: string;
  image: ImageAssetRecord;
}

export const SERVICES_DIRECTORY_CONTENT = {
  eyebrow: 'OUR SERVICES',
  headline: 'SPECIALIST DISCIPLINES. INTEGRATED DELIVERY.',
  supportingCopy:
    'A complete suite of engineering services from trenchless installation to pipeline construction, fabrication and associated infrastructure.',
  ctaLabel: 'VIEW SERVICE',
  items: [
    {
      id: 'hdd-trenchless',
      plannedSlug: '/services/hdd-trenchless-crossings',
      title: 'HDD & TRENCHLESS CROSSINGS',
      description:
        'Horizontal Directional Drilling and trenchless installation for pipelines under rivers, roads, creeks and swamps.',
      inquiryScope: 'HDD & Trenchless Crossings',
      image: HOMEPAGE_ASSETS.serviceHdd,
    },
    {
      id: 'pipeline-construction',
      plannedSlug: '/services/pipeline-construction',
      title: 'PIPELINE CONSTRUCTION',
      description:
        'Onshore, swamp and offshore pipeline construction, installation, testing and commissioning.',
      inquiryScope: 'Pipeline Construction',
      image: HOMEPAGE_ASSETS.servicePipeline,
    },
    {
      id: 'steel-fabrication',
      plannedSlug: '/services/steel-metal-fabrication',
      title: 'STEEL & METAL FABRICATION',
      description:
        'Fabrication of storage tanks, process works, manifolds, skids and associated pipeline facilities.',
      inquiryScope: 'Steel & Metal Fabrication',
      image: HOMEPAGE_ASSETS.serviceFabrication,
    },
    {
      id: 'production-facilities',
      plannedSlug: '/services/production-facilities',
      title: 'PRODUCTION FACILITIES',
      description:
        'Construction and installation of production infrastructure, wellhead piping and related facility systems.',
      inquiryScope: 'Production Facilities',
      image: HOMEPAGE_ASSETS.serviceFacilities,
    },
    {
      id: 'dredging-marine',
      plannedSlug: '/services/dredging-marine-works',
      title: 'DREDGING & MARINE WORKS',
      description:
        'Dredging of creeks, canals and access channels to support marine access and field operations.',
      inquiryScope: 'Dredging & Marine Works',
      image: HOMEPAGE_ASSETS.serviceDredging,
    },
    {
      id: 'civil-construction',
      plannedSlug: '/services/civil-construction',
      title: 'CIVIL CONSTRUCTION: PILING, JETTIES & BRIDGES',
      description:
        'Civil and marine infrastructure works, including piling, jetty and bridge construction.',
      inquiryScope: 'Civil Construction: Piling, Jetties & Bridges',
      image: HOMEPAGE_ASSETS.serviceCivil,
    },
  ] satisfies ServiceDiscipline[],
};

export interface ProvenReferenceItem {
  id: string;
  provisionalTitle: string;
  provisionalLength: string;
  verifiedTitle: string;
  verifiedScope: string;
  approvedForPublication: boolean;
  sourceNote: string;
}

export const SERVICES_PROVEN_EXECUTION = {
  heading: 'PROVEN IN EXECUTION',
  approvedSublabel: 'SELECTED HDD PROJECT REFERENCES',
  fallbackSublabel: 'SELECTED HDD EXECUTION PROFILES',
  items: [
    {
      id: 'ref-arepo',
      provisionalTitle: 'AREPO SWAMP CROSSING',
      provisionalLength: '3,100 m',
      verifiedTitle: 'SWAMP CORRIDOR CROSSINGS',
      verifiedScope: 'EPCI HDD PULLBACK',
      approvedForPublication: false,
      sourceNote: 'Pending completion file and client disclosure confirmation.',
    },
    {
      id: 'ref-escravos',
      provisionalTitle: 'ESCRAVOS RIVER CROSSING',
      provisionalLength: '2,780 m',
      verifiedTitle: 'RIVER & MARINE CROSSINGS',
      verifiedScope: 'MAXI-RIG HDD',
      approvedForPublication: false,
      sourceNote: 'Resolve 2,780 m vs 2,700 m reference discrepancy and confirm disclosure.',
    },
    {
      id: 'ref-agbor',
      provisionalTitle: 'AGBOR ROAD CROSSING',
      provisionalLength: '1,900 m',
      verifiedTitle: 'ONSHORE & ROAD CORRIDORS',
      verifiedScope: 'TRENCHLESS BORING',
      approvedForPublication: false,
      sourceNote: 'Pending completion file and client disclosure confirmation.',
    },
  ] satisfies ProvenReferenceItem[],
};

export const SERVICES_ENQUIRY_CONTENT = {
  headline: 'HAVE A COMPLEX CROSSING OR PIPELINE SCOPE?',
  supportingCopy:
    'Engage HDDTEL to discuss project conditions, delivery requirements and technical scope.',
  ctaLabel: 'INITIATE A PROJECT DISCUSSION',
  inquiryScope: 'Tender & Bid Pre-Qualification',
};
