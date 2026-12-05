'use client';

import Image from 'next/image';
import { useState } from 'react';
import { FAQ_CONTENT } from '@/content/homepage';
import styles from './FaqSection.module.css';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(FAQ_CONTENT.defaultOpenIndex);

  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-heading">
      <div className="container">
        <div className={styles.headerBlock}>
          <div className="eyebrow">
            <span className="eyebrow__bar" aria-hidden="true" />
            <span>{FAQ_CONTENT.eyebrow}</span>
          </div>

          <h2 id="faq-heading" className={styles.headline}>
            {FAQ_CONTENT.headline}
          </h2>
        </div>

        <div className={styles.layout}>
          <div className={styles.mediaWrap}>
            <Image
              src={FAQ_CONTENT.image.src}
              alt={FAQ_CONTENT.image.alt}
              width={FAQ_CONTENT.image.width}
              height={FAQ_CONTENT.image.height}
              loading="lazy"
              sizes="(min-width: 960px) 40vw, 100vw"
              className={styles.mediaImage}
            />
          </div>

          <div className={styles.accordion}>
            {FAQ_CONTENT.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-button`;

              return (
                <div
                  key={item.id}
                  className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}
                >
                  <h3 className={styles.itemHeading}>
                    <button
                      id={buttonId}
                      type="button"
                      className={styles.trigger}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                    >
                      <span className={styles.questionText}>{item.question}</span>
                      <span className={styles.toggleSymbol} aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={styles.panel}
                    >
                      <p className={styles.answer}>{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
