import { SERVICES_METRICS } from '@/content/services';
import styles from '@/components/ProofMetrics.module.css';

export function ServicesMetrics() {
  return (
    <section
      className={styles.section}
      aria-label="Engineering fleet and operational capability summary"
    >
      <div className="container">
        <div className={styles.grid}>
          {SERVICES_METRICS.map((metric) => {
            const headline = metric.approvedForPublication
              ? metric.provisionalValue
              : metric.verifiedScopeHeadline;
            const label = metric.approvedForPublication
              ? metric.provisionalLabel
              : metric.verifiedScopeLabel;

            return (
              <div key={metric.id} className={styles.cell}>
                <div className={styles.valueRow}>
                  <span className={styles.cyanSlash} aria-hidden="true" />
                  <p className={styles.value}>{headline}</p>
                </div>
                <p className={styles.label}>{label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
