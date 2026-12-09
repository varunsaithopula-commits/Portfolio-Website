import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProjects from './components/FeaturedProjects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import { RESUME_PDF_PATH } from './data/portfolioData';

const THEME_STORAGE_KEY = 'vs-portfolio-theme';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return document.documentElement.classList.contains('dark');
    } catch {
      return false;
    }
  });

  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  const handleDownloadResume = async () => {
    try {
      const response = await fetch(RESUME_PDF_PATH, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.toLowerCase().includes('application/pdf')) {
        const link = document.createElement('a');
        link.href = RESUME_PDF_PATH;
        link.download = 'Varun_Sai_Resume.pdf';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
    } catch {
      // Fall back to interactive resume preview modal
    }

    setResumeModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-ground dark:bg-dark-ground text-ink dark:text-dark-ink transition-colors duration-200">
        <a
          href="#top"
          className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-pill focus:bg-pro-blue focus:text-white focus:text-xs focus:font-semibold"
        >
          Skip to content
        </a>

        <Navbar isDark={isDark} onToggleTheme={handleToggleTheme} />

        <main id="top" className="no-print flex-1">
          <Hero onDownloadResume={handleDownloadResume} />
          <FeaturedProjects />
          <Skills />
          <Certifications />
          <Education />
          <Contact />
        </main>

        <Footer />

        <ResumeModal
          isOpen={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
