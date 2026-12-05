/**
 * HDDTEL Completed Project Register — Structured Source Data (78 Records)
 *
 * Extracted directly from the official project register (26 HDD, 29 Conventional
 * Pipeline, 11 Thrust Boring, and 12 Dredging records). All original sequence
 * numbers, client names, descriptions, contractor roles, dates, pipe sizes, and
 * lengths are preserved verbatim. Helper metadata fields (completionYear,
 * diameterTokens, pipelineTypeTag) power contextual UI filters without altering
 * source display text.
 */

export type PipelineRegisterCategory = 'hdd' | 'conventional' | 'thrust-boring';
export type RegisterCategory = PipelineRegisterCategory | 'dredging';

export interface PipelineRegisterRecord {
  id: string;
  category: PipelineRegisterCategory;
  sn: number;
  client: string;
  description: string;
  role: string;
  statusCompletion: string;
  pipelineSize: string;
  pipelineTypeLength: string;
  completionYear: string | null;
  diameterTokens: string[];
  pipelineTypeTag: string | null;
}

export interface DredgingRegisterRecord {
  id: string;
  category: 'dredging';
  sn: number;
  client: string;
  description: string;
  role: string;
  completionDate: string;
  completionYear: string | null;
}

export type AnyProjectRegisterRecord = PipelineRegisterRecord | DredgingRegisterRecord;

