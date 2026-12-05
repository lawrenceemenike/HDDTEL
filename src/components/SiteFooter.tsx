'use client';

import Link from 'next/link';
import { FOOTER_CONTENT } from '@/content/homepage';
import { EnikkomLogo } from './EnikkomLogo';
import { useBriefing } from './BriefingProvider';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  const { openBriefing } = useBriefing();

  return (
    <footer className={`${styles.footer} dark-surface`}>
      <div className="container">
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <Link href="/" aria-label="HDDTEL homepage">
              <EnikkomLogo variant="dark" className={styles.logo} />
            </Link>
            <p className={styles.descriptor}>{FOOTER_CONTENT.descriptor}</p>
          </div>

          <div className={styles.linkCol}>
            <h2 className={styles.colHeading}>CAPABILITIES</h2>
            <ul className={styles.linkList}>
              {FOOTER_CONTENT.capabilitiesLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linkCol}>
            <h2 className={styles.colHeading}>COMPANY &amp; RECORD</h2>
            <ul className={styles.linkList}>
              {FOOTER_CONTENT.trackRecordLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linkCol}>
            <h2 className={styles.colHeading}>HSEQ &amp; TENDERS</h2>
            <ul className={styles.linkList}>
              {FOOTER_CONTENT.hseqActions.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    className={styles.linkButton}
                    onClick={() => openBriefing(item.scope)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linkCol}>
            <h2 className={styles.colHeading}>OPERATIONS</h2>
            <ul className={styles.locationList}>
              {FOOTER_CONTENT.operationsLocations.map((loc) => (
                <li key={loc.city} className={styles.locationItem}>
                  <span className={styles.locationMarker} aria-hidden="true" />
                  <span className={styles.locationText}>
                    <strong className={styles.locationCity}>{loc.city}:</strong>{' '}
                    {loc.address}
                  </span>
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${FOOTER_CONTENT.enquiryEmail}`}
              className={styles.footerEmail}
            >
              {FOOTER_CONTENT.enquiryEmail}
            </a>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>{FOOTER_CONTENT.copyright}</p>
          <div className={styles.bottomActions}>
            <a href="#top" className={styles.bottomLink}>
              Back to Top
            </a>
            <span className={styles.bottomDivider} aria-hidden="true" />
            <button
              type="button"
              className={styles.bottomButton}
              onClick={() => openBriefing('Tender & Bid Pre-Qualification')}
            >
              Initiate Technical Enquiry
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
