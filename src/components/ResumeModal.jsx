import React, { useEffect, useRef } from 'react';
import { Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocusedElement = document.activeElement;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocusedElement instanceof HTMLElement) {
        previouslyFocusedElement.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="print-modal-root fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/50 dark:bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="print-only-resume w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-bento bg-ground text-ink border border-hairline shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar (hidden when printing) */}
        <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-titanium/95 backdrop-blur-md border-b border-hairline">
          <div>
            <h2 id="resume-modal-title" className="font-display font-bold text-sm text-ink">
              Resume Preview — {PERSONAL_INFO.name}
            </h2>
            <p className="text-xs text-ink-muted">
              Save or print directly as a PDF document.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="focus-pro inline-flex items-center gap-1.5 px-4 py-2 rounded-pill bg-pro-blue text-on-pro-blue text-xs font-semibold hover:bg-pro-blue-hover transition-colors"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              ref={closeButtonRef}
              aria-label="Close resume preview"
              className="focus-pro inline-flex items-center justify-center w-8 h-8 rounded-pill bg-titanium-elevated border border-hairline text-ink hover:bg-titanium-hover transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Crisp Resume Sheet */}
        <div className="p-6 sm:p-10 flex flex-col gap-6 text-ink bg-ground">
          <header className="text-center border-b border-hairline pb-4">
            <h1 className="font-display font-extrabold text-2xl tracking-tight uppercase">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-xs font-semibold text-pro-blue mt-1 uppercase tracking-wide">
              {PERSONAL_INFO.headline}
            </p>
            <p className="text-xs text-ink-muted mt-2">
              {PERSONAL_INFO.location} | {PERSONAL_INFO.phones[0].display} |{' '}
              {PERSONAL_INFO.phones[1].display} | {PERSONAL_INFO.email}
            </p>
            <p className="text-xs text-ink-muted mt-0.5">
              GitHub: {PERSONAL_INFO.githubUrl.replace(/^https?:\/\//, '')} | LinkedIn:{' '}
              {PERSONAL_INFO.linkedinUrl.replace(/^https?:\/\//, '')}
            </p>
          </header>

          <section className="flex flex-col gap-1.5">
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-ink border-b border-hairline pb-1">
              Professional Summary
            </h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              {PERSONAL_INFO.intro.join(' ')}
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-ink border-b border-hairline pb-1">
              Technical Skills
            </h3>
            <div className="flex flex-col gap-1 text-xs text-ink-muted">
              {SKILL_GROUPS.map((group) => (
                <p key={group.id}>
                  <span className="font-semibold text-ink">{group.title}:</span>{' '}
                  {group.skills.join(', ')}
                </p>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-ink border-b border-hairline pb-1">
              Projects
            </h3>
            {PROJECTS.map((project) => (
              <div key={project.id} className="flex flex-col gap-1">
                <p className="text-xs font-bold text-ink">
                  {project.title}{' '}
                  <span className="font-normal text-ink-muted">
                    | {project.technologies.join(', ')}
                  </span>
                </p>
                <ul className="list-disc pl-4 flex flex-col gap-0.5 text-xs text-ink-muted">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="flex flex-col gap-1.5">
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-ink border-b border-hairline pb-1">
              Certifications
            </h3>
            <ul className="list-disc pl-4 flex flex-col gap-0.5 text-xs text-ink-muted">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.id}>
                  <span className="font-semibold text-ink">{cert.title}</span> | {cert.provider} ({cert.issued})
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-1.5">
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-ink border-b border-hairline pb-1">
              Education
            </h3>
            <div className="flex flex-col gap-1 text-xs text-ink-muted">
              {EDUCATION.map((edu) => (
                <p key={edu.id}>
                  <span className="font-semibold text-ink">{edu.institution}</span> — {edu.degree} |{' '}
                  {edu.period} · {edu.scoreOrStatus}
                </p>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-1">
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-ink border-b border-hairline pb-1">
              Languages
            </h3>
            <p className="text-xs text-ink-muted">{PERSONAL_INFO.languages.join(', ')}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
