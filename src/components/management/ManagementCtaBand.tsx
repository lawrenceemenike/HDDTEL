'use client';

import { MANAGEMENT_CTA_CONTENT } from '@/content/managementTeam';
import { ArrowUpRightIcon } from '@/components/CapabilityIcons';
import { useBriefing } from '@/components/BriefingProvider';
import styles from './ManagementCtaBand.module.css';

export function ManagementCtaBand() {
  const { openBriefing } = useBriefing();

  return (
    <section
      className={styles.section}
      aria-labelledby="management-cta-heading"
    >
      <div className="container">
        <div className={styles.layout}>
          <h2 id="management-cta-heading" className={styles.headline}>
            {MANAGEMENT_CTA_CONTENT.headline}
          </h2>

          <div className={styles.actionCol}>
            <button
              type="button"
              className={styles.ctaButton}
              onClick={() => openBriefing(MANAGEMENT_CTA_CONTENT.inquiryScope)}
            >
              <span>{MANAGEMENT_CTA_CONTENT.ctaLabel}</span>
              <ArrowUpRightIcon className={styles.ctaArrow} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
