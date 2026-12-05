import { HOMEPAGE_ASSETS } from './assets';
import {
  CONVENTIONAL_PIPELINE_RECORDS,
  DREDGING_RECORDS,
  HDD_RECORDS,
  THRUST_BORING_RECORDS,
  type RegisterCategory,
} from './portfolioRegisterData';

export const PORTFOLIO_HERO_CONTENT = {
  breadcrumbParent: 'PROJECTS',
  breadcrumbCurrent: 'PORTFOLIO',
  headlineTop: 'ENGINEERING DELIVERED.',
  headlineAccent: 'PROVEN IN THE FIELD.',
  supportingCopy:
    'A record of pipeline, HDD, trenchless and infrastructure projects across Nigeria.',
};

export interface PortfolioMetricItem {
  id: string;
  category: RegisterCategory;
  count: number;
  label: string;
}

export const PORTFOLIO_METRICS: PortfolioMetricItem[] = [
  {
    id: 'metric-hdd-records',
    category: 'hdd',
    count: HDD_RECORDS.length,
    label: 'HDD RECORDS',
  },
  {
    id: 'metric-pipeline-records',
    category: 'conventional',
    count: CONVENTIONAL_PIPELINE_RECORDS.length,
    label: 'PIPELINE RECORDS',
  },
  {
    id: 'metric-thrust-records',
    category: 'thrust-boring',
    count: THRUST_BORING_RECORDS.length,
    label: 'THRUST BORING RECORDS',
  },
  {
    id: 'metric-dredging-records',
    category: 'dredging',
    count: DREDGING_RECORDS.length,
    label: 'DREDGING RECORDS',
  },
];

export interface FeaturedPortfolioProject {
  id: string;
  title: string;
  summary: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  objectPosition: string;
  disciplineLabel: string;
  inquiryScope: string;
  matchedRegister: {
    category: RegisterCategory;
    sn: number;
  } | null;
  sourceNote?: string;
}

export const FEATURED_PORTFOLIO_PROJECTS: FeaturedPortfolioProject[] = [
  {
    id: 'fp-utorogu-ups',
    title: 'Utorogu–UPS Pipeline — OML 34',
    summary:
      'Replacement of 10-inch × 12 km Utorogu–UPS pipeline using Horizontal Directional Drilling (HDD) in OML 34.',
    image: '/images/portfolio/utorogu-ups-oml34.png',
    imageWidth: 1024,
    imageHeight: 656,
    imageAlt:
      'HDD maxi-rig spread illuminated on site during the 10-inch by 12 km Utorogu–UPS pipeline installation in OML 34',
    objectPosition: '50% 45%',
    disciplineLabel: 'HDD WORK EXPERIENCE / OML 34',
    inquiryScope: 'HDD & Trenchless Crossings',
    matchedRegister: {
      category: 'hdd',
      sn: 6,
    },
    sourceNote:
      'Source terminology note: the project gallery refers to replacement of the 10-inch × 12 km Utorogu–UPS pipeline by HDD, whereas Project Register entry HDD #6 records EPCI and commissioning of the 10" × 12 km Utorogun–UPS product transmission pipeline using Continuous HDD (CHDD).',
  },
  {
    id: 'fp-lekki-lgpp',
    title: 'Lekki Gas Pipeline Project (LGPP) — 36-inch × 1.5 km HDD Crossing',
    summary:
      'Installation of a 36-inch gas pipeline across swamp and river using Horizontal Directional Drilling at Ejinrin, Epe, Lagos State.',
    image: '/images/portfolio/lekki-gas-pipeline-lgpp.png',
    imageWidth: 1024,
    imageHeight: 690,
    imageAlt:
      'Field engineer and marine diver inspecting caisson and river crossing conditions on the 36-inch Lekki Gas Pipeline Project at Ejinrin, Epe',
    objectPosition: '50% 20%',
    disciplineLabel: 'HDD WORK EXPERIENCE / LGPP',
    inquiryScope: 'HDD & Trenchless Crossings',
    matchedRegister: {
      category: 'hdd',
      sn: 9,
    },
    sourceNote:
      'Source length variation flagged: the project gallery heading and register summary length column state 1.5 km, whereas Project Register entry HDD #9 description states 36inch (schedule 22.225) × 1.4km.',
  },
  {
    id: 'fp-ob3-niger',
    title: 'OB3 — River Niger Crossing',
    summary:
      '48-inch diameter × 2 km pipeline crossing using a combination of HDD and micro-tunnelling across River Niger.',
    image: '/images/portfolio/ob3-river-niger-crossing.png',
    imageWidth: 1023,
    imageHeight: 768,
    imageAlt:
      'Heavy trenchless drilling and micro-tunnelling rig setup staged for the 48-inch by 2 km River Niger OB3 crossing',
    objectPosition: '50% 45%',
    disciplineLabel: 'HDD & MICRO-TUNNELLING / OB3',
    inquiryScope: 'HDD & Trenchless Crossings',
    matchedRegister: null,
    sourceNote:
      'Documented in the visual project gallery. This combined HDD and micro-tunnelling crossing is not listed as a separate entry in the 78-row historical table register.',
  },
  {
    id: 'fp-orashi-foc',
    title: 'Orashi River Pipeline & FOC Installation',
    summary:
      'Installation of 900 m × 12-inch steel pipeline and 900 m × 6-inch steel casing for fibre-optic cable across Orashi River, together with associated pipeline and casing works.',
    image: '/images/portfolio/orashi-river-pipeline-foc.png',
    imageWidth: 540,
    imageHeight: 382,
    imageAlt:
      'Heavy excavator on low-loader trailer mobilized for pipeline installation and Orashi River HDD crossing',
    objectPosition: '50% 50%',
    disciplineLabel: 'HDD WORK EXPERIENCE / ORASHI RIVER',
    inquiryScope: 'HDD & Trenchless Crossings',
    matchedRegister: {
      category: 'hdd',
      sn: 8,
    },
  },
  {
    id: 'fp-gas-distribution-p2',
    title: 'Gas Distribution Pipeline — Phase 2',
    summary: 'Pipeline construction of 15 km of gas distribution line — Phase 2.',
    image: '/images/portfolio/gas-distribution-phase-2.jpg',
    imageWidth: 1000,
    imageHeight: 562,
    imageAlt:
      'Aerial view along a cleared right-of-way corridor with excavation machinery during construction of the 15 km Gas Distribution Pipeline Phase 2',
    objectPosition: '50% 45%',
    disciplineLabel: 'PIPELINE CONSTRUCTION / PHASE 2',
    inquiryScope: 'Pipeline Construction',
    matchedRegister: null,
  },
  {
    id: 'fp-chevron-eesp',
    title: 'Chevron EESP — Arouton Creek Crossing',
    summary: '',
    image: '/images/portfolio/chevron-eesp-arouton-creek.jpg',
    imageWidth: 758,
    imageHeight: 531,
    imageAlt:
      'Field engineers inspecting coated pipeline section at the Chevron EESP Arouton Creek Crossing project site',
    objectPosition: '50% 18%',
    disciplineLabel: 'HDD CROSSING / CHEVRON EESP',
    inquiryScope: 'HDD & Trenchless Crossings',
    matchedRegister: null,
  },
];

