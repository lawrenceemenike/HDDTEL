import Image from 'next/image';
import { HOMEPAGE_ASSETS } from '@/content/assets';
import { HERO_CONTENT } from '@/content/homepage';
import { ArrowUpRightIcon } from './CapabilityIcons';
import styles from './HeroSection.module.css';

export function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="hero-headline">
      {/* Desktop right-aligned full-bleed photographic layer with seamless dual-layer fade */}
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
            <span>{HERO_CONTENT.eyebrow}</span>
          </div>

          <h1 id="hero-headline" className={styles.headline}>
            <span>{HERO_CONTENT.headlineLines[0]}</span>
            <span>{HERO_CONTENT.headlineLines[1]}</span>
            <span className={styles.headlineAccent}>{HERO_CONTENT.headlineLines[2]}</span>
          </h1>

          <p className={styles.supportingCopy}>{HERO_CONTENT.supportingCopy}</p>

          <div className={styles.ctaGroup}>
            <a href={HERO_CONTENT.primaryCta.href} className={styles.primaryCta}>
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowUpRightIcon />
            </a>
            <a href={HERO_CONTENT.secondaryCta.href} className={styles.secondaryCta}>
              {HERO_CONTENT.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>

      {/* Mobile & small tablet clean stacked photographic continuation */}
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
