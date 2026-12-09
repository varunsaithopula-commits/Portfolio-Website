import React from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, ExternalLink, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function Certifications() {
  const featuredCert = CERTIFICATIONS.find((cert) => cert.featured);
  const otherCerts = CERTIFICATIONS.filter((cert) => !cert.featured);

  return (
    <section
      id="credentials"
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
          Certifications &amp; Credentials
        </span>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-ink dark:text-dark-ink">
            Verified Credentials.
          </h2>
          <p className="text-sm text-ink-muted dark:text-dark-ink-muted max-w-md">
            Every certificate links directly to its official external verification page.
          </p>
        </div>
      </motion.div>

      <div className="flex flex-col gap-6">
        {/* Featured SAP Certification */}
        {featuredCert && (
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-bento bg-titanium dark:bg-dark-titanium border border-pro-blue/40 dark:border-dark-pro-blue/40 p-6 sm:p-8 shadow-apple dark:shadow-apple-dark"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-pro-blue dark:bg-dark-pro-blue text-on-pro-blue dark:text-dark-on-pro-blue text-xs font-semibold">
                    <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{featuredCert.badgeLabel}</span>
                  </span>
                  <span className="font-mono text-xs text-ink-muted dark:text-dark-ink-muted">
                    {featuredCert.provider} · {featuredCert.issued}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl text-ink dark:text-dark-ink leading-snug">
                  {featuredCert.title}
                </h3>

                <p className="font-mono text-xs text-ink-muted dark:text-dark-ink-muted">
                  {featuredCert.focus}
                </p>
              </div>

              <div className="flex items-center shrink-0">
                <a
                  href={featuredCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-pro inline-flex items-center justify-center gap-2 px-5 py-3 rounded-pill bg-pro-blue dark:bg-dark-pro-blue text-on-pro-blue dark:text-dark-on-pro-blue text-sm font-semibold hover:bg-pro-blue-hover dark:hover:bg-dark-pro-blue-hover transition-colors shadow-sm"
                  aria-label={`View Certificate for ${featuredCert.title} on ${featuredCert.verificationSource} (opens in a new tab)`}
                >
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>View Certificate</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherCerts.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-bento bg-titanium dark:bg-dark-titanium border border-hairline dark:border-dark-hairline p-6 flex flex-col justify-between gap-5 transition-shadow hover:shadow-apple dark:hover:shadow-apple-dark"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-pro-blue dark:text-dark-pro-blue uppercase tracking-wider">
                    <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{cert.provider}</span>
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted dark:text-dark-ink-muted">
                    {cert.issued}
                  </span>
                </div>

                <h3 className="font-display font-bold text-base sm:text-[17px] text-ink dark:text-dark-ink leading-snug">
                  {cert.title}
                </h3>

                <p className="text-xs text-ink-muted dark:text-dark-ink-muted leading-relaxed">
                  {cert.focus}
                </p>
              </div>

              <div className="pt-4 border-t border-hairline dark:border-dark-hairline flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-ink-muted dark:text-dark-ink-muted truncate">
                  {cert.verificationSource}
                </span>
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-pro whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-pill bg-titanium-elevated dark:bg-dark-titanium-elevated border border-hairline dark:border-dark-hairline text-pro-blue dark:text-dark-pro-blue text-xs font-semibold hover:bg-titanium-hover dark:hover:bg-dark-titanium-hover transition-colors"
                  aria-label={`View Certificate for ${cert.title} (opens in a new tab)`}
                >
                  <span>View Certificate</span>
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
