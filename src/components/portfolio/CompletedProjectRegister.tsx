'use client';

import { useMemo, useRef, useState } from 'react';
import { REGISTER_TABS } from '@/content/portfolio';
import {
  CONVENTIONAL_PIPELINE_RECORDS,
  DREDGING_RECORDS,
  HDD_RECORDS,
  THRUST_BORING_RECORDS,
  type AnyProjectRegisterRecord,
  type DredgingRegisterRecord,
  type PipelineRegisterRecord,
  type RegisterCategory,
} from '@/content/portfolioRegisterData';
import styles from './CompletedProjectRegister.module.css';

const PAGE_SIZE = 10;

export interface RegisterFilterState {
  search: string;
  client: string;
  year: string;
  role: string;
  diameter: string;
  pipelineType: string;
}

export const EMPTY_REGISTER_FILTERS: RegisterFilterState = {
  search: '',
  client: '',
  year: '',
  role: '',
  diameter: '',
  pipelineType: '',
};

interface CompletedProjectRegisterProps {
  activeCategory: RegisterCategory;
  page: number;
  filters: RegisterFilterState;
  highlightedId: string | null;
  onSelectCategory: (category: RegisterCategory) => void;
  onPageChange: (nextPage: number) => void;
  onFiltersChange: (next: RegisterFilterState) => void;
  onResetFilters: () => void;
}

export function getRecordsForCategory(
  category: RegisterCategory
): AnyProjectRegisterRecord[] {
  switch (category) {
    case 'hdd':
      return HDD_RECORDS;
    case 'conventional':
      return CONVENTIONAL_PIPELINE_RECORDS;
    case 'thrust-boring':
      return THRUST_BORING_RECORDS;
    case 'dredging':
      return DREDGING_RECORDS;
  }
}

function isPipelineRecord(
  record: AnyProjectRegisterRecord
): record is PipelineRegisterRecord {
  return record.category !== 'dredging';
}

function splitStatusDisplay(text: string): { badge: string; detail: string | null } {
  const trimmed = text.trim();
  if (trimmed.length > 26 && /^completed\b/i.test(trimmed)) {
    return {
      badge: 'Completed',
      detail: trimmed,
    };
  }
  return { badge: trimmed, detail: null };
}

