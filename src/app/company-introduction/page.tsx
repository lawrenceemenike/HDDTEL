import type { Metadata } from 'next';
import { CompanyHero } from '@/components/company/CompanyHero';
import { CompanyMetrics } from '@/components/company/CompanyMetrics';
import { CompanyOverviewAndGroup } from '@/components/company/CompanyOverviewAndGroup';
import { EvolutionTimeline } from '@/components/company/EvolutionTimeline';
import { MissionVisionValues } from '@/components/company/MissionVisionValues';
import { BusinessesAndCapabilities } from '@/components/company/BusinessesAndCapabilities';
import { TrackRecordBand } from '@/components/company/TrackRecordBand';
import { OfficesFacilitiesTable } from '@/components/company/OfficesFacilitiesTable';
import { WhyHddtelCTA } from '@/components/company/WhyHddtelCTA';

export const metadata: Metadata = {
  title: 'Company Introduction | HDDTEL (HDD Thailand–Enikkom) — Nigeria',
  description:
    'Corporate profile of HDDTEL (HDD Thailand–Enikkom) and the Enikkom Group: 1995 foundation, Mission, Vision and Core Values, ECL & HDDThailand–Enikkom businesses, capabilities, track record, and Nigerian operations bases.',
  openGraph: {
    title: 'Company Introduction | HDDTEL (HDD Thailand–Enikkom)',
    description:
      'Leading EPCI contractor for pipeline infrastructure and Horizontal Directional Drilling (HDD) across onshore, swamp, and offshore environments in Nigeria.',
    type: 'website',
    locale: 'en_NG',
    images: [
      {
        url: '/images/hero-hdd-operation.jpg',
        width: 1600,
        height: 900,
        alt: 'HDDTEL Horizontal Directional Drilling and pipeline construction operations',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Company Introduction | HDDTEL',
    description:
      'Corporate profile, Mission, Vision, Core Values, HDD track record, and operational bases in Nigeria.',
    images: ['/images/hero-hdd-operation.jpg'],
  },
};

export default function CompanyIntroductionPage() {
  return (
    <main id="main-content">
      <CompanyHero />
      <CompanyMetrics />
      <CompanyOverviewAndGroup />
      <EvolutionTimeline />
      <MissionVisionValues />
      <BusinessesAndCapabilities />
      <TrackRecordBand />
      <OfficesFacilitiesTable />
      <WhyHddtelCTA />
    </main>
  );
}
