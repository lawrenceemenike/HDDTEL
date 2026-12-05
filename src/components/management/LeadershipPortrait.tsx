import Image from 'next/image';
import styles from './LeadershipPortrait.module.css';

interface LeadershipPortraitProps {
  src?: string;
  alt: string;
  initials: string;
  sizes: string;
  priority?: boolean;
  surface?: 'white' | 'paper';
  className?: string;
}

export function LeadershipPortrait({
  src,
  alt,
  initials,
  sizes,
  priority = false,
  surface = 'white',
  className = '',
}: LeadershipPortraitProps) {
  if (src) {
    return (
      <div className={`${styles.frame} ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          loading={priority ? 'eager' : 'lazy'}
          sizes={sizes}
          className={styles.portraitImage}
        />
      </div>
    );
  }

  return (
    <div
      className={`${styles.frame} ${styles.placeholder} ${
        surface === 'paper' ? styles.placeholderOnPaper : ''
      } ${className}`}
      role="img"
      aria-label={`${alt} — portrait pending`}
    >
      <span className={styles.initials}>{initials}</span>
      <span className={styles.pendingLabel}>PORTRAIT PENDING</span>
    </div>
  );
}
