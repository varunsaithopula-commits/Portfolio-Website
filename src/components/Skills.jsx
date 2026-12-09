import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Code2, Database } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const groupIcons = {
  sap: Cloud,
  'programming-web': Code2,
  'databases-tools': Database,
};

export default function Skills() {
  const featuredGroup = SKILL_GROUPS.find((g) => g.featured);
  const secondaryGroups = SKILL_GROUPS.filter((g) => !g.featured);

  return (
    <section
      id="skills"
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
          Technical Skills
        </span>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-ink dark:text-dark-ink">
            Core Engineering Stack.
          </h2>
          <p className="text-sm text-ink-muted dark:text-dark-ink-muted max-w-md">
            Centered on SAP ABAP Cloud and SAP RAP back-end engineering, supported by web APIs and relational databases.
          </p>
        </div>
      </motion.div>

      <div className="flex flex-col gap-6">
        {/* Featured SAP Technologies Card (Visual Priority) */}
        {featuredGroup && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-bento bg-titanium dark:bg-dark-titanium border border-pro-blue/35 dark:border-dark-pro-blue/35 p-6 sm:p-8 shadow-apple dark:shadow-apple-dark"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-hairline dark:border-dark-hairline">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-pro-blue dark:bg-dark-pro-blue text-on-pro-blue dark:text-dark-on-pro-blue flex items-center justify-center shrink-0">
                  <Cloud className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-pro-blue dark:text-dark-pro-blue">
                    {featuredGroup.eyebrow}
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-ink dark:text-dark-ink mt-0.5">
                    {featuredGroup.title}
                  </h3>
                </div>
              </div>
              <p className="text-sm text-ink-muted dark:text-dark-ink-muted max-w-md leading-relaxed">
                {featuredGroup.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-6">
              {featuredGroup.skills.map((skill) => {
                const isPrimary = featuredGroup.primarySkills.includes(skill);
                return (
                  <span
                    key={skill}
                    className={`px-3.5 py-2 rounded-pill text-xs sm:text-[13px] transition-colors ${
                      isPrimary
                        ? 'bg-pro-blue dark:bg-dark-pro-blue text-on-pro-blue dark:text-dark-on-pro-blue font-semibold shadow-sm'
                        : 'bg-titanium-elevated dark:bg-dark-titanium-elevated border border-hairline dark:border-dark-hairline text-ink dark:text-dark-ink font-medium'
                    }`}
                  >
                    {skill}
                  </span>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Secondary Skill Groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryGroups.map((group, idx) => {
            const Icon = groupIcons[group.id] || Code2;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-bento bg-titanium dark:bg-dark-titanium border border-hairline dark:border-dark-hairline p-6 sm:p-7 flex flex-col gap-5"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-titanium-elevated dark:bg-dark-titanium-elevated border border-hairline dark:border-dark-hairline text-ink dark:text-dark-ink flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-pro-blue dark:text-dark-pro-blue" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-dark-ink-muted">
                      {group.eyebrow}
                    </span>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-ink dark:text-dark-ink">
                      {group.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-ink-muted dark:text-dark-ink-muted leading-relaxed">
                  {group.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto pt-1">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-pill bg-titanium-elevated dark:bg-dark-titanium-elevated border border-hairline dark:border-dark-hairline text-ink dark:text-dark-ink text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
