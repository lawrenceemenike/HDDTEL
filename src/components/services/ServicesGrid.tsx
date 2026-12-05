'use client';

import Image from 'next/image';
import { SERVICES_DIRECTORY_CONTENT } from '@/content/services';
import { ArrowUpRightIcon } from '@/components/CapabilityIcons';
import { useBriefing } from '@/components/BriefingProvider';
import styles from './ServicesGrid.module.css';

export function ServicesGrid() {
  const { openBriefing } = useBriefing();

  return (
    <section
      id="services-grid"
      className={styles.section}
      aria-labelledby="services-grid-heading"
    >
      <div className="container">
        <div className={styles.headerBlock}>
          <div className="eyebrow">
            <span className="eyebrow__bar" aria-hidden="true" />
            <span>{SERVICES_DIRECTORY_CONTENT.eyebrow}</span>
          </div>

          <h2 id="services-grid-heading" className={styles.headline}>
            {SERVICES_DIRECTORY_CONTENT.headline}
          </h2>

          <p className={styles.supportingCopy}>
            {SERVICES_DIRECTORY_CONTENT.supportingCopy}
          </p>
        </div>

        <div className={styles.grid}>
          {SERVICES_DIRECTORY_CONTENT.items.map((service) => (
            <article key={service.id} className={styles.card}>
              <div className={styles.mediaWrap}>
                <Image
                  src={service.image.src}
                  alt={service.image.alt}
                  width={service.image.width}
                  height={service.image.height}
                  loading="lazy"
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                  className={styles.cardImage}
                />
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDescription}>{service.description}</p>
                <div className={styles.cardFooter}>
                  <button
                    type="button"
                    className={styles.ctaButton}
                    onClick={() => openBriefing(service.inquiryScope)}
                    data-planned-route={service.plannedSlug}
                  >
                    <span>{SERVICES_DIRECTORY_CONTENT.ctaLabel}</span>
                    <ArrowUpRightIcon className={styles.ctaArrow} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
