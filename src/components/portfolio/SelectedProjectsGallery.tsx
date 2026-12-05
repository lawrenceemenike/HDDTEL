'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import {
  FEATURED_PORTFOLIO_PROJECTS,
  type FeaturedPortfolioProject,
} from '@/content/portfolio';
import {
  CONVENTIONAL_PIPELINE_RECORDS,
  DREDGING_RECORDS,
  HDD_RECORDS,
  THRUST_BORING_RECORDS,
  type AnyProjectRegisterRecord,
  type RegisterCategory,
} from '@/content/portfolioRegisterData';
import { ArrowUpRightIcon } from '@/components/CapabilityIcons';
import { useBriefing } from '@/components/BriefingProvider';
import styles from './SelectedProjectsGallery.module.css';

interface SelectedProjectsGalleryProps {
  onLocateInRegister: (category: RegisterCategory, sn: number) => void;
}

function findMatchedRegisterRecord(
  matched: FeaturedPortfolioProject['matchedRegister']
): AnyProjectRegisterRecord | null {
  if (!matched) return null;
  if (matched.category === 'hdd') {
    return HDD_RECORDS.find((r) => r.sn === matched.sn) ?? null;
  }
  if (matched.category === 'conventional') {
    return CONVENTIONAL_PIPELINE_RECORDS.find((r) => r.sn === matched.sn) ?? null;
  }
  if (matched.category === 'thrust-boring') {
    return THRUST_BORING_RECORDS.find((r) => r.sn === matched.sn) ?? null;
  }
  return DREDGING_RECORDS.find((r) => r.sn === matched.sn) ?? null;
}

export function SelectedProjectsGallery({
  onLocateInRegister,
}: SelectedProjectsGalleryProps) {
  const { openBriefing } = useBriefing();
  const [selectedProject, setSelectedProject] = useState<FeaturedPortfolioProject | null>(
    null
  );
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
        triggerRef.current.focus();
      }
    };
  }, [selectedProject]);

  const handleOpenDetails = (
    project: FeaturedPortfolioProject,
    buttonEl: HTMLButtonElement
  ) => {
    triggerRef.current = buttonEl;
    setSelectedProject(project);
  };

  const matchedRecord = selectedProject
    ? findMatchedRegisterRecord(selectedProject.matchedRegister)
    : null;

  return (
    <section
      id="selected-projects"
      className={styles.section}
      aria-labelledby="selected-projects-heading"
    >
      <div className="container">
        <div className={styles.headerBlock}>
          <div className={styles.headingRow}>
            <span className={styles.cyanSlash} aria-hidden="true" />
            <h2 id="selected-projects-heading" className={styles.heading}>
              SELECTED PROJECT EXPERIENCE
            </h2>
          </div>
        </div>

        <div className={styles.grid}>
          {FEATURED_PORTFOLIO_PROJECTS.map((project) => (
            <article key={project.id} className={styles.card}>
              <div className={styles.mediaWrap}>
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={project.imageWidth}
                  height={project.imageHeight}
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 94vw"
                  className={styles.cardImage}
                  style={{ objectPosition: project.objectPosition }}
                />
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{project.title}</h3>

                {project.summary && (
                  <p className={styles.cardDescription}>{project.summary}</p>
                )}

                <div className={styles.cardFooter}>
                  <button
                    type="button"
                    className={styles.detailButton}
                    onClick={(e) => handleOpenDetails(project, e.currentTarget)}
                    aria-label={`View project details for ${project.title}`}
                  >
                    <span>VIEW PROJECT DETAILS</span>
                    <ArrowUpRightIcon className={styles.detailArrow} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className={styles.drawerBackdrop}
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <div
            className={styles.drawerPanel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dossier-dialog-title"
          >
            <div className={styles.drawerHeader}>
              <div>
                <div className="eyebrow">
                  <span className="eyebrow__bar" aria-hidden="true" />
                  <span>{selectedProject.disciplineLabel}</span>
                </div>
                <h2 id="project-dossier-dialog-title" className={styles.drawerTitle}>
                  {selectedProject.title}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className={styles.drawerClose}
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details drawer"
              >
                ✕
              </button>
            </div>

            <div className={styles.drawerBody}>
              <div className={styles.drawerMediaWrap}>
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  width={selectedProject.imageWidth}
                  height={selectedProject.imageHeight}
                  sizes="(min-width: 640px) 520px, 94vw"
                  className={styles.drawerImage}
                  style={{ objectPosition: selectedProject.objectPosition }}
                />
              </div>

              {selectedProject.summary && (
                <p className={styles.drawerSummary}>{selectedProject.summary}</p>
              )}

              {matchedRecord && (
                <div className={styles.registerMatchBox}>
                  <div className={styles.registerMatchTitle}>
                    VERIFIED REGISTER RECORD — S/N {matchedRecord.sn}
                  </div>
                  <dl className={styles.specList}>
                    <div className={styles.specRow}>
                      <dt className={styles.specKey}>CLIENT / CONTRACTING ENTITY</dt>
                      <dd className={styles.specValue}>{matchedRecord.client}</dd>
                    </div>
                    <div className={styles.specRow}>
                      <dt className={styles.specKey}>REGISTER DESCRIPTION</dt>
                      <dd className={styles.specValue}>{matchedRecord.description}</dd>
                    </div>
                    <div className={styles.specRow}>
                      <dt className={styles.specKey}>ROLE PLAYED</dt>
                      <dd className={styles.specValue}>{matchedRecord.role}</dd>
                    </div>
                    <div className={styles.specRow}>
                      <dt className={styles.specKey}>STATUS / COMPLETION</dt>
                      <dd className={styles.specValue}>
                        {'statusCompletion' in matchedRecord
                          ? matchedRecord.statusCompletion
                          : matchedRecord.completionDate}
                      </dd>
                    </div>
                    {'pipelineSize' in matchedRecord && (
                      <>
                        <div className={styles.specRow}>
                          <dt className={styles.specKey}>PIPELINE SIZE</dt>
                          <dd className={styles.specValue}>
                            {matchedRecord.pipelineSize || '—'}
                          </dd>
                        </div>
                        <div className={styles.specRow}>
                          <dt className={styles.specKey}>TYPE / LENGTH</dt>
                          <dd className={styles.specValue}>
                            {matchedRecord.pipelineTypeLength || '—'}
                          </dd>
                        </div>
                      </>
                    )}
                  </dl>
                </div>
              )}

              {selectedProject.sourceNote && (
                <div className={styles.sourceNoteBox}>
                  <span className={styles.sourceNoteLabel}>SOURCE VERIFICATION NOTE</span>
                  <p className={styles.sourceNoteText}>{selectedProject.sourceNote}</p>
                </div>
              )}

              <div className={styles.drawerActions}>
                {selectedProject.matchedRegister && (
                  <button
                    type="button"
                    className={styles.locateButton}
                    onClick={() => {
                      const match = selectedProject.matchedRegister!;
                      setSelectedProject(null);
                      onLocateInRegister(match.category, match.sn);
                    }}
                  >
                    <span>LOCATE IN COMPLETED PROJECT REGISTER ↓</span>
                  </button>
                )}

                <button
                  type="button"
                  className={styles.enquireButton}
                  onClick={() => {
                    const scope = selectedProject.inquiryScope;
                    setSelectedProject(null);
                    openBriefing(scope);
                  }}
                >
                  <span>DISCUSS SIMILAR SCOPE</span>
                  <ArrowUpRightIcon />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
