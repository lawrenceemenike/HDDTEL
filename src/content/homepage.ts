/**
 * ENIKKOM Homepage Structured Content Configuration
 *
 * Strictly adheres to docs/03-HOMEPAGE-SPEC.md and docs/04-CONTENT-AND-DATA.md.
 * Unverified partner logos and unconfirmed legal group-entity names are explicitly
 * gated behind `approvedForPublication: false`.
 */

export type NavItemAction =
  | { kind: 'anchor'; href: string }
  | { kind: 'briefing'; scope: string }
  | {
      kind: 'dropdown';
      items: { label: string; href: string }[];
    };

export interface NavItem {
  id: string;
  label: string;
  sectionId: string;
  action: NavItemAction;
}

export const HEADER_NAV: NavItem[] = [
  {
    id: 'nav-about',
    label: 'About',
    sectionId: 'group-entities',
    action: {
      kind: 'dropdown',
      items: [
        { label: 'Company Introduction', href: '/company-introduction' },
        { label: 'Management Team', href: '/management-team' },
        { label: 'Group Overview', href: '/#group-entities' },
      ],
    },
  },
  {
    id: 'nav-capabilities',
    label: 'Capabilities',
    sectionId: 'capabilities',
    action: { kind: 'anchor', href: '/services' },
  },
  {
    id: 'nav-projects',
    label: 'Projects',
    sectionId: 'projects',
    action: { kind: 'anchor', href: '/portfolio' },
  },
  {
    id: 'nav-resources',
    label: 'Resources',
    sectionId: 'track-record',
    action: { kind: 'anchor', href: '/#track-record' },
  },
  {
    id: 'nav-enquiries',
    label: 'Enquiries',
    sectionId: 'technical-briefing',
    action: {
      kind: 'briefing',
      scope: 'Corporate & Technical Briefing',
    },
  },
];

export const HERO_CONTENT = {
  eyebrow: 'EPCI / PIPELINE / HDD / OFFSHORE',
  headlineLines: ['SUBSURFACE.', 'SUBSEA.', 'DELIVERED.'] as const,
  supportingCopy:
    'Specialist EPCI and Horizontal Directional Drilling (HDD) for complex onshore, swamp and offshore environments in Nigeria.',
  primaryCta: {
    label: 'EXPLORE CAPABILITIES',
    href: '#capabilities',
  },
  secondaryCta: {
    label: 'VIEW PROJECT DOSSIERS',
    href: '#projects',
  },
};

export type CapabilityIconKey =
  | 'hdd'
  | 'pipeline'
  | 'geotechnical'
  | 'dredging'
  | 'fabrication'
  | 'equipment';

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  iconKey: CapabilityIconKey;
  inquiryScope: string;
}

export const CAPABILITIES_CONTENT = {
  eyebrow: 'OUR CAPABILITIES',
  headlineLines: ['INTEGRATED', 'ENGINEERING.', 'PROVEN', 'EXECUTION.'] as const,
  items: [
    {
      id: 'cap-hdd',
      index: '01',
      title: 'HDD & Trenchless Crossings',
      iconKey: 'hdd',
      inquiryScope: 'HDD & Trenchless Crossings',
    },
    {
      id: 'cap-pipeline',
      index: '02',
      title: 'Onshore & Offshore Pipeline Construction / EPCI',
      iconKey: 'pipeline',
      inquiryScope: 'Onshore & Offshore Pipeline Construction / EPCI',
    },
    {
      id: 'cap-geotechnical',
      index: '03',
      title: 'Geotechnical Survey & Subsurface Mapping',
      iconKey: 'geotechnical',
      inquiryScope: 'Geotechnical Survey & Subsurface Mapping',
    },
    {
      id: 'cap-dredging',
      index: '04',
      title: 'Marine Dredging & Piling',
      iconKey: 'dredging',
      inquiryScope: 'Marine Dredging & Piling',
    },
    {
      id: 'cap-fabrication',
      index: '05',
      title: 'Fabrication & Facilities',
      iconKey: 'fabrication',
      inquiryScope: 'Fabrication & Facilities',
    },
    {
      id: 'cap-equipment',
      index: '06',
      title: 'Heavy Equipment & Maxi-Rig Leasing',
      iconKey: 'equipment',
      inquiryScope: 'Heavy Equipment & Maxi-Rig Leasing',
    },
  ] satisfies CapabilityItem[],
};

