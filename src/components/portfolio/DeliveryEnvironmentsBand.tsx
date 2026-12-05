import Image from 'next/image';
import { DELIVERY_ENVIRONMENTS_CONTENT } from '@/content/portfolio';
import styles from './DeliveryEnvironmentsBand.module.css';

export function DeliveryEnvironmentsBand() {
  const { headline, environments, image } = DELIVERY_ENVIRONMENTS_CONTENT;

  return (
    <section
      className={styles.section}
      aria-labelledby="delivery-environments-heading"
    >
      <div className={styles.mediaLayer} aria-hidden="true">
        <Image
          src={image.src}
          alt=""
          fill
          sizes="(min-width: 960px) 68vw, 100vw"
          className={styles.desktopPhoto}
        />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.leftCol}>
          <span className={styles.cyanSlash} aria-hidden="true" />
          <h2 id="delivery-environments-heading" className={styles.headline}>
            {headline}
          </h2>
        </div>

        <ul
          className={styles.envGrid}
          aria-label="Operating project delivery environments"
        >
          {environments.map((env) => (
            <li key={env.label} className={styles.envCard}>
              <span className={styles.envIndex}>{env.index}</span>
              <span className={styles.envLabel}>{env.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.mobileMediaWrap}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="100vw"
          className={styles.mobilePhoto}
        />
      </div>
    </section>
  );
}
