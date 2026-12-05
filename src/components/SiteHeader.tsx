'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { HEADER_NAV } from '@/content/homepage';
import { EnikkomLogo } from './EnikkomLogo';
import { ArrowUpRightIcon } from './CapabilityIcons';
import { useBriefing } from './BriefingProvider';
import styles from './SiteHeader.module.css';

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const isServices = pathname === '/services' || pathname.startsWith('/services/');
  const isCompanyIntro =
    pathname === '/company-introduction' ||
    pathname.startsWith('/company-introduction/');
  const isManagementTeam =
    pathname === '/management-team' || pathname.startsWith('/management-team/');
  const isPortfolio =
    pathname === '/portfolio' || pathname.startsWith('/portfolio/');

  const { openBriefing } = useBriefing();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutMenuOpen, setAboutMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeMenuRef = useRef<HTMLButtonElement>(null);
  const aboutDropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (window.scrollY < 180) {
        setActiveSection('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const sectionIds = [
      'capabilities',
      'projects',
      'track-record',
      'group-entities',
      'technical-briefing',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 180) {
          setActiveSection('');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (!aboutMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAboutMenuOpen(false);
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (
        aboutDropdownRef.current &&
        !aboutDropdownRef.current.contains(event.target as Node)
      ) {
        setAboutMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onPointerDown);
    };
  }, [aboutMenuOpen]);

  const handleCloseMobile = () => {
    setMobileOpen(false);
    toggleRef.current?.focus();
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logoLink} aria-label="HDDTEL homepage">
          <EnikkomLogo variant="light" className={styles.logo} />
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          <ul className={styles.navList}>
            {HEADER_NAV.map((item) => {
              const isActive =
                item.id === 'nav-capabilities'
                  ? isServices || (isHome && activeSection === item.sectionId)
                  : item.id === 'nav-projects'
                    ? isPortfolio || (isHome && activeSection === item.sectionId)
                    : item.id === 'nav-about'
                      ? isCompanyIntro ||
                        isManagementTeam ||
                        (isHome && activeSection === item.sectionId)
                      : isHome && activeSection === item.sectionId;

              if (item.action.kind === 'briefing') {
                const scope = item.action.scope;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                      onClick={() => openBriefing(scope)}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              }

              if (item.action.kind === 'dropdown') {
                const dropdownItems = item.action.items;
                return (
                  <li
                    key={item.id}
                    ref={aboutDropdownRef}
                    className={styles.dropdownWrapper}
                  >
                    <button
                      type="button"
                      className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                      aria-haspopup="menu"
                      aria-expanded={aboutMenuOpen}
                      aria-controls="about-desktop-menu"
                      onClick={() => setAboutMenuOpen((prev) => !prev)}
                    >
                      <span>{item.label}</span>
                      <span className={styles.chevron} aria-hidden="true">
                        ▾
                      </span>
                    </button>

                    {aboutMenuOpen && (
                      <div
                        id="about-desktop-menu"
                        role="menu"
                        className={styles.dropdownMenu}
                      >
                        {dropdownItems.map((subItem) => {
                          const isCurrent =
                            (subItem.href === '/company-introduction' && isCompanyIntro) ||
                            (subItem.href === '/management-team' && isManagementTeam);
                          return (
                            <Link
                              key={subItem.href}
                              href={subItem.href}
                              role="menuitem"
                              aria-current={isCurrent ? 'page' : undefined}
                              className={`${styles.dropdownLink} ${
                                isCurrent ? styles.dropdownLinkActive : ''
                              }`}
                              onClick={() => setAboutMenuOpen(false)}
                            >
                              <span>{subItem.label}</span>
                              <ArrowUpRightIcon className={styles.dropdownArrow} />
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.id}>
                  <Link
                    href={item.action.href}
                    aria-current={
                      (item.id === 'nav-capabilities' && isServices) ||
                      (item.id === 'nav-projects' && isPortfolio)
                        ? 'page'
                        : undefined
                    }
                    className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.rightActions}>
          <span className={styles.verticalDivider} aria-hidden="true" />
          <button
            type="button"
            className={styles.ctaButton}
            onClick={() => openBriefing('Tender & Bid Pre-Qualification')}
          >
            <span>INITIATE TENDER</span>
            <ArrowUpRightIcon />
          </button>

          <button
            ref={toggleRef}
            type="button"
            className={styles.menuToggle}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className={styles.menuBars} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className={styles.mobileDrawer}
          role="dialog"
          aria-modal="false"
          aria-label="Mobile navigation"
        >
          <div className={`container ${styles.mobileDrawerInner}`}>
            <div className={styles.mobileHeaderRow}>
              <span className={styles.mobileLabel}>NAVIGATION</span>
              <button
                ref={closeMenuRef}
                type="button"
                className={styles.mobileClose}
                onClick={handleCloseMobile}
                aria-label="Close navigation menu"
              >
                ✕
              </button>
            </div>
            <ul className={styles.mobileNavList}>
              {HEADER_NAV.map((item) => {
                if (item.action.kind === 'briefing') {
                  const scope = item.action.scope;
                  return (
                    <li key={item.id} className={styles.mobileNavRow}>
                      <button
                        type="button"
                        className={styles.mobileNavLink}
                        onClick={() => {
                          setMobileOpen(false);
                          openBriefing(scope);
                        }}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRightIcon className={styles.mobileNavArrow} />
                      </button>
                    </li>
                  );
                }

                if (item.action.kind === 'dropdown') {
                  return (
                    <li key={item.id} className={styles.mobileNavRow}>
                      <div className={styles.mobileGroupHeader}>{item.label}</div>
                      <ul className={styles.mobileSubList}>
                        {item.action.items.map((subItem) => (
                          <li key={subItem.href}>
                            <Link
                              href={subItem.href}
                              className={styles.mobileSubLink}
                              onClick={() => setMobileOpen(false)}
                            >
                              <span>{subItem.label}</span>
                              <ArrowUpRightIcon className={styles.mobileNavArrow} />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                }

                return (
                  <li key={item.id} className={styles.mobileNavRow}>
                    <Link
                      href={item.action.href}
                      className={styles.mobileNavLink}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRightIcon className={styles.mobileNavArrow} />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              className={styles.mobileCta}
              onClick={() => {
                setMobileOpen(false);
                openBriefing('Tender & Bid Pre-Qualification');
              }}
            >
              <span>INITIATE TENDER</span>
              <ArrowUpRightIcon />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
