import Image from 'next/image';
import { HOMEPAGE_ASSETS } from '@/content/assets';
import { SERVICES_HERO_CONTENT } from '@/content/services';
import { ArrowUpRightIcon } from '@/components/CapabilityIcons';
import styles from './ServicesHero.module.css';

export function ServicesHero() {
  return (
    <section className={styles.hero} aria-labelledby="services-hero-headline">
      {/* Desktop right-aligned documentary photo with seamless multi-stop white fade */}
      <div className={styles.mediaLayer} aria-hidden="true">
        <Image
          src={HOMEPAGE_ASSETS.hero.src}
          alt=""
          fill
          priority
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          sizes="(min-width: 960px) 72vw, 100vw"
          className={styles.heroImageDesktop}
        />
      </div>

      <div className={`container ${styles.contentWrap}`}>
        <div className={styles.contentColumn}>
          <div className="eyebrow">
            <span className="eyebrow__bar" aria-hidden="true" />
            <span>{SERVICES_HERO_CONTENT.eyebrow}</span>
          </div>

          <h1 id="services-hero-headline" className={styles.headline}>
            {SERVICES_HERO_CONTENT.headlineLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
            <span className={styles.headlineAccent}>
              {SERVICES_HERO_CONTENT.headlineAccent}
            </span>
          </h1>

          <p className={styles.supportingCopy}>{SERVICES_HERO_CONTENT.supportingCopy}</p>

          <div className={styles.ctaGroup}>
            <a href={SERVICES_HERO_CONTENT.primaryCta.href} className={styles.primaryCta}>
              <span>{SERVICES_HERO_CONTENT.primaryCta.label}</span>
              <ArrowUpRightIcon />
            </a>
            <a href={SERVICES_HERO_CONTENT.secondaryCta.href} className={styles.secondaryCta}>
              {SERVICES_HERO_CONTENT.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>

      {/* Mobile clean stacked continuation */}
      <div className={styles.mobileMediaWrap}>
        <Image
          src={HOMEPAGE_ASSETS.hero.src}
          alt={HOMEPAGE_ASSETS.hero.alt}
          width={HOMEPAGE_ASSETS.hero.width}
          height={HOMEPAGE_ASSETS.hero.height}
          priority
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          sizes="100vw"
          className={styles.heroImageMobile}
        />
      </div>
    </section>
  );
}