export interface RegisterTabConfig {
  id: RegisterCategory;
  label: string;
  shortLabel: string;
  count: number;
  description: string;
}

export const REGISTER_TABS: RegisterTabConfig[] = [
  {
    id: 'hdd',
    label: 'HDD WORK EXPERIENCE',
    shortLabel: 'HDD WORK EXPERIENCE',
    count: HDD_RECORDS.length,
    description:
      'Horizontal Directional Drilling and Continuous HDD (CHDD) pipeline and casing crossings.',
  },
  {
    id: 'conventional',
    label: 'CONVENTIONAL PIPELINE',
    shortLabel: 'CONVENTIONAL PIPELINE',
    count: CONVENTIONAL_PIPELINE_RECORDS.length,
    description:
      'Conventional open-cut onshore, swamp, and transmission pipeline construction works.',
  },
  {
    id: 'thrust-boring',
    label: 'THRUST BORING',
    shortLabel: 'THRUST BORING',
    count: THRUST_BORING_RECORDS.length,
    description:
      'Auger / thrust boring road and utility crossings, sheet piling, and associated crossing works.',
  },
  {
    id: 'dredging',
    label: 'DREDGING',
    shortLabel: 'DREDGING',
    count: DREDGING_RECORDS.length,
    description:
      'Swamp slot expansion, maintenance dredging, sandwinning, stockpiling, and marine jetty works.',
  },
];

export const DELIVERY_ENVIRONMENTS_CONTENT = {
  headline: 'PROJECT DELIVERY ACROSS CHALLENGING ENVIRONMENTS.',
  environments: [
    { index: '01', label: 'LAND' },
    { index: '02', label: 'SWAMP' },
    { index: '03', label: 'RIVER' },
    { index: '04', label: 'OFFSHORE' },
  ],
  image: HOMEPAGE_ASSETS.featuredCorridor,
};

export const PORTFOLIO_CTA_CONTENT = {
  headline: 'HAVE A PROJECT THAT DEMANDS PRECISION?',
  supportingCopy: 'DISCUSS YOUR SCOPE WITH HDDTEL.',
  ctaLabel: 'INITIATE PROJECT DISCUSSION',
  inquiryScope: 'Tender & Bid Pre-Qualification',
};
