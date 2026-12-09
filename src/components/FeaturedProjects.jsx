import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectCard from './ProjectCard';

export default function FeaturedProjects() {
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id);
  const selectedIndex = PROJECTS.findIndex((p) => p.id === selectedId);
  const activeProject = PROJECTS[selectedIndex >= 0 ? selectedIndex : 0];

  const handleKeyDown = (event, index) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      const nextIndex = (index + 1) % PROJECTS.length;
      setSelectedId(PROJECTS[nextIndex].id);
      document.getElementById(`tab-${PROJECTS[nextIndex].id}`)?.focus();
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const prevIndex = (index - 1 + PROJECTS.length) % PROJECTS.length;
      setSelectedId(PROJECTS[prevIndex].id);
      document.getElementById(`tab-${PROJECTS[prevIndex].id}`)?.focus();
    }
  };

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 border-t border-hairline dark:border-dark-hairline"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-2 mb-8 sm:mb-10"
      >
        <span className="font-mono text-xs uppercase tracking-wider text-pro-blue dark:text-dark-pro-blue">
          Selected Systems
        </span>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-ink dark:text-dark-ink">
            Featured Projects.
          </h2>
          <p className="text-sm text-ink-muted dark:text-dark-ink-muted max-w-md">
            Hands-on SAP RAP, ABAP Cloud, and Core ABAP applications built with Clean Core and Data Dictionary principles.
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Project Selector */}
        <div
          role="tablist"
          aria-label="Project selector"
          className="lg:col-span-5 flex flex-col gap-3"
        >
          {PROJECTS.map((project, index) => {
            const isSelected = project.id === activeProject.id;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                id={`tab-${project.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${project.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedId(project.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`focus-pro text-left rounded-tile p-5 border transition-all duration-200 group ${
                  isSelected
                    ? 'bg-titanium-elevated dark:bg-dark-titanium-elevated border-pro-blue dark:border-dark-pro-blue shadow-apple dark:shadow-apple-dark'
                    : 'bg-titanium dark:bg-dark-titanium border-hairline dark:border-dark-hairline hover:bg-titanium-hover dark:hover:bg-dark-titanium-hover'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] uppercase tracking-wider ${
                      isSelected
                        ? 'text-pro-blue dark:text-dark-pro-blue'
                        : 'text-ink-muted dark:text-dark-ink-muted'
                    }`}
                  >
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="px-2 py-0.5 rounded-pill bg-pro-blue/10 dark:bg-dark-pro-blue/15 text-pro-blue dark:text-dark-pro-blue text-[10px] font-semibold">
                      Featured
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 mt-1.5">
                  <h3 className="font-display font-bold text-base sm:text-lg text-ink dark:text-dark-ink">
                    {project.title}
                  </h3>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected
                        ? 'text-pro-blue dark:text-dark-pro-blue translate-x-0.5'
                        : 'text-ink-muted dark:text-dark-ink-muted group-hover:translate-x-0.5'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <p className="text-xs text-ink-muted dark:text-dark-ink-muted mt-1.5 leading-relaxed">
                  {project.shortSummary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Project Detail Stage */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <ProjectCard key={activeProject.id} project={activeProject} />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
