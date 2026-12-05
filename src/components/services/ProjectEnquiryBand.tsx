'use client';

import { SERVICES_ENQUIRY_CONTENT } from '@/content/services';
import { ArrowUpRightIcon } from '@/components/CapabilityIcons';
import { useBriefing } from '@/components/BriefingProvider';
import styles from './ProjectEnquiryBand.module.css';

export function ProjectEnquiryBand() {
  const { openBriefing } = useBriefing();

  return (
    <section
      id="project-enquiry"
      className={styles.section}
      aria-labelledby="project-enquiry-heading"
    >
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.headlineCol}>
            <span className={styles.cyanSlash} aria-hidden="true" />
            <h2 id="project-enquiry-heading" className={styles.headline}>
              {SERVICES_ENQUIRY_CONTENT.headline}
            </h2>
          </div>

          <div className={styles.copyCol}>
            <p className={styles.supportingCopy}>
              {SERVICES_ENQUIRY_CONTENT.supportingCopy}
            </p>
          </div>

          <div className={styles.actionCol}>
            <button
              type="button"
              className={styles.ctaButton}
              onClick={() => openBriefing(SERVICES_ENQUIRY_CONTENT.inquiryScope)}
            >
              <span>{SERVICES_ENQUIRY_CONTENT.ctaLabel}</span>
              <ArrowUpRightIcon />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
