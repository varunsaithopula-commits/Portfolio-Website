import React, { useEffect, useState } from 'react';
import { Github, Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Navbar({ isDark, onToggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#overview');

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace('#', ''));
    const observers = [];

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-25% 0px -60% 0px',
      threshold: 0.01,
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        observers.push(el);
      }
    });

    return () => {
      observers.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 pro-glass border-b border-hairline/80 dark:border-dark-hairline/90 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <a
          href="#top"
          className="focus-pro inline-flex items-center gap-2.5 rounded-pill py-1 pr-2 group"
          aria-label="Varun Sai Home"
        >
          <span className="w-7 h-7 rounded-lg bg-ink dark:bg-dark-ink text-ground dark:text-dark-ground font-display font-extrabold text-xs tracking-tight flex items-center justify-center shadow-sm group-hover:bg-pro-blue dark:group-hover:bg-dark-pro-blue dark:group-hover:text-white transition-colors">
            {PERSONAL_INFO.initials}
          </span>
          <span className="font-display font-bold text-sm sm:text-[15px] tracking-tight text-ink dark:text-dark-ink">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`focus-pro rounded-pill px-2.5 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? 'text-pro-blue dark:text-dark-pro-blue bg-pro-blue/10 dark:bg-dark-pro-blue/15'
                    : 'text-ink-muted dark:text-dark-ink-muted hover:text-ink dark:hover:text-dark-ink'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-pro inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-titanium dark:bg-dark-titanium-elevated border border-hairline dark:border-dark-hairline text-xs font-medium text-ink dark:text-dark-ink hover:bg-titanium-hover dark:hover:bg-dark-titanium-hover transition-colors"
            aria-label="Visit Varun Sai GitHub profile (opens in a new tab)"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">GitHub</span>
            <ArrowUpRight className="w-3 h-3 text-ink-muted dark:text-dark-ink-muted hidden sm:inline" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            className="focus-pro inline-flex items-center justify-center w-8 h-8 rounded-pill bg-titanium dark:bg-dark-titanium-elevated border border-hairline dark:border-dark-hairline text-ink dark:text-dark-ink hover:bg-titanium-hover dark:hover:bg-dark-titanium-hover transition-colors"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-dark-pro-blue" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-ink-muted" aria-hidden="true" />
            )}
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="focus-pro lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-pill bg-titanium dark:bg-dark-titanium-elevated border border-hairline dark:border-dark-hairline text-ink dark:text-dark-ink hover:bg-titanium-hover dark:hover:bg-dark-titanium-hover transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden border-t border-hairline dark:border-dark-hairline bg-ground/95 dark:bg-dark-ground/95 backdrop-blur-xl px-4 py-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1 max-w-6xl mx-auto">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className={`focus-pro rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-titanium dark:bg-dark-titanium-elevated text-pro-blue dark:text-dark-pro-blue'
                      : 'text-ink dark:text-dark-ink hover:bg-titanium dark:hover:bg-dark-titanium'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
