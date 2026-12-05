'use client';

import { useCallback, useState } from 'react';
import type { RegisterCategory } from '@/content/portfolioRegisterData';
import { PortfolioMetricsStrip } from './PortfolioMetricsStrip';
import { SelectedProjectsGallery } from './SelectedProjectsGallery';
import {
  CompletedProjectRegister,
  EMPTY_REGISTER_FILTERS,
  getRecordsForCategory,
  type RegisterFilterState,
} from './CompletedProjectRegister';

export function PortfolioInteractiveShell() {
  const [activeCategory, setActiveCategory] = useState<RegisterCategory>('hdd');
  const [page, setPage] = useState<number>(1);
  const [filters, setFilters] = useState<RegisterFilterState>(EMPTY_REGISTER_FILTERS);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const handleSelectCategory = useCallback((category: RegisterCategory) => {
    setActiveCategory(category);
    setPage(1);
    setFilters(EMPTY_REGISTER_FILTERS);
    setHighlightedId(null);
  }, []);

  const handleJumpMetric = useCallback((category: RegisterCategory) => {
    setActiveCategory(category);
    setPage(1);
    setFilters(EMPTY_REGISTER_FILTERS);
    setHighlightedId(null);
    const el = document.getElementById('project-register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleFiltersChange = useCallback((next: RegisterFilterState) => {
    setFilters(next);
    setPage(1);
    setHighlightedId(null);
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters(EMPTY_REGISTER_FILTERS);
    setPage(1);
    setHighlightedId(null);
  }, []);

  const handleLocateInRegister = useCallback(
    (category: RegisterCategory, sn: number) => {
      const list = getRecordsForCategory(category);
      const idx = list.findIndex((r) => r.sn === sn);
      const targetPage = idx >= 0 ? Math.floor(idx / 10) + 1 : 1;
      const targetId = `${category}-${sn}`;

      setActiveCategory(category);
      setFilters(EMPTY_REGISTER_FILTERS);
      setPage(targetPage);
      setHighlightedId(targetId);

      window.setTimeout(() => {
        const rowId = `register-row-${category}-${sn}`;
        const mobileId = `register-card-${category}-${sn}`;
        const target =
          document.getElementById(rowId) ||
          document.getElementById(mobileId) ||
          document.getElementById('project-register');
        target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 90);
    },
    []
  );

  return (
    <>
      <PortfolioMetricsStrip
        activeCategory={activeCategory}
        onSelectCategory={handleJumpMetric}
      />
      <SelectedProjectsGallery onLocateInRegister={handleLocateInRegister} />
      <CompletedProjectRegister
        activeCategory={activeCategory}
        page={page}
        filters={filters}
        highlightedId={highlightedId}
        onSelectCategory={handleSelectCategory}
        onPageChange={setPage}
        onFiltersChange={handleFiltersChange}
        onResetFilters={handleResetFilters}
      />
    </>
  );
}