export const HDD_RECORDS: PipelineRegisterRecord[] = [
  {
    "id": "hdd-1",
    "category": "hdd",
    "sn": 1,
    "client": "PSL / SPDC",
    "description": "EPC For Gbaran Phase 3b – UZU With CPF Upgrade- Pkg 8km and 10km x 16-inch pipeline installation 2nos 800m x 16-inch HDD across taylor creek",
    "role": "Pipeline and HDD Contractor",
    "statusCompletion": "Completed 8km pipeline installation & 1nos HDD installation across taylor creek",
    "pipelineSize": "16-inch",
    "pipelineTypeLength": "Product line (18km)",
    "completionYear": null,
    "diameterTokens": [
      "16\""
    ],
    "pipelineTypeTag": "Product Line"
  },
  {
    "id": "hdd-2",
    "category": "hdd",
    "sn": 2,
    "client": "MORPOL / SPDC",
    "description": "Construction, Installation, testing 16\" CS & 6\" pipe Installation Under Nun River By HDD Method",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Jul 2024)",
    "pipelineSize": "16-inch + 6\"",
    "pipelineTypeLength": "Gas PL (1km)",
    "completionYear": "2024",
    "diameterTokens": [
      "16\"",
      "6\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-3",
    "category": "hdd",
    "sn": 3,
    "client": "GAS-TERMINAL LING / CMES",
    "description": "Construction, Installation, Testing & Commissioning Of 12-inch x 1.7km Gas Pipeline by HDD",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Nov 2023)",
    "pipelineSize": "12-inch",
    "pipelineTypeLength": "Gas PL (1.5km- HDD)",
    "completionYear": "2023",
    "diameterTokens": [
      "12\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-4",
    "category": "hdd",
    "sn": 4,
    "client": "NIPCO",
    "description": "Construction, Installation, Testing & Commissioning Of Carbon Steel Pipeline. 8km x 18inch and Approx. 2km x 12Inch Pipeline (4nos HDD Crossings – 1.1km)",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Oct 2023)",
    "pipelineSize": "12inch & 18-inch",
    "pipelineTypeLength": "Gas (8km x 18\": 3km x 12\": 4.5km x 8\" HDD)",
    "completionYear": "2023",
    "diameterTokens": [
      "12\"",
      "18\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-5",
    "category": "hdd",
    "sn": 5,
    "client": "CMES / NDPHC",
    "description": "Replacement of 18\" x 1.5km Gbaran Pipeline - HDD",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Oct 2022)",
    "pipelineSize": "18-inch",
    "pipelineTypeLength": "Gas (1.5km- HDD)",
    "completionYear": "2022",
    "diameterTokens": [
      "18\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-6",
    "category": "hdd",
    "sn": 6,
    "client": "NPDC/ND WESTERN",
    "description": "Engineering, Procurement, Construction, Installation and Commissioning of 10\" x 12km Product Transmission Pipeline from Utorogun – UPS by Continous Horizontal Directional Drilling Technique (CHDD) including Line Pipes Procurement, Welding Works and tie-ins at 10m Depth in OML34",
    "role": "CHDD Contractor",
    "statusCompletion": "Completed (March 2022)",
    "pipelineSize": "10-inch",
    "pipelineTypeLength": "Gas (12km- CHDD)",
    "completionYear": "2022",
    "diameterTokens": [
      "10\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-7",
    "category": "hdd",
    "sn": 7,
    "client": "MORPOL / SPDC",
    "description": "Redrill of 900m X 6\" Steel casing for FOC Across Orashi River by HDD",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (June 2022)",
    "pipelineSize": "6-Inch",
    "pipelineTypeLength": "FOC (900m - HDD)",
    "completionYear": "2022",
    "diameterTokens": [
      "6\""
    ],
    "pipelineTypeTag": "FOC"
  },
  {
    "id": "hdd-8",
    "category": "hdd",
    "sn": 8,
    "client": "MORPOL / SPDC",
    "description": "INSTALLATION of 900m X 12\" Steel Pipeline And 900m X 6\" Steel casing for FOC Across Orashi River - HDD AND 400m X 12\" Steel Pipeline And 400m X 6\" Steel Casing Pipe for FOC Across Mbiama - Yenagoa Road and Epie Creek.",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Aug 2021)",
    "pipelineSize": "12-Inch",
    "pipelineTypeLength": "Gas PL & FOC (900m x2 400m x2 - HDD)",
    "completionYear": "2021",
    "diameterTokens": [
      "12\""
    ],
    "pipelineTypeTag": "Gas & FOC"
  },
  {
    "id": "hdd-9",
    "category": "hdd",
    "sn": 9,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED / DANGOTE FERTILIZERS LIMITED",
    "description": "LEKKI GAS PIPELINE PROJECT (LGPP): Engineering, Procurement, Construction and Installation of 36inch (schedule 22.225) x 1.4km Gas Pipeline Across Swamp and River Using Horizontal Directional Drilling (HDD) Method at Ejinrin, Epe, Lagos State. EPC CONTRACTOR.",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Oct-2018)",
    "pipelineSize": "36-Inch",
    "pipelineTypeLength": "Gas PL (1.5km - HDD)",
    "completionYear": "2018",
    "diameterTokens": [
      "36\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-10",
    "category": "hdd",
    "sn": 10,
    "client": "GRAMEN PETROSERVE LIMITED / CHEVRON NIGERIA LIMITED",
    "description": "Escravos Export System Project; Design and Installation of 30\" X 540m Pipeline Section At Escravos Creek Using Horizontal Directional Drilling (HDD) Method. EPC CONTRACTOR.",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Jan-2018)",
    "pipelineSize": "30-Inch",
    "pipelineTypeLength": "Gas PL (540m- HDD)",
    "completionYear": "2018",
    "diameterTokens": [
      "30\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-11",
    "category": "hdd",
    "sn": 11,
    "client": "GREEN GAS LIMITED / NIPCO PLC",
    "description": "CONSTRUCTION, INSTALLATION AND TESTING OF 12\" x 11.6km PIPELINE (Phase - 1) including 5.6km of installation using HDD (12\" x 1.7km; 12\" x 900m; 12\" x 1.25km; 12\" x 700m; 12\" x 580m; 12\" x 470m) ALONG IBADAN EXPRESS WAY",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Jun- 16)",
    "pipelineSize": "12-Inch",
    "pipelineTypeLength": "Gas PL (5.6Km- HDD)",
    "completionYear": "2016",
    "diameterTokens": [
      "12\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-12",
    "category": "hdd",
    "sn": 12,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "Expansion Of Escravos-Lagos Gas Pipeline Project – Phase II For The Construction, Installation And Testing Of 36inch X 15km Pipeline By Horizontal Directional Drilling (HDD) with 5.33km of Continous HDD Section - 2.78km; 550m and 2km sections.",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Dec-15)",
    "pipelineSize": "36-Inch",
    "pipelineTypeLength": "Gas PL (15Km BY HDD Of Which 5.33km is by CHDD)",
    "completionYear": "2015",
    "diameterTokens": [
      "36\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-13",
    "category": "hdd",
    "sn": 13,
    "client": "MSI AFRICA DEVELOPMENT LIMITED",
    "description": "Installation of 12inch x 4km Pipeline Crossing from Ango Field to Offshore Section going to Auntie Julie Platform (12\" x 1.8km Swamp Section by HDD and 12\" x 2.2 km shore approach by HDD). The line is for the provision of Hydrocarbon Evacuation Pipeline from the Ango Reservoir in OML-59 to Auntie Julie Production Facility BELBOP NIGERIA LIMITED.",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (May-16)",
    "pipelineSize": "12-Inch",
    "pipelineTypeLength": "Product Line (4Km- HDD Inclusive of 2.2km Shore Approach into the Ocean)",
    "completionYear": "2016",
    "diameterTokens": [
      "12\""
    ],
    "pipelineTypeTag": "Product Line"
  },
  {
    "id": "hdd-14",
    "category": "hdd",
    "sn": 14,
    "client": "KAZTEC ENGINEERING LIMITED / PIPELINES AND PRODUCTS MARKETING COMPANY LIMITED (PPMC)",
    "description": "Emergency Reconstruction Of Atlas Cove – Mosimi 16\" X 1800m Pipeline Section At Ijeododo Swamp Using Horizontal Directional Drilling (HDD) Method. EPC CONTRACTOR.",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Mar-14)",
    "pipelineSize": "16-Inch",
    "pipelineTypeLength": "Product Line (1.8km- HDD)",
    "completionYear": "2014",
    "diameterTokens": [
      "16\""
    ],
    "pipelineTypeTag": "Product Line"
  },
  {
    "id": "hdd-15",
    "category": "hdd",
    "sn": 15,
    "client": "PIPELINES AND PRODUCTS MARKETING COMPANY LIMITED (PPMC)",
    "description": "Emergency Reconstruction Of Atlas Cove – Mosimi 16\" X 3000m Pipeline Section At Arepo Swamp Using Horizontal Directional Drilling (HDD) Method. EPC CONTRACTOR.",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Dec-14)",
    "pipelineSize": "16-Inch",
    "pipelineTypeLength": "Product Line (3km- HDD)",
    "completionYear": "2014",
    "diameterTokens": [
      "16\""
    ],
    "pipelineTypeTag": "Product Line"
  },
  {
    "id": "hdd-16",
    "category": "hdd",
    "sn": 16,
    "client": "SAIPEM CONTRACTING NIGERIA LIMITED",
    "description": "HDD for Escravos River Crossing: Otumara Project: Construction Of 12\" X 2.737km + 3\" Fiber Optic Line To Cross The Escravos River Using The Horizontal Directional Drilling (HDD) Method for SAIPEM CONTRACTING NIGERIA LIMITED. Main Client is SPDC. EPC CONTRACTOR.",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Feb-16)",
    "pipelineSize": "12-Inch+ 3\" bundled pull",
    "pipelineTypeLength": "Gas PL (2.7Km- HDD)",
    "completionYear": "2016",
    "diameterTokens": [
      "12\"",
      "3\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-17",
    "category": "hdd",
    "sn": 17,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "Expansion of Escravos-Lagos Gas Pipeline Project-Phase I. Construction, Installation and Testing of 30inch x 395m Gas Pipeline across the Benin-Warri Expressway Using the Horizontal Directional Drilling (HDD) Technology for ZAKHEM. Main Client is NIGERIAN GAS COMPANY LIMITED (NGC). EPC CONTRACTOR.",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Apr-12)",
    "pipelineSize": "30-Inch",
    "pipelineTypeLength": "Gas PL (395m- HDD)",
    "completionYear": "2012",
    "diameterTokens": [
      "30\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-18",
    "category": "hdd",
    "sn": 18,
    "client": "APAPA SPM LIMITED / OANDO PLC",
    "description": "Engineering, Procurement, Construction and Commissioning of (16\", 6\" and 4\" x 700m single Boundle Pull) Products Pipelines from Alakpata Facility to Marina Floating Jetty of the Phase I Apapa Oando Jetty Project : Offshore Pipeline Construction From New Jetty To Alapata Facilities Using The Horizontal Directional Drilling (Hdd) Method. EPCC CONTRACTOR.",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Mar-14)",
    "pipelineSize": "16-Inch,6- Inch, 4-Inch bundled pull. Mid River Installation",
    "pipelineTypeLength": "Product Line (700m)",
    "completionYear": "2014",
    "diameterTokens": [
      "16\"",
      "6\"",
      "4\""
    ],
    "pipelineTypeTag": "Product Line"
  },
  {
    "id": "hdd-19",
    "category": "hdd",
    "sn": 19,
    "client": "COMPACT MANIFOLD AND ENERGY SERVICES LIMITED (CMES)",
    "description": "Construction / Laying and Commissioning of 5 River Crossings on the 54km by 24inch Gas Transmission Pipeline from Adanga to Calabar in Cross River State (Onshore Part of the Lot3) by Horizontal Directional Drilling viz; Calabar River - 680m, Uruan River - 739m, Akwua River - 897m, Qua River - 759m and Oron River - 1862m. EPCC CONTRACTOR.",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Dec-13)",
    "pipelineSize": "24-Inch",
    "pipelineTypeLength": "Gas PL (5km-HDD)",
    "completionYear": "2013",
    "diameterTokens": [
      "24\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-20",
    "category": "hdd",
    "sn": 20,
    "client": "OILSERV LIMITED",
    "description": "Construction and Installation of 12\" x 300m Gas Pipeline by Horizontal Directional Drilling across the Liverpool River for the Entire Pipeline Crossing of liverpool River for the OANDO Pipeline Works. EPC CONTRACTOR.",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Oct-11)",
    "pipelineSize": "12-Inch",
    "pipelineTypeLength": "Gas PL (300m- HDD)",
    "completionYear": "2011",
    "diameterTokens": [
      "12\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-21",
    "category": "hdd",
    "sn": 21,
    "client": "NIGER DELTA PETROLEUM RESOURCES",
    "description": "Construction and Installation of 12\" x 300m Gas Pipeline by Horizontal Directional Drilling across the Sambreiro River at Rumuji for the Ogbele-Rumuji Pipeline Project. EPC CONTRACTOR.",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Jul- 10)",
    "pipelineSize": "12-Inch",
    "pipelineTypeLength": "Gas PL (300m- HDD)",
    "completionYear": "2010",
    "diameterTokens": [
      "12\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-22",
    "category": "hdd",
    "sn": 22,
    "client": "OILSERV LIMITED",
    "description": "Complete Installation of 7 No River Crossings using the Horizontal Directional Drilling Method HDD on the 18inch by 130km Calabar Pipeline Project.(12\" x 1.302km; 12\" x 485m; 12\" x 472m; 12\" x 875m; 12\" x 363m; 12\" x 704m; 12\" x 760m)",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Dec-10)",
    "pipelineSize": "18-inch",
    "pipelineTypeLength": "Gas PL (4.9km- HDD)",
    "completionYear": "2010",
    "diameterTokens": [
      "18\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-23",
    "category": "hdd",
    "sn": 23,
    "client": "OILSERV LIMITED",
    "description": "Construction and Installation of 12\"x 195m Gas Pipeline across the Coconut River in Lagos for the 12inch Gas Pipeline Construction that Stretches Out From Honeywell Tin-Can to Amuwo Odofin (Gaslink Phase II Project) Lagos State. EPC CONTRACTOR.",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Mar-09)",
    "pipelineSize": "12-Inch",
    "pipelineTypeLength": "Gas PL (195m- HDD)",
    "completionYear": "2009",
    "diameterTokens": [
      "12\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-24",
    "category": "hdd",
    "sn": 24,
    "client": "OILSERV LIMITED",
    "description": "Installation of 18\" x 250m Iju River Crossing at the Akute Power Project Using Horizontal Directional Drilling Technology",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Apr-09)",
    "pipelineSize": "18-inch",
    "pipelineTypeLength": "Gas PL (250m- HDD)",
    "completionYear": "2009",
    "diameterTokens": [
      "18\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-25",
    "category": "hdd",
    "sn": 25,
    "client": "NIPCO PLC",
    "description": "Installation of 50km x 4\", 6\" and 8\" diameter Gas Distribution Pipeline System within Benin City with over 20km of Installation done by HDD",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Apr-10)",
    "pipelineSize": "4-Inch,6- Inch,8-Inch",
    "pipelineTypeLength": "Gas PL (20Km- HDD)",
    "completionYear": "2010",
    "diameterTokens": [
      "4\"",
      "6\"",
      "8\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "hdd-26",
    "category": "hdd",
    "sn": 26,
    "client": "INTRINSIC NIGERIA LIMITED",
    "description": "INSTALLATION OF A 24INCH X 1.4KM GAS PIPELINE ACROSS THE NIGER RIVER AT NDONI (EPC FOR PIPELINE 24\", 18\" AND 10\" N-LNG PHASE 3 GAS SUPPLY PROJECT). Subcontract from Intrinsic Nigeria Limited with DAEWOO/NAOC as MAIN CLIENT.",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Apr-04)",
    "pipelineSize": "24-Inch, 18- Inch, 10-Inch",
    "pipelineTypeLength": "Gas PL (1.4Km- HDD)",
    "completionYear": "2004",
    "diameterTokens": [
      "24\"",
      "18\"",
      "10\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  }
];

