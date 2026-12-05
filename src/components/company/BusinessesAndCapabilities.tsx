import Link from 'next/link';
import {
  CORE_CAPABILITIES_LIST,
  OUR_BUSINESSES_CONTENT,
} from '@/content/companyIntroduction';
import { ArrowUpRightIcon } from '@/components/CapabilityIcons';
import styles from './BusinessesAndCapabilities.module.css';

export function BusinessesAndCapabilities() {
  return (
    <section
      className={styles.section}
      aria-labelledby="our-businesses-heading"
    >
      <div className="container">
        <div className={styles.layout}>
          {/* Column 1 (DOM Order First): Our Businesses */}
          <div className={styles.businessesCol}>
            <div className={styles.colHeader}>
              <span className={styles.cyanSlash} aria-hidden="true" />
              <h2 id="our-businesses-heading" className={styles.heading}>
                {OUR_BUSINESSES_CONTENT.heading}
              </h2>
            </div>

            <div className={styles.entitiesList}>
              {OUR_BUSINESSES_CONTENT.entities.map((entity) => (
                <article key={entity.id} className={styles.entityBlock}>
                  <h3 className={styles.entityTitle}>{entity.title}</h3>
                  <div className={styles.entityParagraphs}>
                    {entity.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)} className={styles.bodyCopy}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Column 2: Our Core Capabilities (8 items, strictly zero icons) */}
          <div className={styles.capabilitiesCol}>
            <div className={styles.colHeader}>
              <span className={styles.cyanSlash} aria-hidden="true" />
              <h2 className={styles.heading}>
                {CORE_CAPABILITIES_LIST.heading}
              </h2>
            </div>

            <ul className={styles.capList}>
              {CORE_CAPABILITIES_LIST.items.map((item) => (
                <li key={item.title} className={styles.capRow}>
                  <span className={styles.capTitle}>{item.title}</span>
                  {item.detail && (
                    <span className={styles.capDetail}> {item.detail}</span>
                  )}
                </li>
              ))}
            </ul>

            <div className={styles.servicesLinkWrap}>
              <Link href="/services" className={styles.servicesLink}>
                <span>VIEW SERVICES DIRECTORY</span>
                <ArrowUpRightIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
