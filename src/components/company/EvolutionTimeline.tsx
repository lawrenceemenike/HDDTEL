import { EVOLUTION_TIMELINE_CONTENT } from '@/content/companyIntroduction';
import styles from './EvolutionTimeline.module.css';

export function EvolutionTimeline() {
  const [m1995, m2009] = EVOLUTION_TIMELINE_CONTENT.milestones;

  return (
    <section className={styles.section} aria-labelledby="evolution-heading">
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.leadCol}>
            <span className={styles.cyanSlash} aria-hidden="true" />
            <h2 id="evolution-heading" className={styles.heading}>
              {EVOLUTION_TIMELINE_CONTENT.heading}
            </h2>
          </div>

          <div className={styles.timelineTrack}>
            {/* Milestone 1995 */}
            <div className={styles.milestone}>
              <span className={styles.yearBadge}>{m1995.year}</span>
              <h3 className={styles.milestoneTitle}>{m1995.title}</h3>
            </div>

            {/* Connector Rail */}
            <div className={styles.connector} aria-hidden="true">
              <span className={styles.connectorLine} />
              <span className={styles.connectorNode} />
              <span className={styles.connectorLine} />
            </div>

            {/* Milestone 2009 */}
            <div className={styles.milestone}>
              <span className={styles.yearBadge}>{m2009.year}</span>
              <h3 className={styles.milestoneTitle}>{m2009.title}</h3>
              <p className={styles.milestoneDesc}>{m2009.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
