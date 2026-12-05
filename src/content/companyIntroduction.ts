import { HOMEPAGE_ASSETS } from './assets';
import type { ProofMetricRecord } from './metrics';

/**
 * ENIKKOM / HDDTEL Company Introduction (`/company-introduction`) Data Register
 *
 * All corporate history, Mission, Vision, Core Values, Businesses, Capabilities,
 * Track Record, Office & Facilities, and Why ENIKKOM/HDDTEL statements match the
 * exact supplied corporate profile.
 *
 * Data validation discrepancy flagged per Section 5 of the build brief:
 * - Company Metrics & Overview refer to "10 HDD Rigs — Fleet (7 Maxi, 3 Mini)"
 * - Detailed Maxi HDD equipment schedules list 10 Maxi HDD rigs, and Track Record
 *   states "10 HDD rigs and counting"
 * All figures are retained verbatim pending management verification.
 */

export const COMPANY_HERO_CONTENT = {
  breadcrumbParent: 'ABOUT US',
  breadcrumbCurrent: 'COMPANY INTRODUCTION',
  headlineTop: 'ABOUT',
  headlineAccent: 'OUR COMPANY',
  supportingCopy:
    'A leading engineering, procurement, fabrication, construction and installation (EPCI) company for pipeline and infrastructure projects in Nigeria.',
};

export const COMPANY_METRICS: ProofMetricRecord[] = [
  {
    id: 'co-metric-experience',
    provisionalValue: '25+ YEARS',
    provisionalLabel: 'Industry Experience',
    verifiedScopeHeadline: '25+ YEARS',
    verifiedScopeLabel: 'Industry Experience',
    approvedForPublication: true,
    verification: {
      owner: 'Company management',
      evidenceRequired: 'Supplied in Company Introduction corporate profile.',
      status: 'Approved',
    },
  },
  {
    id: 'co-metric-crossing',
    provisionalValue: '3.1 KM',
    provisionalLabel: 'Longest Single HDD Crossing',
    verifiedScopeHeadline: '3.1 KM',
    verifiedScopeLabel: 'Longest Single HDD Crossing',
    approvedForPublication: true,
    verification: {
      owner: 'Technical director',
      evidenceRequired: 'Arepo/Imagbon line on Atlas Cove–Mosimi Pipeline (April 2016).',
      status: 'Approved',
    },
  },
  {
    id: 'co-metric-rigs',
    provisionalValue: '10 HDD RIGS',
    provisionalLabel: 'Fleet (7 Maxi, 3 Mini)',
    verifiedScopeHeadline: '10 HDD RIGS',
    verifiedScopeLabel: 'Fleet (7 Maxi, 3 Mini)',
    approvedForPublication: true,
    verification: {
      owner: 'Equipment manager',
      evidenceRequired:
        'DISCREPANCY FLAGGED: Summary states 7 Maxi / 3 Mini, whereas detailed equipment schedule & track record refer to 10 Maxi HDD rigs and counting. Confirm operational fleet count.',
      status: 'Pending confirmation',
    },
  },
  {
    id: 'co-metric-thrust',
    provisionalValue: '6',
    provisionalLabel: 'Thrust Boring Machines',
    verifiedScopeHeadline: '6',
    verifiedScopeLabel: 'Thrust Boring Machines',
    approvedForPublication: true,
    verification: {
      owner: 'Equipment manager',
      evidenceRequired: 'Verify current operational count against fleet register.',
      status: 'Pending confirmation',
    },
  },
];

export const COMPANY_OVERVIEW_CONTENT = {
  eyebrow: 'INTRODUCTION',
  heading: 'COMPANY OVERVIEW',
  paragraphs: [
    'HDD Thailand–Enikkom is a leading engineering, procurement, fabrication, construction, and installation (EPCI) company, providing end-to-end project management and support services for onshore and offshore flowlines, pipelines, and facilities. Leveraging decades of industry experience, we deliver precise, innovative, and sustainable technical solutions across Nigeria.',
  ],
};

export const ENIKKOM_GROUP_SECTION = {
  heading: 'THE ENIKKOM GROUP',
  paragraph:
    "As a wholly owned subsidiary of Enikkom Investment Services Nigeria Limited (EISNL), established in 1995, Enikkom Group draws from a rich pool of highly skilled professionals, modern equipment, and tailored services to deliver bespoke infrastructure solutions nationwide. Our resilience, technical depth, and commitment to excellence distinguish us as a trusted partner in Nigeria's oil and gas sector.",
  image: HOMEPAGE_ASSETS.dossierSwamp,
};

