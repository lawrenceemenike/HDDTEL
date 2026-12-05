import { GROUP_ENTITIES_CONTENT } from '@/content/homepage';
import styles from './GroupEntities.module.css';

export function GroupEntities() {
  const approvedEntities = GROUP_ENTITIES_CONTENT.provisionalEntities.filter(
    (entity) => entity.approvedForPublication
  );
  const hasApprovedEntities = approvedEntities.length > 0;

  const heading = hasApprovedEntities
    ? GROUP_ENTITIES_CONTENT.approvedHeading
    : GROUP_ENTITIES_CONTENT.fallbackHeading;

  const items = hasApprovedEntities
    ? approvedEntities.map((entity) => entity.legalName)
    : GROUP_ENTITIES_CONTENT.fallbackStripItems;

  return (
    <section id="group-entities" className={styles.section} aria-label={heading}>
      <div className="container">
        <div className={styles.row}>
          <div className={styles.labelCol}>
            <span className={styles.cyanBar} aria-hidden="true" />
            <h2 className={styles.label}>{heading}</h2>
          </div>

          <ul
            className={`${styles.entitiesGrid} ${
              items.length === 5 ? styles.fiveCols : styles.fourCols
            }`}
          >
            {items.map((item) => (
              <li key={item} className={styles.entityCell}>
                <span className={styles.entityName}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
