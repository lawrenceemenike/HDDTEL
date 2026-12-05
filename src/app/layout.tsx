import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import { BriefingProvider } from '@/components/BriefingProvider';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import '@/styles/tokens.css';
import '@/styles/globals.css';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FFFFFF',
};

export const metadata: Metadata = {
  title: 'HDDTEL | Specialist EPCI, Pipeline & Horizontal Directional Drilling (HDD) — Nigeria',
  description:
    'HDDTEL (HDD Thailand–Enikkom) — Specialist EPCI contractor delivering Horizontal Directional Drilling (HDD), trenchless river and swamp crossings, pipeline construction, marine dredging, and fabrication across Nigeria.',
  openGraph: {
    title: 'HDDTEL | Subsurface. Subsea. Delivered.',
    description:
      'Specialist EPCI and Horizontal Directional Drilling (HDD) for complex onshore, swamp and offshore environments in Nigeria.',
    type: 'website',
    locale: 'en_NG',
    images: [
      {
        url: '/images/hero-hdd-operation.jpg',
        width: 1600,
        height: 900,
        alt: 'HDDTEL Horizontal Directional Drilling and pipeline engineering operation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HDDTEL | Subsurface. Subsea. Delivered.',
    description:
      'Specialist EPCI and Horizontal Directional Drilling (HDD) for complex onshore, swamp and offshore environments in Nigeria.',
    images: ['/images/hero-hdd-operation.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'HDDTEL (HDD Thailand–Enikkom)',
    description:
      'Specialist EPCI contractor in Horizontal Directional Drilling (HDD), trenchless crossings, pipeline construction, and marine infrastructure in Nigeria.',
    areaServed: 'Nigeria',
    address: [
      {
        '@type': 'PostalAddress',
        addressLocality: 'Lagos',
        addressCountry: 'NG',
      },
      {
        '@type': 'PostalAddress',
        addressLocality: 'Abuja',
        addressCountry: 'NG',
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body id="top">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <BriefingProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </BriefingProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
