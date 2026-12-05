import { SERVICES_PROVEN_EXECUTION } from '@/content/services';
import styles from './ProvenExecutionStrip.module.css';

export function ProvenExecutionStrip() {
  const hasAllApproved = SERVICES_PROVEN_EXECUTION.items.every(
    (item) => item.approvedForPublication
  );
  const sublabel = hasAllApproved
    ? SERVICES_PROVEN_EXECUTION.approvedSublabel
    : SERVICES_PROVEN_EXECUTION.fallbackSublabel;

  return (
    <section
      id="proven-execution"
      className={styles.section}
      aria-labelledby="proven-execution-heading"
    >
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.leadCell}>
            <div className={styles.leadTop}>
              <span className={styles.cyanSlash} aria-hidden="true" />
              <h2 id="proven-execution-heading" className={styles.heading}>
                {SERVICES_PROVEN_EXECUTION.heading}
              </h2>
            </div>
            <p className={styles.sublabel}>{sublabel}</p>
          </div>

          {SERVICES_PROVEN_EXECUTION.items.map((item) => {
            const title = item.approvedForPublication
              ? item.provisionalTitle
              : item.verifiedTitle;
            const value = item.approvedForPublication
              ? item.provisionalLength
              : item.verifiedScope;
            const isLargeValue = item.approvedForPublication;

            return (
              <div key={item.id} className={styles.refCell}>
                <h3 className={styles.refTitle}>{title}</h3>
                <p
                  className={
                    isLargeValue ? styles.refValueLarge : styles.refValueScope
                  }
                >
                  {value}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