export const CONVENTIONAL_PIPELINE_RECORDS: PipelineRegisterRecord[] = [
  {
    "id": "conventional-1",
    "category": "conventional",
    "sn": 1,
    "client": "PSL / SPDC",
    "description": "EPC For Gbaran Phase 3b – UZU With CPF Upgrade- Pkg 8km and 10km x 16-inch pipeline installation 2nos 800m x 16-inch HDD across taylor creek",
    "role": "Pipeline and HDD Contractor",
    "statusCompletion": "Completed 8km pipeline installation & 1nos HDD installation across taylor creek",
    "pipelineSize": "16-inch",
    "pipelineTypeLength": "Product line (18km)",
    "completionYear": null,
    "diameterTokens": [
      "16\""
    ],
    "pipelineTypeTag": "Product Line"
  },
  {
    "id": "conventional-2",
    "category": "conventional",
    "sn": 2,
    "client": "NIPCO",
    "description": "Construction, Installation, Testing & Commissioning Of Carbon Steel Pipeline. 8km x 18inch and Approx. 2km x 12Inch Pipeline (4nos HDD Crossings – 1.1km)",
    "role": "HDD Contractor",
    "statusCompletion": "Completed (Oct 2023)",
    "pipelineSize": "12inch & 18-inch",
    "pipelineTypeLength": "Gas PL (1km- HDD)",
    "completionYear": "2023",
    "diameterTokens": [
      "12\"",
      "18\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-3",
    "category": "conventional",
    "sn": 3,
    "client": "LAGOS STATE MINISTRY OF WORKS & INFRASTRUCTURE (LSMW&I) / PPMC",
    "description": "Relocation of NNPC Atlas Cove - Mosimi 16\" Pipeline Segment Located Along the Alignment of the Lagos-Badagry Carriageway Expansion Project; 16\" x 1,800m Pipeline Construction by Open Cut and 16\" x 220m Pipeline Construction by HDD.",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (May-15)",
    "pipelineSize": "16-Inch",
    "pipelineTypeLength": "Gas PL (2.02km)",
    "completionYear": "2015",
    "diameterTokens": [
      "16\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-4",
    "category": "conventional",
    "sn": 4,
    "client": "NIPCO PLC",
    "description": "Construction, Testing and Commissioning of 12\", 8\" & 4\" Underground Steel Pipeline Laying Work & Above Ground Piping Work at Ibafo Area (Lagos-Ibadan Expressway), Ogun State. Reference No.: NIPCO/GGL/CNG/IBAFO/PL/09-13 (WO).",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Jul-16)",
    "pipelineSize": "12-Inch, 8-Inch, 4-Inch",
    "pipelineTypeLength": "Gas PL (20km)",
    "completionYear": "2016",
    "diameterTokens": [
      "12\"",
      "8\"",
      "4\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-5",
    "category": "conventional",
    "sn": 5,
    "client": "KAZTEC ENGINEERING LIMITED",
    "description": "Onshore Engineering, Procurement and Construction Contract of 30\" x 12.5km Product Pipeline for the Trans Niger Pipeline Loopline Project (TNPL) - Package 1, From Ogale To TP1 at Eleme in River State. Main Client is Shell Petroleum Development Company Nigeria Limited (SPDC) & Main Contract No. is NG01010061.",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Nov-14)",
    "pipelineSize": "30-Inch",
    "pipelineTypeLength": "Product Line (12.5Km)",
    "completionYear": "2014",
    "diameterTokens": [
      "30\""
    ],
    "pipelineTypeTag": "Product Line"
  },
  {
    "id": "conventional-6",
    "category": "conventional",
    "sn": 6,
    "client": "NIGER DELTA POWER HOLDING COMPANY LIMITED (NDPHC)",
    "description": "Engineering, Procurement and Construction for 24\" x 51km Gas Transmission Pipeline and Metering Station at Calabar in Cross River State (Onshore Part of the Lot 3). Main Client- Niger Delta Power Holding Company (NDPHC).",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Dec-13)",
    "pipelineSize": "24-Inch",
    "pipelineTypeLength": "Gas PL (51Km)",
    "completionYear": "2013",
    "diameterTokens": [
      "24\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-7",
    "category": "conventional",
    "sn": 7,
    "client": "NIGERIAN GAS COMPANY LIMITED (NGC)",
    "description": "Engineering, Procurement and Construction (EPC) of Gas Supply Infrastructure (6\" x 0.034km; Pressure Reduction and Gas Metering Facilities) to Standard Metallurgical Company Limited (SMCL), JV Contract itn of Petrotrans-Enikkom JV Limited, Main Client- Nigerian Gas Company.",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Aug-12)",
    "pipelineSize": "6-Inch",
    "pipelineTypeLength": "Gas PL (0.034Km)",
    "completionYear": "2012",
    "diameterTokens": [
      "6\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-8",
    "category": "conventional",
    "sn": 8,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "Expansion of Escravos-Lagos Gas Pipeline Project-Phase I. Construction, Installation and Testing of 30\" Pipeline Segment by Thrust Boring Method under Road Between Warri to Oben for ZAKHEM. Main Client is NIGERIAN GAS COMPANY LIMITED (NGC)",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Apr-12)",
    "pipelineSize": "30-Inch",
    "pipelineTypeLength": "Gas PL (0.67km)",
    "completionYear": "2012",
    "diameterTokens": [
      "30\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-9",
    "category": "conventional",
    "sn": 9,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "Construction of 24\" x 18km and 16\" x 16.5km Gas Pipeline from Itoro to Ibeshi. Subcontract from ZAKHEM. Contractor ENIKKOM/GEN OIL.",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Apr-11)",
    "pipelineSize": "16-Inch",
    "pipelineTypeLength": "Gas PL (24km)",
    "completionYear": "2011",
    "diameterTokens": [
      "16\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-10",
    "category": "conventional",
    "sn": 10,
    "client": "NIPCO PLC",
    "description": "Laying, Testing and Commissioning of 8\" & 4\" (Dia) Steel Gas pipeline for NIPCO Benin City Gas Distribution Project (2nd Phase)",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (May-11)",
    "pipelineSize": "8-Inch & 4-Inch",
    "pipelineTypeLength": "Gas PL (27Km)",
    "completionYear": "2011",
    "diameterTokens": [
      "8\"",
      "4\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-11",
    "category": "conventional",
    "sn": 11,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "Emergency Sectional Rehabilitation/Replacement of the 16\" diameter Atlas Cove – Mossimi Pipeline. Main Client of NNPC and Subcontract from ZAKHEM.",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Nov-10)",
    "pipelineSize": "16-Inch",
    "pipelineTypeLength": "Product line (7.3km)",
    "completionYear": "2010",
    "diameterTokens": [
      "16\""
    ],
    "pipelineTypeTag": "Product Line"
  },
  {
    "id": "conventional-12",
    "category": "conventional",
    "sn": 12,
    "client": "OILSERV LIMITED",
    "description": "Construction of 18\" x 1.5km Gas Pipeline at Gbaran Ubie NIPP Lot 2 Project.",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Apr-10)",
    "pipelineSize": "18-Inch",
    "pipelineTypeLength": "Gas PL (1.5Km)",
    "completionYear": "2010",
    "diameterTokens": [
      "18\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-13",
    "category": "conventional",
    "sn": 13,
    "client": "OILSERV LIMITED",
    "description": "Construction of 18\" x 2.5km and 16\" x 16.5km Gas pipeline that Transverses from NPDC Oredo Facility to POOC Gas Station, all Gas Pipelines Located in Edo State, including Road Crossings by Thrust Boring.",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Mar-10)",
    "pipelineSize": "18-inch, 16-Inch",
    "pipelineTypeLength": "Gas PL (19km)",
    "completionYear": "2010",
    "diameterTokens": [
      "18\"",
      "16\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-14",
    "category": "conventional",
    "sn": 14,
    "client": "NIGER DELTA PETROLEUM RESOURCES",
    "description": "Installation of 12\" x 13.8km Ogbele-Rumuji Pipeline Project, including the Sambreiro River Crossing by Horizontal Directional Drilling",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Apr-10)",
    "pipelineSize": "12-Inch",
    "pipelineTypeLength": "Gas Pl (13.8Km)",
    "completionYear": "2010",
    "diameterTokens": [
      "12\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-15",
    "category": "conventional",
    "sn": 15,
    "client": "OILSERV LIMITED",
    "description": "Drilling and Blasting Services at Mfamosing Rock Section (UNICEM Project)",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Sep-10)",
    "pipelineSize": "18-Inch",
    "pipelineTypeLength": "Gas PL (35km)",
    "completionYear": "2010",
    "diameterTokens": [
      "18\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-16",
    "category": "conventional",
    "sn": 16,
    "client": "OILSERV LIMITED",
    "description": "Additional Works on the 18inch Calabar Gas Pipeline to include Bush Clearing, Excavation and Stringing",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Sep-09)",
    "pipelineSize": "18-Inch",
    "pipelineTypeLength": "Gas PL (35.25km)",
    "completionYear": "2009",
    "diameterTokens": [
      "18\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-17",
    "category": "conventional",
    "sn": 17,
    "client": "OILSERV LIMITED",
    "description": "Complete Drilling and Blasting of Three (3) km pipeline ditch",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Feb-09)",
    "pipelineSize": "18-Inch",
    "pipelineTypeLength": "Gas PL (3Km)",
    "completionYear": "2009",
    "diameterTokens": [
      "18\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-18",
    "category": "conventional",
    "sn": 18,
    "client": "NIPCO PLC",
    "description": "Laying, Testing and Commissioning of 8\" & 4\" (Dia) Steel Gas pipeline for NIPCO Benin City Gas Distribution Project (1st Phase)",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Dec-09)",
    "pipelineSize": "8-Inch & 4-Inch",
    "pipelineTypeLength": "Gas PL (30.8km)",
    "completionYear": "2009",
    "diameterTokens": [
      "8\"",
      "4\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-19",
    "category": "conventional",
    "sn": 19,
    "client": "OILSERV LIMITED",
    "description": "Construction of 12-Inch Gas Pipeline that Stretches Out From Honeywell Tin-Can to Amuwo Odofin (Gaslink Phase II Project) Lagos State, including 2Nos crossings by Horizontal Directional Drilling across the Coconut River.",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Dec-08)",
    "pipelineSize": "12-Inch",
    "pipelineTypeLength": "Gas PL (15km)",
    "completionYear": "2008",
    "diameterTokens": [
      "12\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-20",
    "category": "conventional",
    "sn": 20,
    "client": "OILSERV LIMITED",
    "description": "Pipe Lay and Weld for the Construction of Transmission Pipeline from Ukanafun in Akwa Ibom State to Mfamosing in Cross river State for Land, River Crossings, Road Crossings, Seasonal Swamp / Rocky and Hilly Terrains.",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Dec-10)",
    "pipelineSize": "18-inch",
    "pipelineTypeLength": "Gas PL (35.35km)",
    "completionYear": "2010",
    "diameterTokens": [
      "18\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-21",
    "category": "conventional",
    "sn": 21,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "36\" Geregu Gas Supply Pipeline Project: Nigerian Gas Company Limited: Sub Contract for the Welding Works on a part of 36\" gas pipeline (approximately 50km – 4300 joints) of 196km on Gas Supply to Geregu project.",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Oct-09)",
    "pipelineSize": "36-Inch",
    "pipelineTypeLength": "Gas PL (50km)",
    "completionYear": "2009",
    "diameterTokens": [
      "36\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-22",
    "category": "conventional",
    "sn": 22,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "Abeokuta Gas Pipeline: Sub Contract for the Transportation Of 3,100pcs of 24\" diameter line pipes from Tin-Can Island to Abeokuta, Stringing of line pipes along the ROW, welding of line pipes and tie in of welded pipeline sections, Radiography and field works",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Feb-08)",
    "pipelineSize": "24-Inch",
    "pipelineTypeLength": "Gas PL (40km)",
    "completionYear": "2008",
    "diameterTokens": [
      "24\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-23",
    "category": "conventional",
    "sn": 23,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "Installation Gas Plant facilities and welding/fabrication of interconnecting pipework.",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Dec-08)",
    "pipelineSize": "N/a",
    "pipelineTypeLength": "N/A",
    "completionYear": "2008",
    "diameterTokens": [],
    "pipelineTypeTag": null
  },
  {
    "id": "conventional-24",
    "category": "conventional",
    "sn": 24,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "Sub contract for Civil and Foundation works for the Abeokuta Gas plant",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Dec-07)",
    "pipelineSize": "N/A",
    "pipelineTypeLength": "N/A",
    "completionYear": "2007",
    "diameterTokens": [],
    "pipelineTypeTag": null
  },
  {
    "id": "conventional-25",
    "category": "conventional",
    "sn": 25,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "Call off Contract, Geregu Gas Pipeline Project Phase II (NGC Limited). Sub-contract for Road, Rail and Thrust Bored Crossings (2No Rail Crossings and 11No Road Crossings – 36\" diameter pipeline)",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Dec-08)",
    "pipelineSize": "36-Inch",
    "pipelineTypeLength": "Gas PL (1.1km)",
    "completionYear": "2008",
    "diameterTokens": [
      "36\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-26",
    "category": "conventional",
    "sn": 26,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "Rehabilitation/Replacement of corroded swamp sections of the 16\" diameter Atlas Cove – Mossimi Pipeline by the push pull flotation method, flushing of the entire 70km pipeline and tie-in of the replaced sections to the main line (Akute – 3.5km; Arepo – 2k)",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Jun-07)",
    "pipelineSize": "16-Inch",
    "pipelineTypeLength": "Product line (5km)",
    "completionYear": "2007",
    "diameterTokens": [
      "16\""
    ],
    "pipelineTypeTag": "Product Line"
  },
  {
    "id": "conventional-27",
    "category": "conventional",
    "sn": 27,
    "client": "TVONNE NIGERIA LIMITED",
    "description": "Installation of 4No. 18\" Pipeline Road Crossing by Thrust Boring Method at Bonny Island, including construction of Coffer Dam.",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (May-06)",
    "pipelineSize": "18-Inch",
    "pipelineTypeLength": "Gas PL (0.2km)",
    "completionYear": "2006",
    "diameterTokens": [
      "18\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-28",
    "category": "conventional",
    "sn": 28,
    "client": "WILLBROS WEST AFRICA, INC",
    "description": "Procurement and Installation/extraction of Sheet Piles for the Construction of Cofferdam for thrust boring works, including the Thrust Boring of the TSKJ and NLNG Roads on Bonny Island, Thrust Boring Of TSKG Roads",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Sep-05)",
    "pipelineSize": "24-inch",
    "pipelineTypeLength": "Gas PL (0.1km)",
    "completionYear": "2005",
    "diameterTokens": [
      "24\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "conventional-29",
    "category": "conventional",
    "sn": 29,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "Ajaokuta Pipeline Project: Sub Contract for the Stringing of 18inch x 50km line pipes along the ROW, Excavation, Welding of line pipes, Laying and Backfilling of Welded Pipeline for the Dangote – Obajana Cement Factory.",
    "role": "Pipeline Contractor",
    "statusCompletion": "Completed (Jul-06)",
    "pipelineSize": "18-Inch",
    "pipelineTypeLength": "Gas PL (50Km)",
    "completionYear": "2006",
    "diameterTokens": [
      "18\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  }
];

export const THRUST_BORING_RECORDS: PipelineRegisterRecord[] = [
  {
    "id": "thrust-boring-1",
    "category": "thrust-boring",
    "sn": 1,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "Expansion of Escravos-Lagos Gas Pipeline Project-Phase II. Construction, Installation and Testing of 36\" Pipeline Crossings from KP 294+000 to KP 333_300 by Thrust Boring Method under Road Between Lagos and Ogun States. Main Client is NIGERIAN NATIONAL PETROLEUM CORPORATION (NNPC)",
    "role": "Thrust Boring Contractor",
    "statusCompletion": "Completed (Dec-13)",
    "pipelineSize": "36-Inch",
    "pipelineTypeLength": "Gas PL (5.6km)",
    "completionYear": "2013",
    "diameterTokens": [
      "36\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "thrust-boring-2",
    "category": "thrust-boring",
    "sn": 2,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "Expansion of Escravos-Lagos Gas Pipeline Project-Phase I. Construction, Installation and Testing of 30\" Pipeline Segment by Thrust Boring Method under Road Between Warri to Oben for ZAKHEM. Main Client is NIGERIAN GAS COMPANY LIMITED (NGC)",
    "role": "Thrust Boring Contractor",
    "statusCompletion": "Completed (Apr-11)",
    "pipelineSize": "30-Inch",
    "pipelineTypeLength": "Gas PL",
    "completionYear": "2011",
    "diameterTokens": [
      "30\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "thrust-boring-3",
    "category": "thrust-boring",
    "sn": 3,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "Thrust Boring Under Sewerage Line Crossings at Tema in Ghana for the WEST AFRICAN GAS PIPELINE Project",
    "role": "Thrust Boring Contractor",
    "statusCompletion": "Completed (May-09)",
    "pipelineSize": "",
    "pipelineTypeLength": "Gas PL",
    "completionYear": "2009",
    "diameterTokens": [],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "thrust-boring-4",
    "category": "thrust-boring",
    "sn": 4,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "Call off Contract, Geregu Gas Pipeline Project Phase II (NGC Limited). Sub- contract for Road, Rail and Thrust Bored Crossings (2No Rail Crossings and 11No Road Crossings – 36\" diameter pipeline)",
    "role": "Thrust Boring Contractor",
    "statusCompletion": "Completed (Dec-08)",
    "pipelineSize": "36-Inch",
    "pipelineTypeLength": "Gas PL",
    "completionYear": "2008",
    "diameterTokens": [
      "36\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "thrust-boring-5",
    "category": "thrust-boring",
    "sn": 5,
    "client": "TVONNE NIGERIA LIMITED",
    "description": "Installation of 4No. 18\" Pipeline Road Crossing by Thrust Boring Method at Bonny Island, including construction of Coffer Dam.",
    "role": "Thrust Boring Contractor",
    "statusCompletion": "Completed (May-07)",
    "pipelineSize": "18-Inch",
    "pipelineTypeLength": "Gas PL",
    "completionYear": "2007",
    "diameterTokens": [
      "18\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "thrust-boring-6",
    "category": "thrust-boring",
    "sn": 6,
    "client": "WILLBROS WEST AFRICA, INC",
    "description": "Procurement and Installation/extraction of Sheet Piles for the Construction of Cofferdam for thrust boring works, including the Thrust Boring of the TSKJ and NLNG Roads on Bonny Island, Thrust Boring Of TSKG Roads",
    "role": "Thrust Boring Contractor",
    "statusCompletion": "Completed (Sep-06)",
    "pipelineSize": "N/A",
    "pipelineTypeLength": "N/A",
    "completionYear": "2006",
    "diameterTokens": [],
    "pipelineTypeTag": null
  },
  {
    "id": "thrust-boring-7",
    "category": "thrust-boring",
    "sn": 7,
    "client": "INTRINSIC OIL & GAS LIMITED",
    "description": "Thrust Boring of the TSKJ and NLNG Roads on Bonny Island (36\" Crossing)",
    "role": "Thrust Boring Contractor",
    "statusCompletion": "Completed (Sep-06)",
    "pipelineSize": "36-inch",
    "pipelineTypeLength": "Gas PL",
    "completionYear": "2006",
    "diameterTokens": [
      "36\""
    ],
    "pipelineTypeTag": "Gas Pipeline"
  },
  {
    "id": "thrust-boring-8",
    "category": "thrust-boring",
    "sn": 8,
    "client": "WILLBROS WEST AFRICA, INC.",
    "description": "Procurement and Installation/extraction of Sheet Piles for the Construction of Cofferdam for thrust boring works, including the Thrust Boring of the TSKJ and NLNG Roads on Bonny Island, Thrust Boring Of TSKG Roads",
    "role": "Thrust Boring Contractor",
    "statusCompletion": "Completed (Sep-06)",
    "pipelineSize": "N/A",
    "pipelineTypeLength": "N/A",
    "completionYear": "2006",
    "diameterTokens": [],
    "pipelineTypeTag": null
  },
  {
    "id": "thrust-boring-9",
    "category": "thrust-boring",
    "sn": 9,
    "client": "WILLBROS WEST AFRICA, INC.",
    "description": "Installation of Sheet Pile for the 48/32\" Shell Pipe Crossing by Thrust Boring on Bonny Island (Additional 32m)",
    "role": "Thrust Boring Contractor",
    "statusCompletion": "Completed (Oct-06)",
    "pipelineSize": "N/A",
    "pipelineTypeLength": "N/A",
    "completionYear": "2006",
    "diameterTokens": [],
    "pipelineTypeTag": null
  },
  {
    "id": "thrust-boring-10",
    "category": "thrust-boring",
    "sn": 10,
    "client": "WILLBROS WEST AFRICA, INC.",
    "description": "Supply of Sheet Pile for the 48/32\" Shell Pipeline Crossing by Thrust Boring on Bonny Island.",
    "role": "Thrust Boring Contractor",
    "statusCompletion": "Completed (Aug-06)",
    "pipelineSize": "N/A",
    "pipelineTypeLength": "N/A",
    "completionYear": "2006",
    "diameterTokens": [],
    "pipelineTypeTag": null
  },
  {
    "id": "thrust-boring-11",
    "category": "thrust-boring",
    "sn": 11,
    "client": "WILLBROS WEST AFRICA, INC.",
    "description": "Installation of Sheet Pile for the 48/32\" Shell Pipeline Crossing by Thrust Boring on Bonny Island.",
    "role": "Thrust Boring Contractor",
    "statusCompletion": "Completed (Aug-06)",
    "pipelineSize": "N/A",
    "pipelineTypeLength": "N/A",
    "completionYear": "2006",
    "diameterTokens": [],
    "pipelineTypeTag": null
  }
];

export const DREDGING_RECORDS: DredgingRegisterRecord[] = [
  {
    "id": "dredging-1",
    "category": "dredging",
    "sn": 1,
    "client": "MSI AFRICA",
    "description": "Maintenance Dredging and Expansion in Obodo Field (OML–150) to Accommodate Drilling Rig Access to Oil Wells for CONOIL (Continental Oil & Gas) In Delta State",
    "role": "Dredging Contractor",
    "completionDate": "Completed (2018)",
    "completionYear": "2018"
  },
  {
    "id": "dredging-2",
    "category": "dredging",
    "sn": 2,
    "client": "MSI AFRICA",
    "description": "Dredging/Expansion of Ekekhor Slot In Delta State",
    "role": "Dredging Contractor",
    "completionDate": "Completed (2016)",
    "completionYear": "2016"
  },
  {
    "id": "dredging-3",
    "category": "dredging",
    "sn": 3,
    "client": "WEST AFRICAN OILFIELD SERVICES (WAOS)",
    "description": "Dredging of Swamp Locations in Ekokor for Slot Expansion to Accommodate Drilling Rig Access to Oil Wells – OPL 2007 (CON-FTS-SP-04) for CONOIL (Continental Oil & Gas).",
    "role": "Dredging Contractor",
    "completionDate": "Completed (2014)",
    "completionYear": "2014"
  },
  {
    "id": "dredging-4",
    "category": "dredging",
    "sn": 4,
    "client": "KAZTEC ENGINEERING LIMITED",
    "description": "Dredging, Sandwining and Sandfilling of Snake Island, Lagos State for the New Jetty Construction for Addax Petroleum Nigeria Limited.",
    "role": "Dredging Contractor",
    "completionDate": "Completed (2012)",
    "completionYear": "2012"
  },
  {
    "id": "dredging-5",
    "category": "dredging",
    "sn": 5,
    "client": "AZIKEL NIGERIA LIMITED",
    "description": "Dredging, Sandwining and Stockpiling of 200,000m3 of Sharp Sand for AZIKEL Nigeria Limited at Ogbigoro, Bayelsa State.",
    "role": "Dredging Contractor",
    "completionDate": "Completed (2012)",
    "completionYear": "2012"
  },
  {
    "id": "dredging-6",
    "category": "dredging",
    "sn": 6,
    "client": "B+G&S NIGERIA LIMITED",
    "description": "Dredging, Sandwining and Stockpiling of 50,000m3 of Sharp Sand for the DAEWOO/NAOC Life Camp on the Agip Gas Plant Extension Project at Ogbembiri, Bayelsa State. Subcontract from B+G&S Nigeria Limited.",
    "role": "Dredging Contractor",
    "completionDate": "Completed (2012)",
    "completionYear": "2012"
  },
  {
    "id": "dredging-7",
    "category": "dredging",
    "sn": 7,
    "client": "JDP CONSTRUCTION NIGERIA LIMITED",
    "description": "Dredging, Sandwining and Stockpiling of 500,000m3 of Sharp Sand to JDP Construction Nigeria Limited for the Rivers State Government Bridge Project from Woji to Trans Amadi Industrial Layout in Port Harcourt",
    "role": "Dredging Contractor",
    "completionDate": "Completed (2011)",
    "completionYear": "2011"
  },
  {
    "id": "dredging-8",
    "category": "dredging",
    "sn": 8,
    "client": "WEST AFRICAN OILFIELD SERVICES (WAOS)",
    "description": "Dredging of Swamp Locations in OML's 59, 103 & OPL 2007. Contract BEL/WAOS/01/11.",
    "role": "Dredging Contractor",
    "completionDate": "Completed (2011)",
    "completionYear": "2011"
  },
  {
    "id": "dredging-9",
    "category": "dredging",
    "sn": 9,
    "client": "SELTEX OIL & GAS SERVICES NIGERIA LIMITED",
    "description": "Dredging, Sandwining and Supply of 1,000,000m3 of Sharp Sand to Seltex Oil & Gas Services Limited/Raffoul Nigeria Limited for the Rivers State Government Road Project in Woji, Port Harcourt",
    "role": "Dredging Contractor",
    "completionDate": "Completed (2011)",
    "completionYear": "2011"
  },
  {
    "id": "dredging-10",
    "category": "dredging",
    "sn": 10,
    "client": "ZAKHEM CONSTRUCTION NIGERIA LIMITED",
    "description": "Dredging and Sandwinning for Construction of Seaport in Cotonou",
    "role": "Dredging Contractor",
    "completionDate": "Completed (2010)",
    "completionYear": "2010"
  },
  {
    "id": "dredging-11",
    "category": "dredging",
    "sn": 11,
    "client": "AKPOS MARINE LIMITED",
    "description": "Construction of Loading/Landing Jetty at Abuloma, Port Harcourt.",
    "role": "Dredging Contractor",
    "completionDate": "Completed (2010)",
    "completionYear": "2010"
  },
  {
    "id": "dredging-12",
    "category": "dredging",
    "sn": 12,
    "client": "SHELL PETROLEUM DEVELOPMENT COMPANY OF NIGERIA LIMITED",
    "description": "Dredging of Various SPDC locations within the SPDC Eastern and Western Locations",
    "role": "Dredging Contractor",
    "completionDate": "Completed (2010)",
    "completionYear": "2010"
  }
];
