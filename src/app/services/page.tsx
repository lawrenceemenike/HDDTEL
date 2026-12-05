import type { Metadata } from 'next';
import { ServicesHero } from '@/components/services/ServicesHero';
import { ServicesMetrics } from '@/components/services/ServicesMetrics';
import { ServicesGrid } from '@/components/services/ServicesGrid';
import { ProvenExecutionStrip } from '@/components/services/ProvenExecutionStrip';
import { ProjectEnquiryBand } from '@/components/services/ProjectEnquiryBand';

export const metadata: Metadata = {
  title: 'Engineering Services | HDDTEL — HDD, Pipeline Construction & EPCI Nigeria',
  description:
    'HDDTEL (HDD Thailand–Enikkom) specialist EPCI engineering services: Horizontal Directional Drilling (HDD), onshore and offshore pipeline construction, steel fabrication, production facilities, marine dredging, and civil works.',
  openGraph: {
    title: 'HDDTEL Engineering Services | Complex Terrain. Integrated Delivery.',
    description:
      'Specialist EPCI, pipeline infrastructure, and trenchless HDD solutions across onshore, swamp, and offshore environments in Nigeria.',
    type: 'website',
    locale: 'en_NG',
    images: [
      {
        url: '/images/hero-hdd-operation.jpg',
        width: 1600,
        height: 900,
        alt: 'HDDTEL Horizontal Directional Drilling and pipeline engineering services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HDDTEL Engineering Services | Complex Terrain.',
    description:
      'Specialist EPCI, pipeline construction, steel fabrication, marine dredging, and trenchless HDD solutions.',
    images: ['/images/hero-hdd-operation.jpg'],
  },
};

export default function ServicesPage() {
  return (
    <main id="main-content">
      <ServicesHero />
      <ServicesMetrics />
      <ServicesGrid />
      <ProvenExecutionStrip />
      <ProjectEnquiryBand />
    </main>
  );
}