export function CompletedProjectRegister({
  activeCategory,
  page,
  filters,
  highlightedId,
  onSelectCategory,
  onPageChange,
  onFiltersChange,
  onResetFilters,
}: CompletedProjectRegisterProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [expandedMobileIds, setExpandedMobileIds] = useState<Record<string, boolean>>({});
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const registerTopRef = useRef<HTMLDivElement>(null);

  const activeTabMeta = useMemo(
    () => REGISTER_TABS.find((t) => t.id === activeCategory) ?? REGISTER_TABS[0],
    [activeCategory]
  );

  const rawRecords = useMemo(
    () => getRecordsForCategory(activeCategory),
    [activeCategory]
  );

  const isDredging = activeCategory === 'dredging';

  const filterOptions = useMemo(() => {
    const clients = Array.from(new Set(rawRecords.map((r) => r.client))).sort((a, b) =>
      a.localeCompare(b)
    );
    const years = Array.from(
      new Set(
        rawRecords
          .map((r) => r.completionYear)
          .filter((y): y is string => Boolean(y))
      )
    ).sort((a, b) => Number(b) - Number(a));
    const roles = Array.from(new Set(rawRecords.map((r) => r.role))).sort((a, b) =>
      a.localeCompare(b)
    );

    const diameters = isDredging
      ? []
      : Array.from(
          new Set(
            (rawRecords as PipelineRegisterRecord[]).flatMap((r) => r.diameterTokens)
          )
        ).sort((a, b) => parseInt(a, 10) - parseInt(b, 10));

    const pipelineTypes = isDredging
      ? []
      : Array.from(
          new Set(
            (rawRecords as PipelineRegisterRecord[])
              .map((r) => r.pipelineTypeTag)
              .filter((t): t is string => Boolean(t))
          )
        ).sort((a, b) => a.localeCompare(b));

    return { clients, years, roles, diameters, pipelineTypes };
  }, [rawRecords, isDredging]);

  const filteredRecords = useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    return rawRecords.filter((record) => {
      if (filters.client && record.client !== filters.client) return false;
      if (filters.year && record.completionYear !== filters.year) return false;
      if (filters.role && record.role !== filters.role) return false;

      if (isPipelineRecord(record)) {
        if (filters.diameter && !record.diameterTokens.includes(filters.diameter)) {
          return false;
        }
        if (filters.pipelineType && record.pipelineTypeTag !== filters.pipelineType) {
          return false;
        }
      }

      if (q) {
        const dateField = isPipelineRecord(record)
          ? record.statusCompletion
          : record.completionDate;
        const sizeField = isPipelineRecord(record) ? record.pipelineSize : '';
        const typeField = isPipelineRecord(record) ? record.pipelineTypeLength : '';

        const haystack = [
          String(record.sn),
          record.client,
          record.description,
          record.role,
          dateField,
          sizeField,
          typeField,
        ]
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [rawRecords, filters]);

  const totalMatches = filteredRecords.length;
  const totalPages = Math.max(1, Math.ceil(totalMatches / PAGE_SIZE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const pageRecords = filteredRecords.slice(startIdx, startIdx + PAGE_SIZE);

  const rangeStart = totalMatches === 0 ? 0 : startIdx + 1;
  const rangeEnd = totalMatches === 0 ? 0 : Math.min(startIdx + PAGE_SIZE, totalMatches);

  const activeFilterCount = [
    filters.client,
    filters.year,
    filters.role,
    isDredging ? '' : filters.diameter,
    isDredging ? '' : filters.pipelineType,
  ].filter(Boolean).length;

  const hasAnyActiveFilter = Boolean(filters.search.trim()) || activeFilterCount > 0;

  const handleTabKeyDown = (index: number, key: string) => {
    let nextIndex = index;
    if (key === 'ArrowRight') nextIndex = (index + 1) % REGISTER_TABS.length;
    else if (key === 'ArrowLeft')
      nextIndex = (index - 1 + REGISTER_TABS.length) % REGISTER_TABS.length;
    else if (key === 'Home') nextIndex = 0;
    else if (key === 'End') nextIndex = REGISTER_TABS.length - 1;
    else return;

    const nextTab = REGISTER_TABS[nextIndex];
    onSelectCategory(nextTab.id);
    tabRefs.current[nextIndex]?.focus();
  };

  const toggleMobileRecord = (id: string) => {
    setExpandedMobileIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handlePageSelect = (nextPage: number) => {
    onPageChange(nextPage);
    registerTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="project-register"
      ref={registerTopRef}
      className={styles.section}
      aria-labelledby="project-register-heading"
    >
      <div className="container">
        <div className={styles.headerBlock}>
          <div className={styles.headingRow}>
            <span className={styles.cyanSlash} aria-hidden="true" />
            <h2 id="project-register-heading" className={styles.heading}>
              COMPLETED PROJECT REGISTER
            </h2>
          </div>
          <p className={styles.supportingCopy}>
            Search the project record by work type, client, pipeline size or completion date.
          </p>
        </div>

        {/* Category Tabs + Search + Filter Toggle Bar */}
        <div className={styles.controlsBar}>
          <div
            role="tablist"
            aria-label="Project register categories"
            className={styles.tabList}
          >
            {REGISTER_TABS.map((tab, index) => {
              const selected = tab.id === activeCategory;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`register-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`register-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  className={`${styles.tabButton} ${selected ? styles.tabButtonActive : ''}`}
                  onClick={() => onSelectCategory(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(index, e.key)}
                >
                  <span>{tab.label}</span>
                  <span className={styles.tabCount}>({tab.count})</span>
                </button>
              );
            })}
          </div>

          <div className={styles.searchFilterGroup}>
            <div className={styles.searchWrap}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className={styles.searchIcon}
              >
                <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6" />
                <path
                  d="M11 11L14.2 14.2"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="square"
                />
              </svg>
              <label htmlFor="register-search-input" className="sr-only">
                Search projects in {activeTabMeta.label}
              </label>
              <input
                id="register-search-input"
                type="search"
                className={styles.searchInput}
                placeholder="Search projects, clients, or sizes..."
                value={filters.search}
                onChange={(e) =>
                  onFiltersChange({ ...filters, search: e.target.value })
                }
              />
              {filters.search && (
                <button
                  type="button"
                  className={styles.clearSearchButton}
                  aria-label="Clear search query"
                  onClick={() => onFiltersChange({ ...filters, search: '' })}
                >
                  ✕
                </button>
              )}
            </div>

            <button
              type="button"
              className={`${styles.filterToggle} ${
                filtersOpen || activeFilterCount > 0 ? styles.filterToggleActive : ''
              }`}
              aria-expanded={filtersOpen}
              aria-controls="register-contextual-filters"
              onClick={() => setFiltersOpen((prev) => !prev)}
            >
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className={styles.filterBadge}>{activeFilterCount}</span>
              )}
              <span aria-hidden="true">{filtersOpen ? '▴' : '▾'}</span>
            </button>
          </div>
        </div>

        {/* Contextual Filters Panel */}
        {filtersOpen && (
          <div
            id="register-contextual-filters"
            className={styles.filterPanel}
            aria-label={`Contextual filters for ${activeTabMeta.label}`}
          >
            <div className={styles.filterField}>
              <label htmlFor="filter-client" className={styles.filterLabel}>
                CLIENT
              </label>
              <select
                id="filter-client"
                className={styles.filterSelect}
                value={filters.client}
                onChange={(e) =>
                  onFiltersChange({ ...filters, client: e.target.value })
                }
              >
                <option value="">All clients ({filterOptions.clients.length})</option>
                {filterOptions.clients.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {filterOptions.years.length > 0 && (
              <div className={styles.filterField}>
                <label htmlFor="filter-year" className={styles.filterLabel}>
                  COMPLETION YEAR
                </label>
                <select
                  id="filter-year"
                  className={styles.filterSelect}
                  value={filters.year}
                  onChange={(e) =>
                    onFiltersChange({ ...filters, year: e.target.value })
                  }
                >
                  <option value="">All years</option>
                  {filterOptions.years.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {filterOptions.roles.length > 1 && (
              <div className={styles.filterField}>
                <label htmlFor="filter-role" className={styles.filterLabel}>
                  CONTRACTOR ROLE
                </label>
                <select
                  id="filter-role"
                  className={styles.filterSelect}
                  value={filters.role}
                  onChange={(e) =>
                    onFiltersChange({ ...filters, role: e.target.value })
                  }
                >
                  <option value="">All roles</option>
                  {filterOptions.roles.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {!isDredging && filterOptions.diameters.length > 0 && (
              <div className={styles.filterField}>
                <label htmlFor="filter-diameter" className={styles.filterLabel}>
                  PIPELINE DIAMETER
                </label>
                <select
                  id="filter-diameter"
                  className={styles.filterSelect}
                  value={filters.diameter}
                  onChange={(e) =>
                    onFiltersChange({ ...filters, diameter: e.target.value })
                  }
                >
                  <option value="">All diameters</option>
                  {filterOptions.diameters.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {!isDredging && filterOptions.pipelineTypes.length > 1 && (
              <div className={styles.filterField}>
                <label htmlFor="filter-type" className={styles.filterLabel}>
                  PIPELINE TYPE
                </label>
                <select
                  id="filter-type"
                  className={styles.filterSelect}
                  value={filters.pipelineType}
                  onChange={(e) =>
                    onFiltersChange({ ...filters, pipelineType: e.target.value })
                  }
                >
                  <option value="">All pipeline types</option>
                  {filterOptions.pipelineTypes.map((pt) => (
                    <option key={pt} value={pt}>
                      {pt}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {hasAnyActiveFilter && (
              <div className={styles.filterResetWrap}>
                <button
                  type="button"
                  className={styles.resetButton}
                  onClick={onResetFilters}
                >
                  RESET FILTERS
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab Panel */}
        <div
          id={`register-panel-${activeCategory}`}
          role="tabpanel"
          aria-labelledby={`register-tab-${activeCategory}`}
          className={styles.tabPanel}
        >
          <div className={styles.metaBar}>
            <p className={styles.resultCount} aria-live="polite">
              {totalMatches === 0
                ? `Showing 0 of ${rawRecords.length} project records (${activeTabMeta.label})`
                : `Showing ${rangeStart}–${rangeEnd} of ${totalMatches} project records (${activeTabMeta.label})`}
            </p>
            {hasAnyActiveFilter && !filtersOpen && (
              <button
                type="button"
                className={styles.inlineResetButton}
                onClick={onResetFilters}
              >
                Clear active search / filters
              </button>
            )}
          </div>

          {totalMatches === 0 ? (
            <div className={styles.emptyState}>
              <h3 className={styles.emptyTitle}>
                NO MATCHING RECORDS IN {activeTabMeta.label}
              </h3>
              <p className={styles.emptyText}>
                No project entries matched your current search term or selected filters in{' '}
                {activeTabMeta.label}. Try clearing your filters or switching to another register category above.
              </p>
              <button
                type="button"
                className={styles.emptyResetButton}
                onClick={onResetFilters}
              >
                CLEAR SEARCH &amp; FILTERS
              </button>
            </div>
          ) : (
            <>
              {/* Desktop & Tablet Semantic Data Table */}
              <div className={styles.desktopTableBlock}>
                <div className={styles.tableOuter}>
                  <table
                    className={`${styles.table} ${
                      isDredging ? styles.tableDredging : styles.tablePipeline
                    }`}
                  >
                    <caption className="sr-only">
                      {activeTabMeta.label} — {activeTabMeta.description}
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col" className={styles.colSn}>
                          S/N
                        </th>
                        <th scope="col" className={styles.colClient}>
                          CLIENT
                        </th>
                        <th scope="col" className={styles.colDesc}>
                          PROJECT DESCRIPTION
                        </th>
                        <th scope="col" className={styles.colRole}>
                          ROLE
                        </th>
                        {isDredging ? (
                          <th scope="col" className={styles.colDredgingDate}>
                            COMPLETION DATE
                          </th>
                        ) : (
                          <>
                            <th scope="col" className={styles.colStatus}>
                              STATUS / COMPLETION
                            </th>
                            <th scope="col" className={styles.colSize}>
                              PIPELINE SIZE
                            </th>
                            <th scope="col" className={styles.colTypeLength}>
                              PIPELINE TYPE / LENGTH
                            </th>
                          </>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {pageRecords.map((record) => {
                        const rowId = `register-row-${record.category}-${record.sn}`;
                        const isHighlighted = highlightedId === record.id;

                        if (!isPipelineRecord(record)) {
                          const dr = record as DredgingRegisterRecord;
                          const ongoing = !dr.completionDate.toLowerCase().includes('completed');
                          const statusParts = splitStatusDisplay(dr.completionDate);
                          return (
                            <tr
                              key={dr.id}
                              id={rowId}
                              data-highlighted={isHighlighted ? 'true' : undefined}
                              className={isHighlighted ? styles.highlightedRow : undefined}
                            >
                              <td className={styles.cellSn}>{dr.sn}</td>
                              <td className={styles.cellClient}>{dr.client}</td>
                              <td className={styles.cellDesc}>{dr.description}</td>
                              <td className={styles.cellRole}>{dr.role}</td>
                              <td className={styles.cellStatus}>
                                <div className={styles.statusStack}>
                                  <span
                                    className={`${styles.statusTag} ${
                                      ongoing ? styles.statusTagOngoing : ''
                                    }`}
                                  >
                                    {statusParts.badge}
                                  </span>
                                  {statusParts.detail && (
                                    <span className={styles.statusDetailNote}>
                                      {statusParts.detail}
                                    </span>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        }

                        const ongoing = !record.statusCompletion
                          .toLowerCase()
                          .includes('completed');
                        const statusParts = splitStatusDisplay(record.statusCompletion);
                        return (
                          <tr
                            key={record.id}
                            id={rowId}
                            data-highlighted={isHighlighted ? 'true' : undefined}
                            className={isHighlighted ? styles.highlightedRow : undefined}
                          >
                            <td className={styles.cellSn}>{record.sn}</td>
                            <td className={styles.cellClient}>{record.client}</td>
                            <td className={styles.cellDesc}>{record.description}</td>
                            <td className={styles.cellRole}>{record.role}</td>
                            <td className={styles.cellStatus}>
                              <div className={styles.statusStack}>
                                <span
                                  className={`${styles.statusTag} ${
                                    ongoing ? styles.statusTagOngoing : ''
                                  }`}
                                >
                                  {statusParts.badge}
                                </span>
                                {statusParts.detail && (
                                  <span className={styles.statusDetailNote}>
                                    {statusParts.detail}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className={styles.cellSize}>
                              {record.pipelineSize ? (
                                record.pipelineSize
                              ) : (
                                <span
                                  className={styles.mutedDash}
                                  aria-label="Not specified in source register"
                                >
                                  —
                                </span>
                              )}
                            </td>
                            <td className={styles.cellTypeLength}>
                              {record.pipelineTypeLength ? (
                                record.pipelineTypeLength
                              ) : (
                                <span
                                  className={styles.mutedDash}
                                  aria-label="Not specified in source register"
                                >
                                  —
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mobile Expandable Record List (< 768px) */}
              <div className={styles.mobileCardsBlock}>
                <ul className={styles.mobileList}>
                  {pageRecords.map((record) => {
                    const cardId = `register-card-${record.category}-${record.sn}`;
                    const panelId = `register-mobile-panel-${record.id}`;
                    const expanded =
                      Boolean(expandedMobileIds[record.id]) ||
                      highlightedId === record.id;
                    const dateLabel = isPipelineRecord(record)
                      ? record.statusCompletion
                      : record.completionDate;
                    const ongoing = !dateLabel.toLowerCase().includes('completed');
                    const statusParts = splitStatusDisplay(dateLabel);
                    const isHighlighted = highlightedId === record.id;

                    return (
                      <li
                        key={record.id}
                        id={cardId}
                        className={`${styles.mobileItem} ${
                          isHighlighted ? styles.mobileItemHighlighted : ''
                        }`}
                      >
                        <button
                          type="button"
                          className={styles.mobileTrigger}
                          aria-expanded={expanded}
                          aria-controls={panelId}
                          onClick={() => toggleMobileRecord(record.id)}
                        >
                          <div className={styles.mobileTopMeta}>
                            <span className={styles.mobileSn}>S/N {record.sn}</span>
                            <span
                              className={`${styles.statusTag} ${
                                ongoing ? styles.statusTagOngoing : ''
                              }`}
                            >
                              {statusParts.badge}
                            </span>
                            <span className={styles.mobilePlusMinus} aria-hidden="true">
                              {expanded ? '−' : '+'}
                            </span>
                          </div>

                          <div className={styles.mobileClient}>{record.client}</div>

                          {!expanded && (
                            <div className={styles.mobilePreview}>
                              {record.description}
                            </div>
                          )}

                          <div className={styles.mobileCompactLine}>
                            <span>{record.role}</span>
                            {isPipelineRecord(record) && record.pipelineSize && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{record.pipelineSize}</span>
                              </>
                            )}
                          </div>
                        </button>

                        {expanded && (
                          <div id={panelId} className={styles.mobileExpandedPanel}>
                            <p className={styles.mobileFullDesc}>{record.description}</p>
                            <dl className={styles.mobileDl}>
                              <div className={styles.mobileDlRow}>
                                <dt className={styles.mobileDt}>ROLE PLAYED</dt>
                                <dd className={styles.mobileDd}>{record.role}</dd>
                              </div>
                              <div className={styles.mobileDlRow}>
                                <dt className={styles.mobileDt}>
                                  {isPipelineRecord(record)
                                    ? 'STATUS / COMPLETION DATE'
                                    : 'COMPLETION DATE'}
                                </dt>
                                <dd className={styles.mobileDd}>{dateLabel}</dd>
                              </div>
                              {isPipelineRecord(record) && (
                                <>
                                  <div className={styles.mobileDlRow}>
                                    <dt className={styles.mobileDt}>PIPELINE SIZE</dt>
                                    <dd className={styles.mobileDd}>
                                      {record.pipelineSize || '—'}
                                    </dd>
                                  </div>
                                  <div className={styles.mobileDlRow}>
                                    <dt className={styles.mobileDt}>
                                      TYPE / LENGTH OF PIPELINE
                                    </dt>
                                    <dd className={styles.mobileDd}>
                                      {record.pipelineTypeLength || '—'}
                                    </dd>
                                  </div>
                                </>
                              )}
                            </dl>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </>
          )}

          {/* Pagination & Footer Summary */}
          <div className={styles.paginationFooter}>
            <span className={styles.paginationSummary}>
              {totalMatches === 0
                ? `0 records (${activeTabMeta.label})`
                : `Showing ${rangeStart}–${rangeEnd} of ${totalMatches} (${activeTabMeta.label})`}
            </span>

            {totalPages > 1 && (
              <nav
                aria-label="Project register pagination"
                className={styles.paginationNav}
              >
                <button
                  type="button"
                  className={styles.pageBtn}
                  disabled={safePage <= 1}
                  aria-label="Previous page"
                  onClick={() => handlePageSelect(safePage - 1)}
                >
                  ‹
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                  (pageNum) => {
                    const isCurrent = pageNum === safePage;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        className={`${styles.pageBtn} ${
                          isCurrent ? styles.pageBtnActive : ''
                        }`}
                        aria-label={`Page ${pageNum}`}
                        aria-current={isCurrent ? 'page' : undefined}
                        onClick={() => handlePageSelect(pageNum)}
                      >
                        {pageNum}
                      </button>
                    );
                  }
                )}

                <button
                  type="button"
                  className={styles.pageBtn}
                  disabled={safePage >= totalPages}
                  aria-label="Next page"
                  onClick={() => handlePageSelect(safePage + 1)}
                >
                  ›
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
