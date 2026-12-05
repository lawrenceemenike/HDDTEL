import { INDUSTRY_PROOF_CONTENT } from '@/content/homepage';
import styles from './IndustryPartners.module.css';

export function IndustryPartners() {
  const approvedPartners = INDUSTRY_PROOF_CONTENT.provisionalPartners.filter(
    (partner) => partner.approvedForPublication
  );
  const hasApprovedLogos = approvedPartners.length > 0;

  const heading = hasApprovedLogos
    ? INDUSTRY_PROOF_CONTENT.approvedHeading
    : INDUSTRY_PROOF_CONTENT.fallbackHeading;

  const items = hasApprovedLogos
    ? approvedPartners.map((partner) => partner.name)
    : INDUSTRY_PROOF_CONTENT.fallbackSectors;

  return (
    <section className={styles.section} aria-label={heading}>
      <div className="container">
        <div className={styles.row}>
          <div className={styles.labelCol}>
            <span className={styles.cyanBar} aria-hidden="true" />
            <h2 className={styles.label}>{heading}</h2>
          </div>

          <ul className={styles.itemsGrid}>
            {items.map((item) => (
              <li key={item} className={styles.itemCell}>
                <span className={styles.itemText}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
