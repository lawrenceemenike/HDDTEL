/**
 * ENIKKOM / HDDTEL Management Team (`/management-team`) Data Register
 *
 * Biographies, names, nationalities, and designations are preserved verbatim
 * from the supplied corporate profile and live `enikkom.com/management-team/` source.
 *
 * Validation notes (Section 7 of build brief):
 * - Engr. Edward Amene: official spelling preserved.
 * - Engr. Saleem Ahmad Khan: heading uses "Saleem Ahmad Khan" while body bio uses
 *   "Saleem Ahmed Khan" and references CTO role at "HDDTEC". Flagged for confirmation.
 * - Executive & board positions retained as supplied pending management approval.
 */

export interface LeaderProfile {
  id: string;
  name: string;
  designation: string;
  initials: string;
  portraitSrc?: string;
  portraitAlt: string;
  leadParagraph: string;
  additionalParagraphs: string[];
  bulletPoints?: string[];
  postBulletParagraphs?: string[];
  validationNote?: string;
}

export const MANAGEMENT_HERO_CONTENT = {
  breadcrumbParent: 'ABOUT US',
  breadcrumbParentHref: '/company-introduction',
  breadcrumbCurrent: 'MANAGEMENT TEAM',
  headlineTop: 'MANAGEMENT',
  headlineAccent: 'TEAM',
  supportingCopy:
    'Leadership across engineering, operations and business transformation.',
};

export const CEO_PROFILE: LeaderProfile = {
  id: 'ceo-edward-amene',
  name: 'ENGR. EDWARD AMENE',
  designation: 'CHIEF EXECUTIVE OFFICER (NIGERIAN)',
  initials: 'EA',
  portraitSrc: '/images/leadership/edward-amene.png',
  portraitAlt: 'Portrait of Engr. Edward Amene, Chief Executive Officer',
  leadParagraph:
    'Edward Amene is a Mechanical Engineering graduate from the University of Nigeria, Nsukka, with over 37 years of extensive experience in pipeline construction and infrastructure development. He spent 14 years as a Project Engineer with Shell Petroleum Development Company (SPDC), where he honed his technical expertise and leadership in executing complex pipeline projects.',
  additionalParagraphs: [
    'In 1995, Edward founded Enikkom Group, a pioneering force in Nigeria’s pipeline sector, and has since driven the adoption of advanced trenchless technologies, including Horizontal Directional Drilling (HDD) and Thrust Boring, transforming the approach to pipeline installation and minimizing environmental disruption. Under his leadership, Enikkom Group has delivered numerous high-profile onshore and offshore projects, earning a reputation for technical excellence, innovation, and reliability.',
    'Edward’s career reflects a unique blend of hands-on engineering, strategic vision, and entrepreneurial leadership, positioning him as a respected authority in Nigeria’s oil and gas infrastructure industry. His contributions have not only advanced pipeline construction practices but also shaped the growth and modernization of the sector.',
  ],
};

