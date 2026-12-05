import Link from 'next/link';
import { TRACK_RECORD_CONTENT } from '@/content/companyIntroduction';
import { ArrowUpRightIcon } from '@/components/CapabilityIcons';
import styles from './TrackRecordBand.module.css';

export function TrackRecordBand() {
  return (
    <section
      id="company-track-record"
      className={`${styles.section} dark-surface`}
      aria-labelledby="track-record-heading"
    >
      <div className="container">
        <div className={styles.topRow}>
          <div className={styles.titleCol}>
            <span className={styles.cyanSlash} aria-hidden="true" />
            <h2 id="track-record-heading" className={styles.heading}>
              {TRACK_RECORD_CONTENT.heading}
            </h2>
          </div>

          <ul className={styles.leadList}>
            {TRACK_RECORD_CONTENT.leadAchievements.map((item) => (
              <li key={item.slice(0, 24)} className={styles.leadItem}>
                <span className={styles.leadDot} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.recordsGrid}>
          {TRACK_RECORD_CONTENT.records.map((record) => (
            <article key={record.id} className={styles.recordCell}>
              <p className={styles.recordMetric}>{record.metric}</p>
              <h3 className={styles.recordLabel}>{record.label}</h3>
              <p className={styles.recordDesc}>{record.description}</p>
            </article>
          ))}
        </div>

        <div className={styles.footerBar}>
          <Link href={TRACK_RECORD_CONTENT.portfolioHref} className={styles.portfolioLink}>
            <span>{TRACK_RECORD_CONTENT.portfolioCtaLabel}</span>
            <ArrowUpRightIcon className={styles.portfolioArrow} />
          </Link>
        </div>
      </div>
    </section>
  );
}
