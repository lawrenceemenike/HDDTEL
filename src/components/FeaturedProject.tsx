import Image from 'next/image';
import { FEATURED_PROJECT } from '@/content/projects';
import { ArrowUpRightIcon } from './CapabilityIcons';
import styles from './FeaturedProject.module.css';

export function FeaturedProject() {
  const active = FEATURED_PROJECT.approvedForPublication
    ? FEATURED_PROJECT.provisional
    : FEATURED_PROJECT.verifiedFallback;

  return (
    <section className={styles.section} aria-labelledby="featured-project-title">
      <div className={styles.panoramicWrap}>
        {/* Panoramic background corridor photo with soft left-to-right #F5F7F8 blend */}
        <div className={styles.mediaLayer} aria-hidden="true">
          <Image
            src={FEATURED_PROJECT.image.src}
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className={styles.imageDesktop}
          />
        </div>

        <div className={`container ${styles.inner}`}>
          <div className={styles.copyBlock}>
            <div className="eyebrow">
              <span className="eyebrow__bar" aria-hidden="true" />
              <span>{FEATURED_PROJECT.eyebrow}</span>
            </div>

            <h2 id="featured-project-title" className={styles.title}>
              <span>{active.titlePrefix}</span>
              <span className={styles.titleAccent}>{active.titleHighlight}</span>
            </h2>

            <p className={styles.summary}>{active.summary}</p>

            <a href="#projects" className={styles.ctaLink}>
              <span>{FEATURED_PROJECT.ctaLabel}</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>
      </div>

      {/* Mobile clean panoramic frame */}
      <div className={styles.mobileMediaWrap}>
        <Image
          src={FEATURED_PROJECT.image.src}
          alt={FEATURED_PROJECT.image.alt}
          width={FEATURED_PROJECT.image.width}
          height={FEATURED_PROJECT.image.height}
          loading="lazy"
          sizes="100vw"
          className={styles.imageMobile}
        />
      </div>

      {/* Integrated 5-cell Technical Data Panel required by docs/03-HOMEPAGE-SPEC.md */}
      <div className={styles.specStrip}>
        <div className="container">
          <dl className={styles.specPanel} aria-label="Featured execution technical parameters">
            {active.specs.map((spec) => (
              <div key={spec.key} className={styles.specCell}>
                <dt className={styles.specKey}>{spec.key}</dt>
                <dd className={styles.specValue}>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
