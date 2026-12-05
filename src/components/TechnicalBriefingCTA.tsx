'use client';

import { CLOSING_CTA_CONTENT } from '@/content/homepage';
import { ArrowUpRightIcon } from './CapabilityIcons';
import { useBriefing } from './BriefingProvider';
import styles from './TechnicalBriefingCTA.module.css';

export function TechnicalBriefingCTA() {
  const { openBriefing } = useBriefing();

  return (
    <section
      id="technical-briefing"
      className={`${styles.section} dark-surface`}
      aria-labelledby="closing-cta-heading"
    >
      {/* Static low-contrast topographic / subsurface alignment contour motif */}
      <svg
        className={styles.contourMotif}
        viewBox="0 0 640 320"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M120 310C210 245 270 190 365 180C460 170 520 110 640 50"
          stroke="rgba(0, 209, 223, 0.18)"
          strokeWidth="1"
        />
        <path
          d="M165 320C250 255 310 205 405 196C500 187 555 130 640 82"
          stroke="rgba(0, 209, 223, 0.13)"
          strokeWidth="1"
        />
        <path
          d="M210 320C290 265 345 222 440 214C530 206 585 152 640 116"
          stroke="rgba(0, 209, 223, 0.10)"
          strokeWidth="1"
        />
        <path
          d="M260 320C330 278 380 240 470 233C555 226 600 178 640 150"
          stroke="rgba(0, 209, 223, 0.07)"
          strokeWidth="1"
        />
      </svg>

      <div className={`container ${styles.inner}`}>
        <div className={styles.layout}>
          <div className={styles.copyCol}>
            <div className={styles.eyebrowDark}>
              <span className="eyebrow__bar" aria-hidden="true" />
              <span>{CLOSING_CTA_CONTENT.eyebrow}</span>
            </div>

            <h2 id="closing-cta-heading" className={styles.headline}>
              {CLOSING_CTA_CONTENT.headlineLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
              <span className={styles.headlineAccent}>
                {CLOSING_CTA_CONTENT.headlineAccent}
              </span>
            </h2>
          </div>

          <div className={styles.actionCol}>
            <button
              type="button"
              className={styles.ctaButton}
              onClick={() => openBriefing('Tender & Bid Pre-Qualification')}
            >
              <span>{CLOSING_CTA_CONTENT.buttonLabel}</span>
              <ArrowUpRightIcon />
            </button>
            <p className={styles.routingNote}>{CLOSING_CTA_CONTENT.routingNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