export interface PartnerLogoRecord {
  id: string;
  name: string;
  relationship: string;
  approvedForPublication: boolean;
  permissionNote: string;
}

export const INDUSTRY_PROOF_CONTENT = {
  approvedHeading: 'TRUSTED BY INDUSTRY LEADERS',
  fallbackHeading: 'SELECTED INDUSTRY EXPERIENCE',
  provisionalPartners: [
    {
      id: 'partner-oando',
      name: 'Oando',
      relationship: 'Pending verification (client / operator)',
      approvedForPublication: false,
      permissionNote:
        'Requires relationship confirmation, permission, and monochrome logo asset usage rights.',
    },
    {
      id: 'partner-saipem',
      name: 'Saipem',
      relationship: 'Pending verification (EPC partner / contractor)',
      approvedForPublication: false,
      permissionNote:
        'Requires relationship confirmation, permission, and monochrome logo asset usage rights.',
    },
  ] satisfies PartnerLogoRecord[],
  fallbackSectors: [
    'Upstream Operators',
    'Tier-1 EPC Contractors',
    'Midstream Infrastructure',
    'Marine & Subsea Works',
  ],
};

export interface GroupEntityRecord {
  id: string;
  legalName: string;
  approvedForPublication: boolean;
  verificationNote: string;
}

export const GROUP_ENTITIES_CONTENT = {
  approvedHeading: 'HDDTEL GROUP ENTITIES',
  fallbackHeading: 'HDDTEL GROUP',
  provisionalEntities: [
    {
      id: 'entity-ecl',
      legalName: 'Enikkom Construction Limited',
      approvedForPublication: false,
      verificationNote: 'Confirm legal spelling and public group structure with Company Secretary.',
    },
    {
      id: 'entity-hddtel',
      legalName: 'HDD Thailand–Enikkom Limited',
      approvedForPublication: false,
      verificationNote: 'Confirm legal spelling and public group structure with Company Secretary.',
    },
    {
      id: 'entity-jv',
      legalName: 'Pipeline Infrastructure Enikkom JV Ltd',
      approvedForPublication: false,
      verificationNote: 'Confirm legal spelling and active JV status with Company Secretary.',
    },
    {
      id: 'entity-eisnl',
      legalName: 'Enikkom Investment Services Nigeria Limited',
      approvedForPublication: false,
      verificationNote: 'Confirm legal spelling and public group structure with Company Secretary.',
    },
    {
      id: 'entity-hddti',
      legalName: 'HDD Thailand International',
      approvedForPublication: false,
      verificationNote: 'Confirm legal spelling and cross-entity relationship with Company Secretary.',
    },
  ] satisfies GroupEntityRecord[],
  fallbackStripItems: [
    'HDDTEL (HDD Thailand–Enikkom)',
    'EPCI & Trenchless Engineering',
    'Onshore, Swamp & Offshore Execution',
    'Lagos & Abuja Operations, Nigeria',
  ],
};

