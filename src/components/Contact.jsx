import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const email = PERSONAL_INFO.email;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 border-t border-hairline dark:border-dark-hairline"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-bento bg-titanium dark:bg-dark-titanium border border-hairline dark:border-dark-hairline p-7 sm:p-10 lg:p-12 shadow-apple dark:shadow-apple-dark"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: CTA & Action Buttons */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-pro-blue dark:text-dark-pro-blue">
                Contact
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-ink dark:text-dark-ink text-balance">
                Let&apos;s build something meaningful.
              </h2>
              <p className="text-base text-ink-muted dark:text-dark-ink-muted leading-relaxed max-w-xl">
                Interested in SAP ABAP, ABAP Cloud, and enterprise application development? Let&apos;s connect.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PERSONAL_INFO.email)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-pro inline-flex items-center justify-center gap-2 px-5 py-3 rounded-pill bg-pro-blue dark:bg-dark-pro-blue text-on-pro-blue dark:text-dark-on-pro-blue text-sm font-semibold hover:bg-pro-blue-hover dark:hover:bg-dark-pro-blue-hover transition-colors shadow-sm"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`focus-pro inline-flex items-center justify-center gap-2 px-5 py-3 rounded-pill border text-sm font-medium transition-colors ${
                  copied
                    ? 'bg-pro-blue/10 dark:bg-dark-pro-blue/15 border-pro-blue dark:border-dark-pro-blue text-pro-blue dark:text-dark-pro-blue'
                    : 'bg-titanium-elevated dark:bg-dark-titanium-elevated border-hairline dark:border-dark-hairline text-ink dark:text-dark-ink hover:bg-titanium-hover dark:hover:bg-dark-titanium-hover'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-ink-muted dark:text-dark-ink-muted" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-pro inline-flex items-center justify-center gap-2 px-5 py-3 rounded-pill bg-titanium-elevated dark:bg-dark-titanium-elevated border border-hairline dark:border-dark-hairline text-ink dark:text-dark-ink text-sm font-medium hover:bg-titanium-hover dark:hover:bg-dark-titanium-hover transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
                <ExternalLink className="w-3.5 h-3.5 text-ink-muted dark:text-dark-ink-muted" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-pro inline-flex items-center justify-center gap-2 px-5 py-3 rounded-pill bg-titanium-elevated dark:bg-dark-titanium-elevated border border-hairline dark:border-dark-hairline text-ink dark:text-dark-ink text-sm font-medium hover:bg-titanium-hover dark:hover:bg-dark-titanium-hover transition-colors"
              >
                <Linkedin className="w-4 h-4 text-pro-blue dark:text-dark-pro-blue" aria-hidden="true" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5 text-ink-muted dark:text-dark-ink-muted" aria-hidden="true" />
              </a>
            </div>

            <span className="sr-only" aria-live="polite">
              {copied ? `Copied ${PERSONAL_INFO.email} to clipboard` : ''}
            </span>
          </div>

          {/* Right: Direct Contact Details Card */}
          <div className="lg:col-span-5">
            <div className="rounded-tile bg-titanium-elevated dark:bg-dark-titanium-elevated border border-hairline dark:border-dark-hairline p-6 flex flex-col gap-4">
              <div className="flex flex-col gap-1 pb-3 border-b border-hairline dark:border-dark-hairline">
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-dark-ink-muted">
                  Direct Email
                </span>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PERSONAL_INFO.email)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-pro text-sm sm:text-base font-medium text-pro-blue dark:text-dark-pro-blue hover:underline break-all"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>

              <div className="flex flex-col gap-1.5 pb-3 border-b border-hairline dark:border-dark-hairline">
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-dark-ink-muted">
                  Phone
                </span>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  {PERSONAL_INFO.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="focus-pro inline-flex items-center gap-1.5 font-mono text-sm text-ink dark:text-dark-ink hover:text-pro-blue dark:hover:text-dark-pro-blue transition-colors tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 text-pro-blue dark:text-dark-pro-blue" aria-hidden="true" />
                      <span>{phone.display}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-dark-ink-muted">
                  Location
                </span>
                <div className="inline-flex items-center gap-1.5 text-sm text-ink dark:text-dark-ink">
                  <MapPin className="w-3.5 h-3.5 text-pro-blue dark:text-dark-pro-blue shrink-0" aria-hidden="true" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
