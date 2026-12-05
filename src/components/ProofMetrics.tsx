import { PROOF_METRICS } from '@/content/metrics';
import styles from './ProofMetrics.module.css';

export function ProofMetrics() {
  return (
    <section
      id="track-record"
      className={styles.section}
      aria-label="Operational proof metrics and execution scope"
    >
      <div className="container">
        <div className={styles.grid}>
          {PROOF_METRICS.map((metric) => {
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
