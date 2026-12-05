'use client';

import { useState } from 'react';
import type { LeaderProfile } from '@/content/managementTeam';
import { LeadershipPortrait } from './LeadershipPortrait';
import styles from './LeadershipDirectory.module.css';

interface LeadershipDirectoryProps {
  id: string;
  heading: string;
  profiles: LeaderProfile[];
  surface?: 'white' | 'paper';
}

export function LeadershipDirectory({
  id,
  heading,
  profiles,
  surface = 'white',
}: LeadershipDirectoryProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleProfile = (profileId: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [profileId]: !prev[profileId],
    }));
  };

  return (
    <section
      id={id}
      className={`${styles.section} ${
        surface === 'paper' ? styles.surfacePaper : styles.surfaceWhite
      }`}
      aria-labelledby={`${id}-heading`}
    >
      <div className="container">
        <div className={styles.headerRow}>
          <div className={styles.headingWrap}>
            <span className={styles.cyanSlash} aria-hidden="true" />
            <h2 id={`${id}-heading`} className={styles.heading}>
              {heading}
            </h2>
          </div>
          <span className={styles.headerRule} aria-hidden="true" />
        </div>

        <div className={styles.grid}>
          {profiles.map((profile) => {
            const hasMore =
              profile.additionalParagraphs.length > 0 ||
              (profile.bulletPoints && profile.bulletPoints.length > 0) ||
              (profile.postBulletParagraphs && profile.postBulletParagraphs.length > 0);
            const isExpanded = !!expandedIds[profile.id];
            const detailsId = `${profile.id}-details`;

            return (
              <article key={profile.id} className={styles.entry}>
                <div className={styles.portraitCol}>
                  <LeadershipPortrait
                    src={profile.portraitSrc}
                    alt={profile.portraitAlt}
                    initials={profile.initials}
                    sizes="(min-width: 960px) 150px, 120px"
                    surface={surface}
                  />
                </div>

                <div className={styles.identityCol}>
                  <div className={styles.nameRow}>
                    <span className={styles.smallSlash} aria-hidden="true" />
                    <h3 className={styles.name}>{profile.name}</h3>
                  </div>
                  <p className={styles.designation}>{profile.designation}</p>
                </div>

                <div className={styles.bioCol}>
                  <p className={styles.paragraph}>{profile.leadParagraph}</p>

                  {hasMore && isExpanded && (
                    <div id={detailsId} className={styles.expandedBlock}>
                      {profile.additionalParagraphs.map((paragraph) => (
                        <p key={paragraph.slice(0, 24)} className={styles.paragraph}>
                          {paragraph}
                        </p>
                      ))}

                      {profile.bulletPoints && profile.bulletPoints.length > 0 && (
                        <ul className={styles.bulletList}>
                          {profile.bulletPoints.map((bullet) => (
                            <li key={bullet.slice(0, 24)} className={styles.bulletItem}>
                              <span className={styles.bulletDot} aria-hidden="true" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {profile.postBulletParagraphs &&
                        profile.postBulletParagraphs.map((paragraph) => (
                          <p key={paragraph.slice(0, 24)} className={styles.paragraph}>
                            {paragraph}
                          </p>
                        ))}
                    </div>
                  )}

                  {hasMore && (
                    <button
                      type="button"
                      className={styles.toggleButton}
                      aria-expanded={isExpanded}
                      aria-controls={detailsId}
                      onClick={() => toggleProfile(profile.id)}
                    >
                      <span>{isExpanded ? 'SHOW LESS' : 'READ FULL PROFILE'}</span>
                      <span aria-hidden="true">{isExpanded ? '−' : '+'}</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
