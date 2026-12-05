'use client';

import Image from 'next/image';
import {
  PROVISIONAL_PROJECT_DOSSIERS,
  VERIFIED_EXECUTION_PROFILES,
} from '@/content/projects';
import { ArrowUpRightIcon } from './CapabilityIcons';
import { useBriefing } from './BriefingProvider';
import styles from './ProjectDossiers.module.css';

export function ProjectDossiers() {
  const { openBriefing } = useBriefing();

  const approvedDossiers = PROVISIONAL_PROJECT_DOSSIERS.filter(
    (dossier) => dossier.approvedForPublication
  );
  const useApprovedDossiers = approvedDossiers.length > 0;

  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-heading">
      <div className="container">
        <div className={styles.headerRow}>
          <div className="eyebrow">
            <span className="eyebrow__bar" aria-hidden="true" />
            <h2 id="projects-heading" className={styles.eyebrowTitle}>
              PROVEN EXECUTION
            </h2>
          </div>

          <button
            type="button"
            className={styles.headerAction}
            onClick={() => openBriefing('Verified Project Register Request')}
          >
            <span>REQUEST PROJECT REGISTER</span>
            <ArrowUpRightIcon />
          </button>
        </div>

        <div className={styles.grid}>
          {useApprovedDossiers
            ? approvedDossiers.map((dossier) => {
                const bodyRows: { key: string; value: string }[] = [
                  ...(dossier.lengthMetres
                    ? [
                        {
                          key: 'LENGTH',
                          value: `${dossier.lengthMetres.toLocaleString('en-US')} m`,
                        },
                      ]
                    : []),
                  ...(dossier.diameter
                    ? [{ key: 'DIAMETER', value: dossier.diameter }]
                    : []),
                  { key: 'ENVIRONMENT', value: dossier.environment },
                  { key: 'SCOPE', value: dossier.methodOrScope },
                ];

                return (
                  <article key={dossier.id} className={styles.card}>
                    <div className={styles.mediaWrap}>
                      <Image
                        src={dossier.image}
                        alt={dossier.imageAlt}
                        width={dossier.imageWidth}
                        height={dossier.imageHeight}
                        loading="lazy"
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                        className={styles.cardImage}
                      />
                      <span className={styles.idBadge}>{dossier.id}</span>
                    </div>

                    <button
                      type="button"
                      className={styles.titleBar}
                      onClick={() => openBriefing(`Project Dossier: ${dossier.title}`)}
                    >
                      <h3 className={styles.cardTitle}>{dossier.title}</h3>
                      <ArrowUpRightIcon className={styles.cardArrow} />
                    </button>

                    <dl className={styles.specTable}>
                      {bodyRows.map((row) => (
                        <div key={row.key} className={styles.specRow}>
                          <dt className={styles.specKey}>{row.key}</dt>
                          <dd className={styles.specValue}>{row.value}</dd>
                        </div>
                      ))}
                    </dl>

                    <div className={styles.cardFooter}>
                      <span className={styles.specKey}>STATUS</span>
                      <span className={styles.statusIndicator}>
                        <span className={styles.statusDot} aria-hidden="true" />
                        <span>{dossier.status.toUpperCase()}</span>
                      </span>
                    </div>
                  </article>
                );
              })
            : VERIFIED_EXECUTION_PROFILES.map((profile) => {
                const bodyRows = profile.specs.slice(0, -1);
                const footerRow = profile.specs[profile.specs.length - 1];

                return (
                  <article key={profile.id} className={styles.card}>
                    <div className={styles.mediaWrap}>
                      <Image
                        src={profile.image}
                        alt={profile.imageAlt}
                        width={profile.imageWidth}
                        height={profile.imageHeight}
                        loading="lazy"
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                        className={styles.cardImage}
                      />
                      <span className={styles.idBadge}>{profile.id}</span>
                    </div>

                    <button
                      type="button"
                      className={styles.titleBar}
                      onClick={() => openBriefing(profile.inquiryTopic)}
                    >
                      <h3 className={styles.cardTitle}>{profile.title}</h3>
                      <ArrowUpRightIcon className={styles.cardArrow} />
                    </button>

                    <dl className={styles.specTable}>
                      {bodyRows.map((row) => (
                        <div key={row.key} className={styles.specRow}>
                          <dt className={styles.specKey}>{row.key}</dt>
                          <dd className={styles.specValue}>{row.value}</dd>
                        </div>
                      ))}
                    </dl>

                    {footerRow && (
                      <div className={styles.cardFooter}>
                        <span className={styles.specKey}>{footerRow.key}</span>
                        <span className={styles.specValue}>{footerRow.value}</span>
                      </div>
                    )}
                  </article>
                );
              })}
        </div>
      </div>
    </section>
  );
}
