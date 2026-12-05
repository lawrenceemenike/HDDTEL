import Image from 'next/image';
import { HOMEPAGE_ASSETS } from '@/content/assets';
import { PORTFOLIO_HERO_CONTENT } from '@/content/portfolio';
import styles from './PortfolioHero.module.css';

export function PortfolioHero() {
  return (
    <section className={styles.hero} aria-labelledby="portfolio-hero-headline">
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
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <span className="eyebrow__bar" aria-hidden="true" />
            <a href="#project-register" className={styles.breadcrumbLink}>
              {PORTFOLIO_HERO_CONTENT.breadcrumbParent}
            </a>
            <span className={styles.breadcrumbSep} aria-hidden="true">
              /
            </span>
            <span aria-current="page" className={styles.breadcrumbCurrent}>
              {PORTFOLIO_HERO_CONTENT.breadcrumbCurrent}
            </span>
          </nav>

          <h1 id="portfolio-hero-headline" className={styles.headline}>
            <span className={styles.headlineLine}>{PORTFOLIO_HERO_CONTENT.headlineTop}</span>
            <span className={`${styles.headlineLine} ${styles.headlineAccent}`}>
              {PORTFOLIO_HERO_CONTENT.headlineAccent}
            </span>
          </h1>

          <p className={styles.supportingCopy}>
            {PORTFOLIO_HERO_CONTENT.supportingCopy}
          </p>
        </div>
      </div>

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
