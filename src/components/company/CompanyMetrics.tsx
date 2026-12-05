import { COMPANY_METRICS } from '@/content/companyIntroduction';
import styles from '@/components/ProofMetrics.module.css';

export function CompanyMetrics() {
  return (
    <section
      className={styles.section}
      aria-label="Company experience and fleet metrics"
    >
      <div className="container">
        <div className={styles.grid}>
          {COMPANY_METRICS.map((metric) => (
            <div key={metric.id} className={styles.cell}>
              <div className={styles.valueRow}>
                <span className={styles.cyanSlash} aria-hidden="true" />
                <p className={styles.value}>{metric.provisionalValue}</p>
              </div>
              <p className={styles.label}>{metric.provisionalLabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
