'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { CAPABILITIES_CONTENT, FOOTER_CONTENT } from '@/content/homepage';
import { ArrowUpRightIcon } from './CapabilityIcons';
import styles from './TechnicalBriefingDrawer.module.css';

interface BriefingContextValue {
  openBriefing: (initialScope?: string) => void;
  closeBriefing: () => void;
}

const BriefingContext = createContext<BriefingContextValue | null>(null);

export function useBriefing(): BriefingContextValue {
  const ctx = useContext(BriefingContext);
  if (!ctx) {
    throw new Error('useBriefing must be used within BriefingProvider');
  }
  return ctx;
}

const SCOPE_OPTIONS = [
  'Corporate & Technical Briefing',
  'HDD & Trenchless Crossings',
  'Pipeline Construction',
  'Steel & Metal Fabrication',
  'Production Facilities',
  'Dredging & Marine Works',
  'Civil Construction: Piling, Jetties & Bridges',
  ...CAPABILITIES_CONTENT.items
    .map((item) => item.inquiryScope)
    .filter((scope) => scope !== 'HDD & Trenchless Crossings'),
  'HSEQ & Compliance Documentation',
  'Tender & Bid Pre-Qualification',
  'Verified Project Register Request',
  'Swamp Corridor HDD Execution Dossier',
  'River & Marine Crossing Dossier',
  'Onshore & Road Corridor Crossing Dossier',
];

const TERRAIN_OPTIONS = [
  'River / Marine Crossing',
  'Swamp / Wetland Terrain',
  'Onshore / Road Corridor',
  'Offshore / Subsea',
  'Industrial Facility / Fabrication',
];

export function BriefingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scope, setScope] = useState(SCOPE_OPTIONS[0]);
  const [terrain, setTerrain] = useState(TERRAIN_OPTIONS[0]);
  const [summary, setSummary] = useState('');
  const [copied, setCopied] = useState(false);

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const openBriefing = useCallback((initialScope?: string) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    if (initialScope) {
      setScope(initialScope);
    }
    setCopied(false);
    setIsOpen(true);
  }, []);

  const closeBriefing = useCallback(() => {
    setIsOpen(false);
    setCopied(false);
    if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
      lastFocusedRef.current.focus();
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeBriefing();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeBriefing]);

  const formattedSubject = `[HDDTEL Technical Briefing] ${scope}`;
  const formattedBody = [
    `Technical Briefing / Tender Request`,
    `----------------------------------------`,
    `Scope: ${scope}`,
    `Operating Environment: ${terrain}`,
    `Project Brief / Specification Notes:`,
    summary.trim() || '(Attach technical specifications, crossing length, or tender schedule in your email)',
    ``,
    `Sent via HDDTEL Website`,
  ].join('\n');

  const mailtoHref = `mailto:${FOOTER_CONTENT.enquiryEmail}?subject=${encodeURIComponent(
    formattedSubject
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${FOOTER_CONTENT.enquiryEmail}\nSubject: ${formattedSubject}\n\n${formattedBody}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <BriefingContext.Provider value={{ openBriefing, closeBriefing }}>
      {children}
      {isOpen && (
        <div
          className={styles.backdrop}
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeBriefing();
            }
          }}
        >
          <div
            className={styles.drawer}
            role="dialog"
            aria-modal="true"
            aria-labelledby="briefing-dialog-title"
          >
            <div className={styles.drawerHeader}>
              <div>
                <div className="eyebrow">
                  <span className="eyebrow__bar" aria-hidden="true" />
                  <span>TECHNICAL BRIEFING</span>
                </div>
                <h2 id="briefing-dialog-title" className={styles.drawerTitle}>
                  PREPARE TECHNICAL ENQUIRY
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className={styles.closeButton}
                onClick={closeBriefing}
                aria-label="Close technical briefing panel"
              >
                ✕
              </button>
            </div>

            <div className={styles.drawerBody}>
              <p className={styles.drawerIntro}>
                Configure your technical scope below to open a pre-structured tender or dossier request in your mail client or copy the specification brief.
              </p>

              <div className={styles.fieldGroup}>
                <label htmlFor="briefing-scope" className={styles.fieldLabel}>
                  PRIMARY SCOPE / DOSSIER REQUEST
                </label>
                <select
                  id="briefing-scope"
                  className={styles.select}
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                >
                  {SCOPE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="briefing-terrain" className={styles.fieldLabel}>
                  OPERATING ENVIRONMENT
                </label>
                <select
                  id="briefing-terrain"
                  className={styles.select}
                  value={terrain}
                  onChange={(e) => setTerrain(e.target.value)}
                >
                  {TERRAIN_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="briefing-notes" className={styles.fieldLabel}>
                  OPTIONAL SPECIFICATION SUMMARY
                </label>
                <textarea
                  id="briefing-notes"
                  className={styles.textarea}
                  rows={4}
                  placeholder="Optional: pipeline diameter, crossing length, corridor location, or bid timeline."
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                />
              </div>

              <div className={styles.actions}>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className={styles.primaryAction}
                >
                  <span>{copied ? 'BRIEF COPIED TO CLIPBOARD' : 'COPY STRUCTURED BRIEF'}</span>
                </button>
                <a href={mailtoHref} className={styles.secondaryAction}>
                  <span>OPEN EMAIL ENQUIRY ({FOOTER_CONTENT.enquiryEmail})</span>
                  <ArrowUpRightIcon />
                </a>
              </div>

              <p className={styles.privacyNote}>
                No personal data is stored or transmitted by this page. Requests open directly in your email client or clipboard.
              </p>
            </div>
          </div>
        </div>
      )}
    </BriefingContext.Provider>
  );
}
