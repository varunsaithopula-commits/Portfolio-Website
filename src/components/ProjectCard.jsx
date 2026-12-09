import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Github,
  Layers,
  Monitor,
} from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <motion.article
      key={project.id}
      role="tabpanel"
      id={`panel-${project.id}`}
      aria-labelledby={`tab-${project.id}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-bento bg-titanium dark:bg-dark-titanium border border-hairline dark:border-dark-hairline p-6 sm:p-8 shadow-apple dark:shadow-apple-dark flex flex-col gap-6"
    >
      {/* Card Header */}
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-pro-blue dark:text-dark-pro-blue">
            {project.category}
          </span>
          {project.featured && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-pill bg-pro-blue/10 dark:bg-dark-pro-blue/15 border border-pro-blue/25 dark:border-dark-pro-blue/30 text-pro-blue dark:text-dark-pro-blue text-[11px] font-semibold">
              {project.badge}
            </span>
          )}
        </div>

        <h3 className="font-display font-bold text-2xl sm:text-[28px] tracking-tight text-ink dark:text-dark-ink leading-tight">
          {project.title}
        </h3>

        <p className="text-sm sm:text-[15px] text-ink-muted dark:text-dark-ink-muted leading-relaxed">
          {project.description}
        </p>
      </div>

      {/* System Architecture Pipeline */}
      {project.architectureFlow && project.architectureFlow.length > 0 && (
        <div className="rounded-tile bg-titanium-elevated dark:bg-dark-titanium-elevated border border-hairline dark:border-dark-hairline p-4">
          <div className="flex items-center gap-1.5 mb-2.5">
            <Layers className="w-3.5 h-3.5 text-pro-blue dark:text-dark-pro-blue" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-dark-ink-muted">
              System Architecture Layers
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {project.architectureFlow.map((layer, index) => (
              <React.Fragment key={layer}>
                <span className="px-2.5 py-1 rounded-lg bg-titanium dark:bg-dark-titanium border border-hairline/80 dark:border-dark-hairline font-mono text-[11px] font-medium text-ink dark:text-dark-ink">
                  {layer}
                </span>
                {index < project.architectureFlow.length - 1 && (
                  <ChevronRight
                    className="w-3.5 h-3.5 text-ink-muted dark:text-dark-ink-muted shrink-0"
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Key Implementation Details */}
      <div className="flex flex-col gap-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-dark-ink-muted">
          Key Implementation Details
        </span>
        <ul className="flex flex-col gap-2.5">
          {project.highlights.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-sm text-ink-muted dark:text-dark-ink-muted leading-relaxed"
            >
              <CheckCircle2
                className="w-4 h-4 text-pro-blue dark:text-dark-pro-blue shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Technology Tags */}
      <div className="flex flex-wrap gap-2 pt-4 border-t border-hairline dark:border-dark-hairline">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 rounded-pill bg-titanium-elevated dark:bg-dark-titanium-elevated border border-hairline dark:border-dark-hairline text-ink dark:text-dark-ink text-xs font-medium"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Optional Repository Button (only when a verified repository URL is provided) */}
      {project.repoUrl && (
        <div className="pt-1">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-pro inline-flex items-center gap-2 px-4 py-2 rounded-pill bg-ink dark:bg-dark-ink text-ground dark:text-dark-ground text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            <span>View Repository</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      )}

      {/* Honest Screenshot / Preview Slot (Placeholder when no screenshots exist) */}
      {project.screenshots && project.screenshots.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {project.screenshots.map((shot) => (
            <figure
              key={shot.src}
              className="rounded-tile overflow-hidden border border-hairline dark:border-dark-hairline bg-titanium-elevated dark:bg-dark-titanium-elevated"
            >
              <img
                src={shot.src}
                alt={shot.alt}
                className="w-full h-40 object-cover"
                loading="lazy"
              />
              {shot.caption && (
                <figcaption className="px-3 py-2 text-xs text-ink-muted dark:text-dark-ink-muted">
                  {shot.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      ) : (
        <div className="rounded-tile border border-dashed border-hairline dark:border-dark-hairline bg-ground/60 dark:bg-dark-ground/40 px-4 py-3.5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-titanium dark:bg-dark-titanium-elevated border border-hairline dark:border-dark-hairline flex items-center justify-center shrink-0">
            <Monitor className="w-4 h-4 text-ink-muted dark:text-dark-ink-muted" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-medium text-ink dark:text-dark-ink">
              System Preview Placeholder
            </span>
            <span className="text-[11px] text-ink-muted dark:text-dark-ink-muted">
              SAP ADT &amp; Fiori preview screenshots are not attached yet; add verified captures when ready.
            </span>
          </div>
        </div>
      )}
    </motion.article>
  );
}
