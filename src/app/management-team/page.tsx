import type { Metadata } from 'next';
import {
  EXECUTIVE_LEADERS,
  NON_EXECUTIVE_DIRECTORS,
} from '@/content/managementTeam';
import { ManagementHero } from '@/components/management/ManagementHero';
import { CeoSpotlight } from '@/components/management/CeoSpotlight';
import { LeadershipDirectory } from '@/components/management/LeadershipDirectory';
import { ManagementCtaBand } from '@/components/management/ManagementCtaBand';

export const metadata: Metadata = {
  title: 'Management Team | HDDTEL (HDD Thailand–Enikkom) — Nigeria',
  description:
    'Executive, operational, and non-executive leadership of HDDTEL (HDD Thailand–Enikkom) and the Enikkom Group across engineering, HDD drilling, finance, strategy, and corporate governance.',
  openGraph: {
    title: 'Management Team | HDDTEL (HDD Thailand–Enikkom)',
    description:
      'Leadership across engineering, operations, and business transformation at HDDTEL (HDD Thailand–Enikkom).',
    type: 'website',
    locale: 'en_NG',
    images: [
      {
        url: '/images/hero-hdd-operation.jpg',
        width: 1600,
        height: 900,
        alt: 'HDDTEL executive leadership and pipeline engineering operations',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Management Team | HDDTEL',
    description:
      'Leadership across engineering, operations, and business transformation at HDDTEL (HDD Thailand–Enikkom).',
    images: ['/images/hero-hdd-operation.jpg'],
  },
};

export default function ManagementTeamPage() {
  return (
    <main id="main-content">
      <ManagementHero />
      <CeoSpotlight />
      <LeadershipDirectory
        id="executive-leadership"
        heading="EXECUTIVE & OPERATIONAL LEADERSHIP"
        profiles={EXECUTIVE_LEADERS}
        surface="white"
      />
      <LeadershipDirectory
        id="non-executive-directors"
        heading="NON-EXECUTIVE DIRECTORS"
        profiles={NON_EXECUTIVE_DIRECTORS}
        surface="paper"
      />
      <ManagementCtaBand />
    </main>
  );
}