export const EXECUTIVE_LEADERS: LeaderProfile[] = [
  {
    id: 'exec-saleem-khan',
    name: 'ENGR. SALEEM AHMAD KHAN',
    designation: 'CHIEF TECHNICAL OFFICER (PAKISTANI)',
    initials: 'SK',
    portraitSrc: '/images/leadership/saleem-ahmad-khan.png',
    portraitAlt: 'Portrait of Engr. Saleem Ahmad Khan, Chief Technical Officer',
    leadParagraph:
      'Saleem Ahmed Khan is a highly accomplished mechanical engineer from Pakistan with over 30 years of experience in pipeline construction, Horizontal Directional Drilling (HDD), heavy mechanical equipment operations, and oil & gas infrastructure development. He holds a Bachelor’s degree in Mechanical Engineering from NED Karachi and a Diploma in Mechanical Engineering from the Swedish Institute, combining strong technical foundations with international training.',
    additionalParagraphs: [
      'Saleem has contributed to major projects with Marathon Construction Company Pvt. Ltd., Zakhem Construction Nigeria Ltd., and Business Supply & Technology, successfully leading complex HDD crossings, hot tapping operations, gas pipeline expansions, and oil & gas infrastructure projects for global clients including NNPC, Chevron, BP, Eni Pakistan, and SSGC across Nigeria, Pakistan, and beyond.',
      'He currently serves as Chief Technical Officer (CTO) at HDDTEC, bringing his extensive experience to lead the company’s technological strategy, project execution, and innovation in trenchless pipeline solutions. Saleem’s expertise spans project management, quality control, site inspections, and cost control, ensuring projects are delivered efficiently, safely, and to the highest standards. Renowned for his leadership, technical proficiency, and strategic vision, he continues to drive operational excellence, mentor engineering teams, and advance HDD and pipeline technologies.',
    ],
    validationNote:
      'Verify spelling "Saleem Ahmad Khan" (heading) vs "Saleem Ahmed Khan" (bio) and "HDDTEC" entity designation.',
  },
  {
    id: 'exec-francis-anatogu',
    name: 'MR. FRANCIS ANATOGU',
    designation: 'CHIEF GROWTH AND TRANSFORMATION OFFICER (NIGERIAN)',
    initials: 'FA',
    portraitSrc: '/images/leadership/francis-anatogu.png',
    portraitAlt:
      'Portrait of Mr. Francis Anatogu, Chief Growth and Transformation Officer',
    leadParagraph:
      'Francis is a seasoned business executive with 30 years of experience delivering strategic, operational, and organisational change across the oil and gas, infrastructure, and consulting sectors in Africa and Europe. As Chief Growth and Transformation Officer, he leads the company’s enterprise-wide transformation and growth agenda — integrating strategy, digitalisation, and change management to strengthen competitiveness and resilience, while advancing the company’s market and societal positioning and developing new ventures and business models for sustainable growth.',
    additionalParagraphs: [
      'He has led transformation and operational excellence programmes across the oil and gas value chain — upstream, downstream, and oilfield services — as well as in the telecommunications sector, aligning strategy, systems, and people to deliver safe, efficient, and predictable performance. Francis previously worked at Shell, Accenture, and Deloitte, leading major engineering, operations readiness, and cost-reduction initiatives, and served as Executive Secretary of Nigeria’s National AfCFTA Committee. He holds an MBA from the University of Cambridge Judge Business School and a Bachelor of Engineering in Mechanical Engineering from the University of Nigeria.',
    ],
  },
  {
    id: 'exec-adekunle-adewole',
    name: 'ADEKUNLE ADEWOLE, PhD.',
    designation: 'CHIEF OPERATIONS & STRATEGY OFFICER (NIGERIAN)',
    initials: 'AA',
    portraitSrc: '/images/leadership/adekunle-adewole.png',
    portraitAlt:
      'Portrait of Adekunle Adewole, PhD., Chief Operations and Strategy Officer',
    leadParagraph:
      'Adekunle holds a PhD degree in Business Administration (Strategic Management) with research focus on strategy execution and a post-doctoral diploma in organisational leadership from The University of Oxford, United Kingdom.',
    additionalParagraphs: [
      "He also holds a master’s in business law, a Certificate in Global Management from The Institute Européen d'Administration des Affaires (INSEAD), Fontainebleau, France and a certificate in Project Management from the University of Adelaide, Australia. He is a visionary financial and management executive with over 30 years of multi-sector experiences, 9 of which has been in the C-Suite, spanning banking, corporate & structured finance, credit collections, advisory, aviation, and management consultancy.",
      'He has a proven track record of leading transformational initiatives and driving inclusive growth through innovative solutions. Adept at board-level governance, strategic partnerships, and sustainable development finance, Kunle has been severally recognized for unlocking value across public and private sectors, with a deep commitment to institutional resilience and socioeconomic impact.',
      'Prior to joining The Enikkom Group, Kunle was the CEO of Livingtrust Mortgage Bank Plc, leading the institution to national reckoning and improving stakeholders’ values. Kunle is a fellow of the Chartered Institute of Administrators and an Honorary Senior Member of the Chartered Institute of Bankers. Kunle’s hobbies are reading and discoveries. He is a member of the Manchester plane spotting club, the Ikoyi Club 1938 and the Country Club, Ikeja.',
    ],
  },
  {
    id: 'exec-uzoma-nwagboso',
    name: 'UZOMA NWAGBOSO',
    designation: 'CHIEF FINANCIAL OFFICER (NIGERIAN)',
    initials: 'UN',
    portraitSrc: '/images/leadership/uzoma-nwagboso.jpg',
    portraitAlt: 'Portrait of Uzoma Nwagboso, Chief Financial Officer',
    leadParagraph:
      'Uzoma Nwagboso (Uzo) is a versatile and results-driven Senior Strategic Finance & Energy Executive with over 25 years of experience spanning Corporate Banking, Sustainable Energy Finance, and Oil & Gas Project Management. Combining a technical foundation in Engineering with specialized Finance expertise, he offers a unique ability to bridge the gap between complex engineering operations and strategic financial stewardship.',
    additionalParagraphs: [
      'With core competencies in Strategic Finance and Energy Infrastructure, he has a proven track record of managing project finance portfolios exceeding $750M, spearheading massive digital transformations (SAP S/4HANA, SAGE), and delivering significant cost savings through business process optimization. His expertise lies in navigating the financial complexities of the Nigerian energy landscape, including Enterprise Risk Management, EPC Project Finance, LNG production, and International Trade Finance.',
      'A registered engineer (COREN), he holds a B.Eng. in Mechanical Engineering and both an MBA and MSc in Finance and Banking. His global perspective is furthered by executive education at Harvard Business School, where he completed the Finance for Senior Executives program.',
    ],
  },
  {
    id: 'exec-chibuike-nwachukwu',
    name: 'MR. CHIBUIKE NWACHUKWU',
    designation: 'EXECUTIVE DIRECTOR (NIGERIAN)',
    initials: 'CN',
    portraitSrc: '/images/leadership/chibuike-nwachukwu.png',
    portraitAlt: 'Portrait of Mr. Chibuike Nwachukwu, Executive Director',
    leadParagraph:
      'Chibuike John Nwachukwu is a seasoned Nigerian administrator with over 23 years of experience in organizational management, including 15 years as Managing Director of Enikkom Group Limited. He holds an MSc in Peace & Conflict Studies and dual bachelor’s degrees in Mathematics and Peace & Conflict Studies, equipping him with strong analytical, strategic, and problem-solving skills.',
    additionalParagraphs: [
      'Chibuike has extensive expertise in administrative leadership across both local and international organizations, where he has consistently driven operational efficiency, strategic planning, and organizational excellence. At Enikkom Group, he has been instrumental in shaping company policies, streamlining processes, and fostering a culture of accountability and high performance.',
      'Renowned for his ability to align business objectives with effective management practices, Chibuike combines deep organizational insight with a forward-looking vision, ensuring sustainable growth, operational resilience, and excellence in all aspects of corporate administration.',
    ],
  },
  {
    id: 'exec-teddy-allen',
    name: 'TEDDY ALLEN',
    designation: 'GENERAL MANAGER, DRILLING (AMERICAN)',
    initials: 'TA',
    portraitSrc: '/images/leadership/teddy-allen.png',
    portraitAlt: 'Portrait of Teddy Allen, General Manager, Drilling',
    leadParagraph:
      'Teddy Allen is an accomplished American drilling professional with over 38 years of global experience in directional drilling, trenchless technology, and pipeline installation, spanning a wide range of geological formations including swamps, sands, silts, shales, clay, limestone, and granite terrains. He has successfully led complex HDD and Direct Pipe operations across North America, Africa, the Middle East, and Southeast Asia, consistently delivering technically challenging projects with precision, safety, and environmental responsibility.',
    additionalParagraphs: [
      'Throughout his career, Teddy has worked extensively with rig types such as jack-ups, platforms, semi-submersibles, land-based directional drilling rigs, and custom HDD spreads, gaining deep operational insight into rig setup, tooling configuration, and bore planning optimization. He is also highly trained in Direct Pipe procedures and the use of advanced trenchless drilling technologies for major river, highway, and creek crossings.',
      'Teddy’s expertise covers the full HDD project lifecycle, including:',
    ],
    bulletPoints: [
      'Feasibility and geotechnical assessments for crossing design.',
      'Pilot hole drilling, reaming, and product pullback under varied ground conditions.',
      'Mud engineering and fluid management, optimizing viscosity, rheology, and recycling efficiency.',
      'Drilling tools and downhole assemblies, including PDC, tricone bits, mud motors, and steering systems.',
      'Use of advanced steering and tracking systems such as ParaTrack, Gyro, and wireline tools for accurate bore navigation.',
      'Pipe stress analysis, bore profile optimization, and safe pullback execution.',
      'Crew training, HSE supervision, and compliance with international trenchless construction standards.',
    ],
    postBulletParagraphs: [
      'As General Manager, Drilling, Teddy oversees drilling operations and project execution, ensuring that all HDD and pipeline installation activities align with the company’s strategic objectives, QHSE standards, and client specifications. He plays a critical role in project planning, resource allocation, risk assessment, and performance management, providing leadership that bridges field operations with corporate oversight.',
      'Teddy is known for his hands-on management style, technical depth, and ability to mentor multinational teams. His strong background in fluids management, downhole survey systems, and rig performance optimization has helped improve operational efficiency and reduce non-productive time across multiple projects.',
      'Over the years, he has contributed to the successful completion of several major HDD crossings, including long-distance bores under river channels, creeks, and wetlands for oil and gas pipelines, water transmission lines, and fiber optic installations. His knowledge of drilling fluid recycling systems, borehole stability, and environmental protection measures makes him a trusted expert in sustainable and safe trenchless operations.',
      'Teddy continues to champion innovation in HDD technologies, adopting best practices in digital bore planning, telemetry, and data-driven drilling performance analytics. His commitment to safety, quality, and team development underpins his reputation as a leader in directional drilling and pipeline construction management.',
    ],
  },
  {
    id: 'exec-idigbor-emeka',
    name: 'IDIGBOR EMEKA, FCA',
    designation: 'CHIEF ACCOUNTANT (NIGERIAN)',
    initials: 'IE',
    portraitSrc: '/images/leadership/idigbor-emeka.png',
    portraitAlt: 'Portrait of Idigbor Emeka, FCA, Chief Accountant',
    leadParagraph:
      'Emeka Idigbor, FCA, is a seasoned finance professional with over 20 years of experience in financial strategy, control, and management accounting. A Fellow of the Institute of Chartered Accountants of Nigeria, he excels in analyzing financial data to guide business strategy and enhance profitability.',
    additionalParagraphs: [
      'Recognized for leadership, team management, and capacity building, Emeka has a proven record at UAC Restaurants Limited in Financial Control, Budget Management, Investment Analysis, Inventory Management, and Risk Management, consistently improving operational efficiency and driving revenue growth.',
      'He played a key role in returning UACR to profit in 2013 by reconciling and cleansing the books, and has extensive ERP expertise, serving as Subject Matter Expert (R2R CO) in SAP S/4HANA (2022) and contributing to the initial SAP implementation (2015). He also designed the accounting processes still in use and established operational processes as the pioneering Treasury Manager post-Joint Venture in 2012.',
      'Holding an MBA in Management from Delta State University and proficient in SAP, Pastel, and Sage, Emeka brings comprehensive finance expertise, from Logistics Supervisor to Management Accountant. He excels in research, reporting, project leadership, control system implementation, and staff mentoring, making him a highly valuable financial leader for any organization.',
      'He joined HDD Thailand Enikkom Limited as Chief Accountant, where he leverages his expertise to strengthen financial systems, compliance, and strategic decision-making.',
    ],
  },
];

