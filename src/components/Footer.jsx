import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-hairline dark:border-dark-hairline py-10 px-4 sm:px-6 bg-ground dark:bg-dark-ground">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-sm text-ink dark:text-dark-ink">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-hairline dark:text-dark-hairline" aria-hidden="true">
              ·
            </span>
            <span className="text-xs text-ink-muted dark:text-dark-ink-muted">
              {PERSONAL_INFO.location}
            </span>
          </div>
          <p className="text-xs text-ink-muted dark:text-dark-ink-muted">
            {`© ${currentYear} ${PERSONAL_INFO.name}. All rights reserved.`}
          </p>
        </div>

        <nav aria-label="Footer social and contact links" className="flex items-center gap-6">
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-pro text-xs font-medium text-pro-blue dark:text-dark-pro-blue hover:underline"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-pro text-xs font-medium text-pro-blue dark:text-dark-pro-blue hover:underline"
          >
            LinkedIn
          </a>
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PERSONAL_INFO.email)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-pro text-xs font-medium text-pro-blue dark:text-dark-pro-blue hover:underline"
          >
            Email
          </a>
        </nav>
      </div>
    </footer>
  );
}
