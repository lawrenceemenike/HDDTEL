'use client';

import { WHY_HDDTEL_CONTENT } from '@/content/companyIntroduction';
import { ArrowUpRightIcon } from '@/components/CapabilityIcons';
import { useBriefing } from '@/components/BriefingProvider';
import styles from './WhyHddtelCTA.module.css';

export function WhyHddtelCTA() {
  const { openBriefing } = useBriefing();

  return (
    <section className={styles.section} aria-labelledby="why-hddtel-heading">
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.headingCol}>
            <h2 id="why-hddtel-heading" className={styles.heading}>
              {WHY_HDDTEL_CONTENT.heading}
            </h2>
          </div>

          <ul className={styles.reasonsList}>
            {WHY_HDDTEL_CONTENT.reasons.map((reason) => (
              <li key={reason.slice(0, 24)} className={styles.reasonItem}>
                <span className={styles.reasonMarker} aria-hidden="true" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>

          <div className={styles.ctaCol}>
            <button
              type="button"
              className={styles.ctaBlock}
              onClick={() => openBriefing('Corporate & Technical Briefing')}
            >
              <span className={styles.ctaHeadline}>
                {WHY_HDDTEL_CONTENT.ctaHeadline}
              </span>
              <span className={styles.ctaActionRow}>
                <span>{WHY_HDDTEL_CONTENT.ctaLabel}</span>
                <ArrowUpRightIcon />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