export const EVOLUTION_TIMELINE_CONTENT = {
  heading: 'OUR EVOLUTION',
  milestones: [
    {
      year: '1995',
      title: 'ENIKKOM GROUP ESTABLISHED.',
      description:
        'Enikkom Investment Services Nigeria Limited (EISNL) established to deliver engineering and infrastructure solutions across Nigeria.',
    },
    {
      year: '2009',
      title: 'ENIKKOM CONSTRUCTION LIMITED INCORPORATED.',
      description:
        'To focus exclusively on pipeline construction and associated infrastructure works.',
    },
  ],
};

export const MISSION_VISION_VALUES_CONTENT = {
  eyebrow: 'OUR PURPOSE.',
  heading: 'WHAT GUIDES US.',
  supportingCopy:
    'The principles behind our engineering, our decisions and our commitment to delivery.',
  mission: {
    heading: 'OUR MISSION',
    statement:
      'To be the benchmark of excellence in engineering and construction solutions in the energy and infrastructure industries.',
  },
  vision: {
    heading: 'OUR VISION',
    statement:
      'To create exceptional value for stakeholders through innovation, technology and sustainability; delivered by a high-performing, motivated and engaged workforce.',
  },
  coreValues: {
    heading: 'OUR CORE VALUES',
    items: ['Performance', 'Resilience', 'Innovation', 'Care', 'Expertise'],
  },
};

export const OUR_BUSINESSES_CONTENT = {
  heading: 'OUR BUSINESSES',
  entities: [
    {
      id: 'ecl',
      title: 'ENIKKOM CONSTRUCTION LIMITED (ECL)',
      paragraphs: [
        'Incorporated in March 2009, Enikkom Construction Limited (ECL) was established to focus exclusively on pipeline construction and associated infrastructure works. ECL was established as a result of the realization of the huge opportunities which the pipeline construction business presents in Nigeria and the need to setup a dedicated company for the purpose of exploiting these opportunities.',
        'ECL is recognized as a pioneer in Horizontal Directional Drilling (HDD) in Nigeria, completing the first HDD crossing of the River Niger in 2003.',
      ],
    },
    {
      id: 'hddtel',
      title: 'HDDTHAILAND – ENIKKOM LIMITED',
      paragraphs: [
        'To further strengthen its HDD and trenchless technology capacity, ECL partnered with HDDThailand Co. Ltd, a global leader in trenchless solutions with over 15 years of international experience. This collaboration gave rise to HDDThailand–Enikkom Limited, a specialist infrastructure company focused on advanced HDD and pipeline construction services.',
        'Through this partnership, the company combines over 22 years of Nigerian HDD experience (via ECL) with global best practices and innovations from HDDThailand, delivering world-class trenchless technology solutions to the oil and gas industry.',
      ],
    },
  ],
};

export const CORE_CAPABILITIES_LIST = {
  heading: 'OUR CORE CAPABILITIES',
  items: [
    {
      title: 'Pipeline Construction',
      detail: '(Land, Swamp and Offshore)',
    },
    {
      title: 'Horizontal Directional Drilling – HDD',
      detail: 'for rivers, roads, swamps, rail lines, and urban crossings',
    },
    {
      title: 'Horizontal Directional Drilling – Thrust Boring',
      detail: '',
    },
    {
      title: 'Steel and Metal Fabrication',
      detail: '(Storage Tanks, Process works)',
    },
    {
      title: 'Dredging Works',
      detail: '',
    },
    {
      title: 'Geotechnical Survey',
      detail: '',
    },
    {
      title: 'Equipment Leasing',
      detail: '',
    },
    {
      title: 'Civil Construction',
      detail: '(Piling, Jetty, Bridges etc)',
    },
  ],
};

