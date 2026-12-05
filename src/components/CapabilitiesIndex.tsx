'use client';

import { CAPABILITIES_CONTENT } from '@/content/homepage';
import { ArrowUpRightIcon, CapabilityIcon } from './CapabilityIcons';
import { useBriefing } from './BriefingProvider';
import styles from './CapabilitiesIndex.module.css';

export function CapabilitiesIndex() {
  const { openBriefing } = useBriefing();

  return (
    <section id="capabilities" className={styles.section} aria-labelledby="capabilities-heading">
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.headerCol}>
            <div className="eyebrow">
              <span className="eyebrow__bar" aria-hidden="true" />
              <span>{CAPABILITIES_CONTENT.eyebrow}</span>
            </div>

            <h2 id="capabilities-heading" className={styles.headline}>
              {CAPABILITIES_CONTENT.headlineLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>

            <span className={styles.accentRule} aria-hidden="true" />
          </div>

          <div className={styles.gridCol}>
            <div className={styles.grid} role="list">
              {CAPABILITIES_CONTENT.items.map((item) => (
                <div key={item.id} role="listitem" className={styles.cellWrapper}>
                  <button
                    type="button"
                    className={styles.cellButton}
                    onClick={() => openBriefing(item.inquiryScope)}
                    aria-label={`${item.index} ${item.title} — request technical briefing`}
                  >
                    <div className={styles.cellTop}>
                      <span className={styles.index}>{item.index}</span>
                      <ArrowUpRightIcon className={styles.arrow} />
                    </div>
                    <div className={styles.iconWrap}>
                      <CapabilityIcon iconKey={item.iconKey} />
                    </div>
                    <h3 className={styles.itemTitle}>{item.title}</h3>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
