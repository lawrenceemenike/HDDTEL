import { CEO_PROFILE } from '@/content/managementTeam';
import { LeadershipPortrait } from './LeadershipPortrait';
import styles from './CeoSpotlight.module.css';

export function CeoSpotlight() {
  return (
    <section className={styles.section} aria-labelledby="ceo-profile-heading">
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.portraitCol}>
            <LeadershipPortrait
              src={CEO_PROFILE.portraitSrc}
              alt={CEO_PROFILE.portraitAlt}
              initials={CEO_PROFILE.initials}
              sizes="(min-width: 960px) 300px, 240px"
              priority
            />
          </div>

          <div className={styles.bioCol}>
            <div className={styles.nameRow}>
              <span className={styles.cyanSlash} aria-hidden="true" />
              <h2 id="ceo-profile-heading" className={styles.name}>
                {CEO_PROFILE.name}
              </h2>
            </div>
            <p className={styles.designation}>{CEO_PROFILE.designation}</p>

            <div className={styles.paragraphs}>
              <p className={styles.paragraph}>{CEO_PROFILE.leadParagraph}</p>
              {CEO_PROFILE.additionalParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
