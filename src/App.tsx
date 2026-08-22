import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TableOfContents } from './components/TableOfContents';
import { MobileTocDrawer } from './components/MobileTocDrawer';
import { PolicySectionView } from './components/PolicySectionView';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { QuickSummaryModal } from './components/QuickSummaryModal';
import { DataDeletionModal } from './components/DataDeletionModal';
import { TermsPreviewModal } from './components/TermsPreviewModal';
import { POLICY_SECTIONS } from './data/privacyContent';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ielts_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches || false;
    }
    return false;
  });

  const [activeSectionId, setActiveSectionId] = useState<string>(POLICY_SECTIONS[0].id);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [isDeletionOpen, setIsDeletionOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('ielts_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('ielts_theme', 'light');
    }
  }, [darkMode]);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        if (visibleEntries.length > 0) {
          // Choose the entry closest to top
          const topEntry = visibleEntries.reduce((prev, curr) =>
            prev.boundingClientRect.top < curr.boundingClientRect.top ? prev : curr
          );
          setActiveSectionId(topEntry.target.id);
        }
      },
      {
        rootMargin: '-80px 0px -60% 0px',
        threshold: [0, 0.1, 0.5]
      }
    );

    POLICY_SECTIONS.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    const faqEl = document.getElementById('faq-section');
    if (faqEl) observer.observe(faqEl);

    const contactEl = document.getElementById('contact-section');
    if (contactEl) observer.observe(contactEl);

    return () => observer.disconnect();
  }, []);

  const handleSelectSection = (id: string) => {
    setActiveSectionId(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#f9fafb] text-gray-900'
    }`}>
      {/* Top Navigation */}
      <Header
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenSummary={() => setIsSummaryOpen(true)}
        onOpenDeletion={() => setIsDeletionOpen(true)}
        onOpenTerms={() => setIsTermsOpen(true)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
      />

      {/* Main Hero Banner */}
      <HeroSection
        onOpenSummary={() => setIsSummaryOpen(true)}
        onOpenDeletion={() => setIsDeletionOpen(true)}
        darkMode={darkMode}
      />

      {/* Main Content Area: Sticky TOC + 19 Policy Sections */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Desktop Left Sidebar: Table of Contents */}
          <div className="hidden lg:block lg:col-span-4 sticky top-24">
            <TableOfContents
              sections={POLICY_SECTIONS}
              activeSectionId={activeSectionId}
              darkMode={darkMode}
              onSelectSection={handleSelectSection}
            />
          </div>

          {/* Right Column: All 19 Policy Sections + FAQ + Contact */}
          <div className="lg:col-span-8 space-y-10">
            {POLICY_SECTIONS.map((section) => (
              <PolicySectionView
                key={section.id}
                section={section}
                darkMode={darkMode}
              />
            ))}

            {/* Privacy FAQ Accordion */}
            <FaqSection darkMode={darkMode} />

            {/* Contact KorvenzaTech Section */}
            <ContactSection darkMode={darkMode} />
          </div>
        </div>
      </main>

      {/* Mobile Floating Drawer Navigation */}
      <MobileTocDrawer
        sections={POLICY_SECTIONS}
        activeSectionId={activeSectionId}
        darkMode={darkMode}
      />

      {/* Global Footer */}
      <Footer
        onOpenSummary={() => setIsSummaryOpen(true)}
        onOpenDeletion={() => setIsDeletionOpen(true)}
        onOpenTerms={() => setIsTermsOpen(true)}
        darkMode={darkMode}
      />

      {/* Interactive Modals */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        sections={POLICY_SECTIONS}
        darkMode={darkMode}
        onSelectSection={handleSelectSection}
      />

      <QuickSummaryModal
        isOpen={isSummaryOpen}
        onClose={() => setIsSummaryOpen(false)}
        darkMode={darkMode}
        onNavigateToSection={handleSelectSection}
      />

      <DataDeletionModal
        isOpen={isDeletionOpen}
        onClose={() => setIsDeletionOpen(false)}
        darkMode={darkMode}
        onNavigateToSection={handleSelectSection}
      />

      <TermsPreviewModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
        darkMode={darkMode}
      />
    </div>
  );
}
