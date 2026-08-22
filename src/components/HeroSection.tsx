import React from 'react';
import { ShieldCheck, Clock, Calendar, Sparkles, Printer, Lock, Download, AlertCircle, FileText, CheckCircle2 } from 'lucide-react';
import { APP_METADATA, QUICK_SUMMARY_ITEMS } from '../data/privacyContent';

interface HeroSectionProps {
  onOpenSummary: () => void;
  onOpenDeletion: () => void;
  darkMode: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenSummary,
  onOpenDeletion,
  darkMode
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="hero-section" className={`py-10 sm:py-14 border-b ${
      darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-[#f9fafb] border-[#e5e7eb]'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb navigation */}
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center space-x-2 text-xs font-medium">
          <a
            href="https://korvenzatech.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`hover:underline ${darkMode ? 'text-slate-400 hover:text-slate-200' : 'text-gray-500 hover:text-gray-900'}`}
          >
            KorvenzaTech
          </a>
          <span className={darkMode ? 'text-slate-600' : 'text-gray-300'}>/</span>
          <span className={darkMode ? 'text-slate-400' : 'text-gray-500'}>IELTS AI Coach</span>
          <span className={darkMode ? 'text-slate-600' : 'text-gray-300'}>/</span>
          <span className={darkMode ? 'text-blue-400 font-semibold' : 'text-blue-600 font-semibold'}>Privacy Policy</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Main Title & Intro Description */}
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600 border border-blue-100 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/60">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Legal Transparency</span>
              <span className="text-gray-300 dark:text-slate-600">•</span>
              <span>Version {APP_METADATA.version}</span>
            </div>

            <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Privacy Policy
            </h1>

            <p className={`text-base sm:text-lg leading-relaxed max-w-3xl ${
              darkMode ? 'text-slate-300' : 'text-gray-600'
            }`}>
              At KorvenzaTech, we believe language learners deserve absolute transparency about how their study data is processed. This policy explains what happens when you practice speaking, write IELTS essays, and receive AI evaluations.
            </p>

            {/* Summary Box with Blue Left Accent Border */}
            <div className={`p-4 sm:p-5 rounded-r-lg border-l-4 border-blue-600 ${
              darkMode
                ? 'bg-slate-800/70 border-y border-r border-slate-700 text-slate-300'
                : 'bg-[#f8fafc] border-y border-r border-gray-200 text-gray-700 shadow-xs'
            }`}>
              <p className="text-sm leading-relaxed">
                <strong className={darkMode ? 'text-white' : 'text-gray-900'}>TL;DR Summary:</strong> We value your privacy. We collect only what is necessary to evaluate and improve your IELTS speaking and writing skills using AI. We never sell your personal data to advertisers, never use your private recordings to train public foundation models without consent, and you can delete your data at any time.
              </p>
            </div>

            {/* Meta Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs sm:text-sm">
              <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-md border ${
                darkMode ? 'bg-slate-800/80 border-slate-700 text-slate-300' : 'bg-white border-gray-200 text-gray-700 shadow-xs'
              }`}>
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                <span><strong>Effective & Updated:</strong> {APP_METADATA.lastUpdated}</span>
              </div>

              <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-md border ${
                darkMode ? 'bg-slate-800/80 border-slate-700 text-slate-300' : 'bg-white border-gray-200 text-gray-700 shadow-xs'
              }`}>
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span><strong>Est. Reading Time:</strong> ~10 minutes</span>
              </div>

              <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-md border ${
                darkMode ? 'bg-slate-800/80 border-slate-700 text-slate-300' : 'bg-white border-gray-200 text-gray-700 shadow-xs'
              }`}>
                <Lock className="w-3.5 h-3.5 text-emerald-600" />
                <span><strong>Developer:</strong> KorvenzaTech</span>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="hero-summary-btn"
                onClick={onOpenSummary}
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>Read Key Highlights</span>
              </button>

              <button
                id="hero-print-btn"
                onClick={handlePrint}
                className={`inline-flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-semibold border transition-colors ${
                  darkMode
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                    : 'bg-white hover:bg-gray-50 text-gray-700 border-gray-200 shadow-xs'
                }`}
              >
                <Printer className="w-4 h-4 text-gray-500" />
                <span>Print / PDF</span>
              </button>

              <a
                href="#account-data-deletion"
                className={`inline-flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  darkMode
                    ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                <span>Jump to Data Deletion</span>
              </a>
            </div>
          </div>

          {/* Key Privacy Highlights Card */}
          <div className="lg:col-span-4">
            <div className={`p-5 sm:p-6 rounded-xl border ${
              darkMode
                ? 'bg-slate-900 border-slate-800 shadow-sm'
                : 'bg-white border-gray-200 shadow-xs'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Privacy at a Glance
                </span>
                <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-200/60 dark:border-emerald-800/60 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Learner First
                </span>
              </div>

              <div className="space-y-3">
                {QUICK_SUMMARY_ITEMS.map((item, idx) => (
                  <div key={idx} className={`p-3 rounded-lg border transition-colors ${
                    darkMode
                      ? 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                      : 'bg-[#f9fafb] border-gray-100 hover:border-gray-200'
                  }`}>
                    <div className="flex items-center justify-between mb-1">
                      <h4 className={`text-xs font-bold ${darkMode ? 'text-slate-200' : 'text-gray-900'}`}>
                        {item.title}
                      </h4>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                        darkMode ? 'bg-slate-800 text-blue-300' : 'bg-blue-50 text-blue-700'
                      }`}>
                        {item.tag}
                      </span>
                    </div>
                    <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                <span className={darkMode ? 'text-slate-400' : 'text-gray-500'}>
                  Have a privacy question?
                </span>
                <a
                  href="mailto:support@korvenzatech.com"
                  className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
                >
                  support@korvenzatech.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
