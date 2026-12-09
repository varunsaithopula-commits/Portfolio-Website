import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  FileDown,
  GraduationCap,
  Mail,
  MapPin,
} from 'lucide-react';
import { HERO_DATA, PERSONAL_INFO } from '../data/portfolioData';

export default function Hero({ onDownloadResume }) {
  const highlightIcons = [GraduationCap, Award, MapPin];

  return (
    <section
      id="overview"
      className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-16 sm:pb-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Core Value Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col gap-6"
        >
          {/* Certified Pill Badge */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-titanium dark:bg-dark-titanium-elevated border border-hairline dark:border-dark-hairline text-pro-blue dark:text-dark-pro-blue text-xs font-semibold tracking-tight shadow-sm">
              <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{HERO_DATA.badge}</span>
            </span>
            <span className="font-mono text-xs text-ink-muted dark:text-dark-ink-muted">
              SAP Back-End Developer
            </span>
          </div>

          {/* Display Headline */}
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] tracking-tight text-ink dark:text-dark-ink leading-[1.08] text-balance">
            {HERO_DATA.heading}
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg text-ink-muted dark:text-dark-ink-muted leading-relaxed max-w-xl text-pretty">
            {HERO_DATA.supportingText}
          </p>

          {/* Key Metadata Row */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-[13px] font-medium text-ink dark:text-dark-ink">
            {HERO_DATA.highlights.map((item, idx) => {
              const Icon = highlightIcons[idx] || Award;
              return (
                <div key={item} className="inline-flex items-center gap-1.5">
                  <Icon
                    className="w-3.5 h-3.5 text-pro-blue dark:text-dark-pro-blue shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </div>
              );
            })}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="focus-pro inline-flex items-center justify-center gap-2 px-6 py-3 rounded-pill bg-pro-blue dark:bg-dark-pro-blue text-on-pro-blue dark:text-dark-on-pro-blue text-sm font-semibold hover:bg-pro-blue-hover dark:hover:bg-dark-pro-blue-hover transition-all shadow-sm"
            >
              <span>View My Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onDownloadResume}
              className="focus-pro inline-flex items-center justify-center gap-2 px-5 py-3 rounded-pill bg-titanium dark:bg-dark-titanium-elevated border border-hairline dark:border-dark-hairline text-ink dark:text-dark-ink text-sm font-medium hover:bg-titanium-hover dark:hover:bg-dark-titanium-hover transition-colors"
              title="Download or print Varun Sai Resume (PDF)"
            >
              <FileDown className="w-4 h-4 text-pro-blue dark:text-dark-pro-blue" aria-hidden="true" />
              <span>Download Resume</span>
            </button>

            <a
              href="#contact"
              className="focus-pro inline-flex items-center justify-center gap-2 px-5 py-3 rounded-pill bg-ground dark:bg-dark-ground border border-hairline dark:border-dark-hairline text-ink dark:text-dark-ink text-sm font-medium hover:bg-titanium dark:hover:bg-dark-titanium transition-colors"
            >
              <Mail className="w-4 h-4 text-ink-muted dark:text-dark-ink-muted" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Apple-Inspired Technical Specification Panel */}
        <motion.aside
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Developer technical specifications"
          className="lg:col-span-5"
        >
          <div className="rounded-bento bg-titanium dark:bg-dark-titanium border border-hairline dark:border-dark-hairline p-5 sm:p-6 shadow-apple dark:shadow-apple-dark">
            {/* Spec Sheet Header */}
            <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-hairline dark:border-dark-hairline">
              <span className="font-mono text-[11px] font-medium tracking-wider uppercase text-ink-muted dark:text-dark-ink-muted">
                {HERO_DATA.specHeader}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-pro-blue dark:text-dark-pro-blue">
                <span className="w-1.5 h-1.5 rounded-full bg-pro-blue dark:bg-dark-pro-blue" aria-hidden="true" />
                {HERO_DATA.specStatus}
              </span>
            </div>

            {/* 2x2 Spec Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HERO_DATA.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-tile bg-titanium-elevated dark:bg-dark-titanium-elevated border border-hairline/90 dark:border-dark-hairline p-4 flex flex-col gap-1 transition-shadow hover:shadow-apple"
                >
                  <span
                    className={`font-mono text-[11px] font-medium tracking-wider ${
                      spec.accent
                        ? 'text-pro-blue dark:text-dark-pro-blue'
                        : 'text-ink-muted dark:text-dark-ink-muted'
                    }`}
                  >
                    {spec.label}
                  </span>
                  <span className="font-display font-bold text-[17px] text-ink dark:text-dark-ink leading-snug">
                    {spec.value}
                  </span>
                  <span className="text-xs text-ink-muted dark:text-dark-ink-muted leading-snug">
                    {spec.detail}
                  </span>
                  <span className="font-mono text-[10px] text-ink-muted/85 dark:text-dark-ink-muted/80 pt-1">
                    {spec.meta}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.aside>
      </div>

      {/* Professional Introduction Strip */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12 rounded-bento bg-titanium/70 dark:bg-dark-titanium border border-hairline dark:border-dark-hairline p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 flex flex-col gap-1.5">
            <span className="font-mono text-xs uppercase tracking-wider text-pro-blue dark:text-dark-pro-blue">
              Profile Overview
            </span>
            <h2 className="font-display font-bold text-lg sm:text-xl text-ink dark:text-dark-ink leading-snug">
              {PERSONAL_INFO.headline}
            </h2>
            <p className="font-mono text-xs text-ink-muted dark:text-dark-ink-muted pt-1">
              {PERSONAL_INFO.college} · Class of {PERSONAL_INFO.graduationYear}
            </p>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-3 text-sm sm:text-[15px] text-ink-muted dark:text-dark-ink-muted leading-relaxed">
            {PERSONAL_INFO.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