export const NON_EXECUTIVE_DIRECTORS: LeaderProfile[] = [
  {
    id: 'ned-biodun-adefila',
    name: 'BIODUN ADEFILA',
    designation: 'NON-EXECUTIVE DIRECTOR',
    initials: 'BA',
    portraitSrc: '/images/leadership/biodun-adefila.jpg',
    portraitAlt: 'Portrait of Biodun Adefila, Non-Executive Director',
    leadParagraph:
      'Biodun Adefila is an accomplished Advertising Business Leader with extensive experience in Brand Management, Strategy, and Creative Solutions across diverse industries. With a career path that spans from field research and planning to brand management and relationship management, she possesses a deep understanding of market dynamics, particularly in the Sub-Saharan African region. She currently serves as the Managing Director of Spice360, a leading marketing communications agency in Nigeria. Previously, she served as Chief Operating Officer of SO&U Limited, one of the leading advertising agencies in Nigeria between 2019–2023.',
    additionalParagraphs: [
      "Biodun's career evolution equipped her with the skills to identify market segments, expand consumer understanding, and create effective brand communication strategies. Her expertise in areas such as market analysis, business development, and brand communication enabled her to drive growth and transformation for a wide range of clients, including multinational corporations, financial institutions, government entities, and non-profit organizations. Biodun holds an MBA from the University of Liverpool and an Advanced Management Programme certificate from the Lagos Business School. She also served on the board of the Association of Advertising Agencies of Nigeria (AAAN).",
      'Throughout her career of over two decades, Biodun worked with renowned brands such as Guinness Nigeria, GTBank, Access Bank, WAPIC Insurance, OLX, ExxonMobil, and Unilever, among others. Her portfolio includes successful campaigns and projects that have helped these brands increase market share, enhance visibility, and drive strategic growth in competitive markets. Biodun was awarded the Outstanding Advertising Personality of the Year by Marketing Edge (2020) as well as Top 50 Most Influential Women in Marketing Communications by Brand Communicator (2023). Biodun brings on board extensive experience spanning almost one decade in the C-suite.',
    ],
  },
  {
    id: 'ned-ken-james',
    name: 'KEN JAMES',
    designation: 'NON-EXECUTIVE DIRECTOR',
    initials: 'KJ',
    portraitSrc: '/images/leadership/ken-james.png',
    portraitAlt: 'Portrait of Ken James, Non-Executive Director',
    leadParagraph:
      'Ken James is a seasoned business leader with over 40 years of extensive experience spanning oil and gas developments, marine services, infrastructure projects, procurement, and construction across Nigeria and West Africa. His career reflects a rare combination of operational expertise, executive leadership, and strategic vision, making him a trusted advisor and board member in the energy and infrastructure sectors.',
    additionalParagraphs: [
      'Ken has held senior executive and board-level positions in multiple companies, including serving as CEO of MSI Africa Development Company, a provider of field development and construction services to the Nigerian oil and gas industry. He also led Ryford Management Nigeria, overseeing marketing, bidding, planning, and execution of oil and gas development projects, and was CEO of TCO Marine, where he directed fabrication, offshore construction, and pipeline rehabilitation projects across West Africa.',
      'His earlier career included senior management roles as Managing Director and Divisional Manager for international contractors executing large-scale EPC projects in Nigeria. He successfully managed complex operations including swamp and land pipeline construction, flowline installations, dredging, pipe coating, station construction, fabrication, and marine logistics, often under demanding conditions and with close engagement of host communities.',
      'Over the course of his career, Ken has developed a reputation for building strong partnerships with International Oil Companies, Nigerian Independents, regulators, and host communities. He has played a leading role in structuring and delivering integrated field development solutions, mobilizing complex projects, and ensuring operational, contractual, and financial discipline at scale. Ken brings to the Enikkom Board a wealth of strategic, technical, and commercial experience, combined with a deep understanding of Nigeria’s upstream and midstream landscape.',
    ],
  },
];

export const MANAGEMENT_CTA_CONTENT = {
  headline: 'DISCUSS AN ENGINEERING REQUIREMENT.',
  ctaLabel: 'INITIATE A PROJECT DISCUSSION',
  inquiryScope: 'Corporate & Technical Briefing',
};
