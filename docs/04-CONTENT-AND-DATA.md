# 04 — Content, Data and Verification Register

## Non-negotiable rule

The website is data-led, so **data accuracy is a design requirement**. The development team must not turn visual reference numbers into public factual claims without evidence.

Every metric or project field must be linked internally to a source document, owner and approval status. Keep a content data model (e.g. `src/content/siteData.ts`) and comments/metadata for source and verification. Do not expose internal source notes to website visitors.

## Provisional company metrics

| Field | Reference value | Public status | Evidence required |
|---|---:|---|---|
| Operational experience | 25+ years | Pending confirmation | Incorporation/operating history and definition of which entity's experience is counted |
| Pipeline infrastructure delivered | 500+ km | Pending confirmation | Completion certificates, project logs or approved company statement; ensure no double counting |
| Longest single HDD crossing | 3.1 km | Pending confirmation | Project completion report, alignment/survey data and approved record description |
| Specialized trenchless equipment | 9+ units | Pending confirmation | Current equipment register; clarify owned, leased, available and operational categories |

Do not add `100% project delivery`, `0 LTI`, `>98% HSEQ compliance`, `15+ projects`, `5+ states` or any similar numbers from exploratory mockups. Those values were illustrative and are not approved facts.

## Provisional project dossier records

The following are candidate records visible in prior company material and the selected design reference. Treat every value as unapproved until checked against the source project file.

```ts
export type ProjectDossier = {
  id: string;
  title: string;
  lengthMetres?: number;
  diameter?: string;
  environment: string;
  methodOrScope: string;
  status: 'Delivered' | 'In progress' | 'Pending verification';
  image: string;
  imageAlt: string;
  sourceDocument?: string;
  approvedForPublication: boolean;
};
```

Candidate entries:

| ID | Candidate project | Candidate length | Other candidate details |
|---|---|---:|---|
| P-001 | Arepo Swamp Crossing | 3,100 m | 16 inch; swamp; HDD crossing (EPCI) |
| P-002 | Escravos River Crossing | 2,780 m | 12 inch + 2 inch bundle; river; HDD crossing (EPCI) |
| P-003 | Agbor Road Crossing | 1,900 m | 36 inch; road corridor; HDD crossing |

Require confirmation of exact project name, route, diameter, measurement, scope, client disclosure, delivery status and image rights. If the data is not confirmed, omit the field or mark the item unpublished in the data source. Do not show a fictional project or status to fill layout space.

## Capability taxonomy

Use the following six labels as the starting taxonomy:

1. HDD & Trenchless Crossings
2. Onshore & Offshore Pipeline Construction / EPCI
3. Geotechnical Survey & Subsurface Mapping
4. Marine Dredging & Piling
5. Fabrication & Facilities
6. Heavy Equipment & Maxi-Rig Leasing

Confirm exact naming and whether each activity is delivered directly by Enikkom, a subsidiary, joint venture or partner. Avoid implying a delivery model that is not true.

## Client and partner names

Names visible in reference material:
- Oando
- Saipem

Before publishing logos or implying current/former client status, obtain:
- Relationship confirmation (client, EPC partner, consortium, vendor or other).
- Permission/logo usage basis.
- Correct logo asset and brand usage guidance.
- Confirmation that the relationship may be publicly disclosed.

If not approved, use a neutral text label such as `SELECTED INDUSTRY EXPERIENCE` and omit the logos/names.

## Group entity names

Potential entities from the reference:
- Enikkom Construction Limited
- HDD Thailand–Enikkom Limited
- Pipeline Infrastructure Enikkom JV Ltd
- Enikkom Investment Services Nigeria Limited
- HDD Thailand International

Confirm legal spelling, current status, ownership/relationship and public disclosure permission. If the relationship is complex, use an approved group-structure statement.

## Claim writing rules

Prefer:
- Specific scope and environment.
- Measurable length/diameter when documented.
- Delivery role and methodology.
- Project status and completion evidence.

Avoid:
- “Leading”, “number one”, “world-class”, “best-in-class” without external substantiation.
- “Record-breaking” unless the record claim is defined and verified.
- Absolute safety/environment claims.
- Unverified ISO references or HSEQ certifications.
- Client logos used as decoration without relationship confirmation.

## Recommended approval register

Create a simple source register before launch:

| Claim/asset | Internal owner | Evidence/source | Approved by | Status |
|---|---|---|---|---|
| Years of experience | Company management | Incorporation/operating records | Authorised director | Pending |
| Pipeline km | Operations | Completion register | Authorised director | Pending |
| HDD crossing record | Project/engineering | Project completion file | Technical director | Pending |
| Fleet count | Equipment manager | Current fleet register | Operations director | Pending |
| Project dossiers | Project managers | Completion documents | Client/management as needed | Pending |
| Partner logos | Business development/legal | Relationship and logo permission | Authorised approver | Pending |
| Group entities | Company secretary | Corporate records | Authorised director | Pending |
