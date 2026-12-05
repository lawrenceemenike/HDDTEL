import Image from 'next/image';
import {
  COMPANY_OVERVIEW_CONTENT,
  ENIKKOM_GROUP_SECTION,
} from '@/content/companyIntroduction';
import styles from './CompanyOverviewAndGroup.module.css';

export function CompanyOverviewAndGroup() {
  return (
    <section className={styles.section} aria-labelledby="company-overview-heading">
      <div className="container">
        {/* Section 04: Introduction / Company Overview */}
        <div className={styles.overviewGrid}>
          <div className={styles.overviewLeft}>
            <div className="eyebrow">
              <span className="eyebrow__bar" aria-hidden="true" />
              <span>{COMPANY_OVERVIEW_CONTENT.eyebrow}</span>
            </div>
            <h2 id="company-overview-heading" className={styles.sectionHeading}>
              {COMPANY_OVERVIEW_CONTENT.heading}
            </h2>
          </div>

          <div className={styles.overviewRight}>
            {COMPANY_OVERVIEW_CONTENT.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className={styles.bodyCopy}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Section 05: The Enikkom Group */}
        <div className={styles.groupGrid}>
          <div className={styles.mediaWrap}>
            <Image
              src={ENIKKOM_GROUP_SECTION.image.src}
              alt={ENIKKOM_GROUP_SECTION.image.alt}
              width={ENIKKOM_GROUP_SECTION.image.width}
              height={ENIKKOM_GROUP_SECTION.image.height}
              loading="lazy"
              sizes="(min-width: 960px) 46vw, 100vw"
              className={styles.groupImage}
            />
          </div>

          <div className={styles.groupCopyCol}>
            <div className={styles.groupHeader}>
              <span className={styles.cyanSlash} aria-hidden="true" />
              <h2 className={styles.groupHeading}>{ENIKKOM_GROUP_SECTION.heading}</h2>
            </div>
            <p className={styles.bodyCopy}>{ENIKKOM_GROUP_SECTION.paragraph}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
