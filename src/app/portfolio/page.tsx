import type { Metadata } from 'next';
import { PortfolioHero } from '@/components/portfolio/PortfolioHero';
import { PortfolioInteractiveShell } from '@/components/portfolio/PortfolioInteractiveShell';
import { DeliveryEnvironmentsBand } from '@/components/portfolio/DeliveryEnvironmentsBand';
import { PortfolioCtaBand } from '@/components/portfolio/PortfolioCtaBand';

export const metadata: Metadata = {
  title: 'Projects & Portfolio | HDDTEL (HDD Thailand–Enikkom) — Nigeria',
  description:
    'Completed pipeline, Horizontal Directional Drilling (HDD), thrust boring, and dredging project portfolio and searchable 78-record historical execution register for HDDTEL (HDD Thailand–Enikkom) across Nigeria.',
  openGraph: {
    title: 'Projects & Portfolio | HDDTEL (HDD Thailand–Enikkom)',
    description:
      'Engineering delivered and proven in the field: selected pipeline and HDD highlights plus the searchable 78-record project register.',
    type: 'website',
    locale: 'en_NG',
    images: [
      {
        url: '/images/portfolio/utorogu-ups-oml34.png',
        width: 1024,
        height: 656,
        alt: 'HDDTEL completed HDD and pipeline construction operations in Nigeria',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects & Portfolio | HDDTEL',
    description:
      'Completed HDD, pipeline, thrust boring, and dredging project register and selected highlights for HDDTEL across Nigeria.',
    images: ['/images/portfolio/utorogu-ups-oml34.png'],
  },
};

export default function PortfolioPage() {
  return (
    <main id="main-content">
      <PortfolioHero />
      <PortfolioInteractiveShell />
      <DeliveryEnvironmentsBand />
      <PortfolioCtaBand />
    </main>
  );
}