export const CLOSING_CTA_CONTENT = {
  eyebrow: 'TECHNICAL ENGAGEMENT',
  headlineLines: ['COMPLEX TERRAIN.', 'ZERO MARGIN FOR ERROR.'] as const,
  headlineAccent: 'DEPLOY HDDTEL.',
  buttonLabel: 'SCHEDULE A TECHNICAL BRIEFING',
  routingNote: 'Direct tender, engineering & project dossier enquiries — Nigeria operations',
};

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_CONTENT = {
  eyebrow: 'COMMON QUERIES',
  headline: 'ASKED QUESTIONS AND TRUSTED ANSWERS',
  image: {
    src: '/images/service-hdd-crossings.jpg',
    width: 1280,
    height: 800,
    alt: 'HDDTEL engineering personnel inspecting project alignment alongside an active HDD rig',
  },
  defaultOpenIndex: 1,
  items: [
    {
      id: 'faq-services',
      question: 'What services does HDDTEL (HDD Thailand–Enikkom) provide?',
      answer:
        'HDDTEL (HDD Thailand–Enikkom) provides end-to-end engineering, procurement, fabrication, construction, and installation (EPCI) solutions, specializing in Horizontal Directional Drilling (HDD) and trenchless crossings, onshore/swamp/offshore pipeline construction, dredging and reclamation, piling and civil works, steel and metal fabrication, geotechnical surveys, and heavy equipment leasing.',
    },
    {
      id: 'faq-hdd-importance',
      question: 'What is Horizontal Directional Drilling (HDD) and why is it important?',
      answer:
        'HDD is a trenchless technology that allows us to install pipelines and utilities under rivers, roads, swamps, and urban areas without open-cut excavation. This method reduces environmental impact, minimizes surface disruption, and is safer and more cost-efficient for complex crossings.',
    },
    {
      id: 'faq-track-record',
      question: "What is HDDTEL's track record with HDD projects in Nigeria?",
      answer:
        'HDDTEL (HDD Thailand–Enikkom) pioneered HDD in Nigeria with the first River Niger HDD crossing in 2003 and has executed over 120 km of HDD installations across diameters from 4 inch to 40 inch, including the 3.1 km Arepo/Imagbon crossing and the 36-inch Ekiadalor Deep Valley crossing.',
    },
    {
      id: 'faq-equipment',
      question: 'Do you own your equipment or rely on subcontractors?',
      answer:
        'We own and operate our in-country fleet directly rather than relying on subcontractors—maintaining HDD maxi-rigs up to 500T pullback capacity, thrust-boring machines, pipe pushers, downhole tooling, and marine dredging spreads.',
    },
  ] satisfies FaqItem[],
};

export const FOOTER_CONTENT = {
  descriptor:
    'HDDTEL (HDD Thailand–Enikkom) is an EPCI contractor specializing in Horizontal Directional Drilling, trenchless crossings, and pipeline infrastructure in Nigeria.',
  capabilitiesLinks: [
    { label: 'HDD & Trenchless Crossings', href: '/services#services-grid' },
    { label: 'Pipeline Construction', href: '/services#services-grid' },
    { label: 'Steel & Metal Fabrication', href: '/services#services-grid' },
    { label: 'Production Facilities', href: '/services#services-grid' },
    { label: 'Dredging & Marine Works', href: '/services#services-grid' },
    { label: 'Civil Construction', href: '/services#services-grid' },
  ],
  trackRecordLinks: [
    { label: 'Company Introduction', href: '/company-introduction' },
    { label: 'Management Team', href: '/management-team' },
    { label: 'Services Overview', href: '/services' },
    { label: 'Project Portfolio', href: '/portfolio' },
    { label: 'Operational Scope', href: '/#track-record' },
    { label: 'Group Overview', href: '/#group-entities' },
  ],
  hseqActions: [
    {
      label: 'HSEQ & Compliance Briefing',
      scope: 'HSEQ & Compliance Documentation',
    },
    {
      label: 'Tender & Bid Submissions',
      scope: 'Tender & Bid Pre-Qualification',
    },
    {
      label: 'Project Register Request',
      scope: 'Verified Project Register Request',
    },
  ],
  operationsLocations: [
    {
      city: 'Lagos',
      address: '5B Theophilus Oji Street, Off Fola Osibo Street, Lekki Phase 1, Lagos',
    },
    {
      city: 'Abuja',
      address: 'House 11, 65 Road, Abuja Model City, Gwarimpa, Abuja, FCT, Nigeria',
    },
  ],
  enquiryEmail: 'info@enikkom.com',
  copyright: '© 2026 HDDTEL (HDD Thailand–Enikkom). All rights reserved.',
};
