/**
 * ENIKKOM Primary Proof Metrics & Verification Register
 *
 * Updated per user approval using figures supplied from the existing
 * enikkom.com website screenshot (500 KM, 10+, 100%, 220+).
 */

export interface ProofMetricRecord {
  id: string;
  /** Published numeric figure */
  provisionalValue: string;
  /** Published label */
  provisionalLabel: string;
  /** Fallback qualitative headline when gated */
  verifiedScopeHeadline: string;
  /** Fallback qualitative descriptor when gated */
  verifiedScopeLabel: string;
  /** Publication approval gate */
  approvedForPublication: boolean;
  /** Internal verification metadata (never rendered publicly) */
  verification: {
    owner: string;
    evidenceRequired: string;
    status: 'Pending confirmation' | 'Approved';
  };
}

export const PROOF_METRICS: ProofMetricRecord[] = [
  {
    id: 'metric-projects-km',
    provisionalValue: '500 KM',
    provisionalLabel: 'Project Completed',
    verifiedScopeHeadline: 'EPCI',
    verifiedScopeLabel: 'Full-Lifecycle Pipeline Delivery',
    approvedForPublication: true,
    verification: {
      owner: 'User-supplied enikkom.com source',
      evidenceRequired: 'Captured from live enikkom.com corporate website.',
      status: 'Approved',
    },
  },
  {
    id: 'metric-equipment',
    provisionalValue: '10+',
    provisionalLabel: 'Specialized Trenchless Equipment',
    verifiedScopeHeadline: 'ONSHORE / SWAMP',
    verifiedScopeLabel: 'Pipeline Infrastructure Execution',
    approvedForPublication: true,
    verification: {
      owner: 'User-supplied enikkom.com source',
      evidenceRequired: 'Captured from live enikkom.com corporate website.',
      status: 'Approved',
    },
  },
  {
    id: 'metric-customers',
    provisionalValue: '100%',
    provisionalLabel: 'Satisfied Customers',
    verifiedScopeHeadline: 'MAXI-RIG HDD',
    verifiedScopeLabel: 'Long-Reach Trenchless Crossings',
    approvedForPublication: true,
    verification: {
      owner: 'User-supplied enikkom.com source',
      evidenceRequired: 'Captured from live enikkom.com corporate website.',
      status: 'Approved',
    },
  },
  {
    id: 'metric-team',
    provisionalValue: '220+',
    provisionalLabel: 'Team Members',
    verifiedScopeHeadline: 'HEAVY FLEET',
    verifiedScopeLabel: 'Specialized Trenchless Spreads',
    approvedForPublication: true,
    verification: {
      owner: 'User-supplied enikkom.com source',
      evidenceRequired: 'Captured from live enikkom.com corporate website.',
      status: 'Approved',
    },
  },
];
