'use client';

import { PORTFOLIO_CTA_CONTENT } from '@/content/portfolio';
import { ArrowUpRightIcon } from '@/components/CapabilityIcons';
import { useBriefing } from '@/components/BriefingProvider';
import styles from './PortfolioCtaBand.module.css';

export function PortfolioCtaBand() {
  const { openBriefing } = useBriefing();

  return (
    <section
      className={styles.section}
      aria-labelledby="portfolio-cta-heading"
    >
      <div className="container">
        <div className={styles.layout}>
          <h2 id="portfolio-cta-heading" className={styles.headline}>
            {PORTFOLIO_CTA_CONTENT.headline}
          </h2>

          <p className={styles.supportingCopy}>
            {PORTFOLIO_CTA_CONTENT.supportingCopy}
          </p>

          <div className={styles.actionCol}>
            <button
              type="button"
              className={styles.ctaButton}
              onClick={() => openBriefing(PORTFOLIO_CTA_CONTENT.inquiryScope)}
            >
              <span>{PORTFOLIO_CTA_CONTENT.ctaLabel}</span>
              <ArrowUpRightIcon className={styles.ctaArrow} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
