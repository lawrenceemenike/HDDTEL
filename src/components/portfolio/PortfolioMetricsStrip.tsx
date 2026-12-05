'use client';

import { PORTFOLIO_METRICS } from '@/content/portfolio';
import type { RegisterCategory } from '@/content/portfolioRegisterData';
import styles from './PortfolioMetricsStrip.module.css';

interface PortfolioMetricsStripProps {
  activeCategory: RegisterCategory;
  onSelectCategory: (category: RegisterCategory) => void;
}

export function PortfolioMetricsStrip({
  activeCategory,
  onSelectCategory,
}: PortfolioMetricsStripProps) {
  return (
    <section
      className={styles.section}
      aria-label="Completed project register record counts by discipline"
    >
      <div className="container">
        <div className={styles.grid}>
          {PORTFOLIO_METRICS.map((metric) => {
            const isCurrent = activeCategory === metric.category;
            return (
              <button
                key={metric.id}
                type="button"
                onClick={() => onSelectCategory(metric.category)}
                className={`${styles.cellButton} ${isCurrent ? styles.cellButtonActive : ''}`}
                aria-label={`Jump to ${metric.label}: ${metric.count} entries`}
              >
                <span className={styles.valueRow}>
                  <span className={styles.cyanSlash} aria-hidden="true" />
                  <span className={styles.value}>{metric.count}</span>
                </span>
                <span className={styles.label}>{metric.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
