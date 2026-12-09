import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section
      id="education"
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
          Academic Record
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-ink dark:text-dark-ink">
          Education.
        </h2>
      </motion.div>

      <div className="relative flex flex-col gap-4 pl-6 sm:pl-8 before:content-[''] before:absolute before:left-[9px] sm:before:left-[11px] before:top-4 before:bottom-4 before:w-px before:bg-hairline dark:before:bg-dark-hairline">
        {EDUCATION.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.38,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative rounded-bento bg-titanium dark:bg-dark-titanium border border-hairline dark:border-dark-hairline p-6 sm:p-7 transition-shadow hover:shadow-apple dark:hover:shadow-apple-dark"
          >
            {/* Timeline Marker */}
            <span
              aria-hidden="true"
              className={`absolute -left-[22px] sm:-left-[28px] top-7 w-3 h-3 rounded-full border-2 ${
                item.current
                  ? 'bg-pro-blue dark:bg-dark-pro-blue border-ground dark:border-dark-ground ring-4 ring-pro-blue/15 dark:ring-dark-pro-blue/20'
                  : 'bg-titanium-elevated dark:bg-dark-titanium-elevated border-hairline dark:border-dark-hairline'
              }`}
            />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`font-mono text-xs font-medium tabular-nums ${
                      item.current
                        ? 'text-pro-blue dark:text-dark-pro-blue'
                        : 'text-ink-muted dark:text-dark-ink-muted'
                    }`}
                  >
                    {item.period}
                  </span>
                  {item.current && (
                    <span className="px-2.5 py-0.5 rounded-pill bg-pro-blue/10 dark:bg-dark-pro-blue/15 text-pro-blue dark:text-dark-pro-blue text-[11px] font-semibold">
                      Undergraduate · Class of 2027
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold text-lg sm:text-xl text-ink dark:text-dark-ink">
                  {item.degree}
                </h3>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-muted dark:text-dark-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-pro-blue dark:text-dark-pro-blue shrink-0" aria-hidden="true" />
                    <span>{item.institution}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.location}</span>
                  </span>
                </div>
              </div>

              <div className="shrink-0">
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-pill bg-titanium-elevated dark:bg-dark-titanium-elevated border border-hairline dark:border-dark-hairline font-mono text-xs font-medium text-ink dark:text-dark-ink tabular-nums">
                  {item.scoreOrStatus}
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