export const TRACK_RECORD_CONTENT = {
  heading: 'TRACK RECORD & ACHIEVEMENTS',
  leadAchievements: [
    'Pioneers of HDD in Nigeria since 2003, with 10 HDD rigs and counting.',
    'Successfully completed over 100km of HDD installations within the last 16 years, covering diameters from 4" to 40" and lengths ranging from 50m to 3.1km in a single drill.',
  ],
  records: [
    {
      id: 'rec-single',
      label: 'LONGEST SINGLE DRILL',
      metric: '3.1km × 16"',
      description: 'Arepo/Imagbon line on the Atlas Cove–Mosimi Pipeline, April 2016.',
    },
    {
      id: 'rec-deepest',
      label: 'DEEPEST HDD CROSSING',
      metric: '36" × 1.2km',
      description:
        'Ekiadalor Deep Valley Crossing at over 80m depth, February 2016.',
    },
    {
      id: 'rec-largest',
      label: 'LARGEST PIPELINE SIZE CROSSING IN NIGERIA AT THE TIME OF COMPLETION',
      metric: '40" × 760m',
      description:
        'River/Road Fish Pond Crossing for Daewoo/SPDC, January 2010, at a burial depth of 100ft with 1" pipe wall thickness.',
    },
    {
      id: 'rec-bundled',
      label: 'LONGEST BUNDLED CROSSING IN AFRICA AT THE TIME OF COMPLETION',
      metric: '12" + 3" × 2.78km',
      description:
        'SPDC Otumara–Escravos Pipeline Project for Saipem/SPDC, executed using the intersect method with two HDD rigs (300T and 500T).',
    },
    {
      id: 'rec-continuous',
      label: 'LONGEST FUNCTIONAL CONTINUOUS HDD CROSSING IN NIGERIA AT THE TIME OF COMPLETION',
      metric: '12" × 10km',
      description:
        'Pipeline installation in OML34 for NPDC at Utorogun, Warri, Delta State.',
    },
  ],
  portfolioCtaLabel: 'VIEW PROJECT PORTFOLIO',
  portfolioHref: '/#projects',
};

export interface OfficeFacilityRecord {
  id: string;
  label: string;
  address: string;
  role: string;
  facility: string;
}

export const OFFICES_FACILITIES_CONTENT = {
  heading: 'OFFICE & FACILITIES',
  items: [
    {
      id: 'office-abuja',
      label: 'HEAD OFFICE (ABUJA)',
      address: '11, 65 Road, Abuja Model City, Gwarimpa, F.C.T. Abuja, Nigeria.',
      role: 'Administrative Headquarters.',
      facility: 'Corporate & Administrative Office',
    },
    {
      id: 'office-lagos',
      label: 'OFFICE 2 — LAGOS',
      address: 'No. 5B Theophilus Orji Street, Lekki Phase 1, Lagos Island, Lagos State.',
      role: 'Corporate and Administrative Headquarters.',
      facility: 'Corporate & Administrative Office',
    },
    {
      id: 'base-arepo',
      label: 'BASE 1 — AREPO',
      address: '7 Joseph Ogunjobi Street, Praise Hill Estate, Arepo, Ogun State, Nigeria.',
      role: 'Project and Administrative Headquarters.',
      facility: 'Fabrication and Maintenance Yard / Storage Facility / Warehouse.',
    },
    {
      id: 'base-warri-2',
      label: 'BASE 2 — WARRI',
      address: 'KM7 DCS Road, Warri, Delta State.',
      role: 'Project, Administrative, Maintenance and Fabrication Base.',
      facility: 'Base Yard / Fabrication and Maintenance Yard / Storage Facility / Warehouse.',
    },
    {
      id: 'base-warri-3',
      label: 'BASE 3 — WARRI',
      address: 'Opposite Ejovi Jetty, Opete Road, Warri, Delta State.',
      role: 'Fabrication and Maintenance Yard / Loading-out Jetty.',
      facility: 'Fabrication and Maintenance Yard.',
    },
    {
      id: 'base-warri-4',
      label: 'BASE 4 — WARRI',
      address: 'Old NNPC Filling Station, DCS Road, Warri, Delta State.',
      role: 'Project, Administrative, Maintenance, Fabrication and Loadout Base.',
      facility: 'Base Yard / Fabrication and Maintenance Yard / Storage Facility / Warehouse.',
    },
  ] satisfies OfficeFacilityRecord[],
};

export const WHY_HDDTEL_CONTENT = {
  heading: 'WHY HDDTEL?',
  reasons: [
    'Over 25 years of industry experience through the Enikkom Group.',
    'Proven technical capacity and innovative HDD expertise unmatched in Nigeria.',
    'Indigenous company with deep local knowledge and international partnerships.',
    'A consistent record of delivering complex projects safely, on time, and to specification.',
  ],
  ctaHeadline: "LET'S BUILD TOGETHER!",
  ctaLabel: 'SCHEDULE YOUR BOOKING',
};
