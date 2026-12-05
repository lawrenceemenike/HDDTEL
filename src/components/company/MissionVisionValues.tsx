import { MISSION_VISION_VALUES_CONTENT } from '@/content/companyIntroduction';
import styles from './MissionVisionValues.module.css';

export function MissionVisionValues() {
  const { eyebrow, heading, supportingCopy, mission, vision, coreValues } =
    MISSION_VISION_VALUES_CONTENT;

  return (
    <section
      id="mission-vision-values"
      className={styles.section}
      aria-labelledby="mvv-heading"
    >
      <div className="container">
        <div className={styles.grid}>
          {/* Column 1: Editorial Intro */}
          <div className={styles.col}>
            <div className="eyebrow">
              <span className="eyebrow__bar" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>
            <h2 id="mvv-heading" className={styles.mainHeading}>
              {heading}
            </h2>
            <p className={styles.supportingCopy}>{supportingCopy}</p>
          </div>

          {/* Column 2: Mission */}
          <div className={styles.col}>
            <div className={styles.subHeader}>
              <span className={styles.cyanSlash} aria-hidden="true" />
              <h3 className={styles.subHeading}>{mission.heading}</h3>
            </div>
            <p className={styles.statement}>{mission.statement}</p>
          </div>

          {/* Column 3: Vision */}
          <div className={styles.col}>
            <div className={styles.subHeader}>
              <span className={styles.cyanSlash} aria-hidden="true" />
              <h3 className={styles.subHeading}>{vision.heading}</h3>
            </div>
            <p className={styles.statement}>{vision.statement}</p>
          </div>

          {/* Column 4: Core Values */}
          <div className={styles.col}>
            <div className={styles.subHeader}>
              <span className={styles.cyanSlash} aria-hidden="true" />
              <h3 className={styles.subHeading}>{coreValues.heading}</h3>
            </div>
            <ul className={styles.valuesList}>
              {coreValues.items.map((value) => (
                <li key={value} className={styles.valueItem}>
                  <span className={styles.valueMarker} aria-hidden="true" />
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
