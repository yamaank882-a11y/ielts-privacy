import React from 'react';
import { Shield, ArrowUp, ExternalLink, Heart, Lock, Mail } from 'lucide-react';
import { APP_METADATA } from '../data/privacyContent';

interface FooterProps {
  onOpenSummary: () => void;
  onOpenDeletion: () => void;
  onOpenTerms: () => void;
  darkMode: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenSummary,
  onOpenDeletion,
  onOpenTerms,
  darkMode
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className={`border-t py-12 sm:py-16 transition-colors ${
        darkMode ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-white border-gray-200 text-gray-600'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-gray-100 dark:border-slate-800">
          {/* Brand & Description */}
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-xs">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className={`font-bold text-lg tracking-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {APP_METADATA.appName}
              </span>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed max-w-sm text-gray-500 dark:text-slate-400">
              Empowering global IELTS test takers with intelligent, personalized, and private AI evaluation for Speaking, Writing, Reading, and Listening.
            </p>

            <div className="text-xs space-y-1 pt-1">
              <p>
                Developed & Operated by{' '}
                <a
                  href={APP_METADATA.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {APP_METADATA.companyName}
                </a>
              </p>
              <p className="text-gray-400">
                Official Website:{' '}
                <a href={APP_METADATA.website} target="_blank" rel="noopener noreferrer" className="hover:underline text-blue-600 dark:text-blue-400">
                  https://korvenzatech.com
                </a>
              </p>
            </div>
          </div>

          {/* Quick Privacy Links */}
          <div className="md:col-span-3 space-y-3 text-xs sm:text-sm">
            <h4 className={`font-bold text-xs uppercase tracking-wider ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Privacy & Legal
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#introduction" className="hover:text-blue-600 transition-colors">
                  1. Introduction & Scope
                </a>
              </li>
              <li>
                <a href="#ai-processing" className="hover:text-blue-600 transition-colors">
                  9. AI Model Processing
                </a>
              </li>
              <li>
                <a href="#data-storage-security" className="hover:text-blue-600 transition-colors">
                  12. Data Storage & Security
                </a>
              </li>
              <li>
                <a href="#user-rights-choices" className="hover:text-blue-600 transition-colors">
                  14. User Rights & Choices
                </a>
              </li>
              <li>
                <a href="#account-data-deletion" className="hover:text-blue-600 transition-colors">
                  15. Account & Data Deletion
                </a>
              </li>
            </ul>
          </div>

          {/* Action Center */}
          <div className="md:col-span-4 space-y-3 text-xs sm:text-sm">
            <h4 className={`font-bold text-xs uppercase tracking-wider ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Privacy Tools
            </h4>
            <div className="space-y-2">
              <button
                onClick={onOpenSummary}
                className="w-full text-left py-1.5 hover:text-blue-600 transition-colors flex items-center justify-between"
              >
                <span>Read Key Highlights</span>
                <span className="text-[10px] bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-full font-medium">Quick</span>
              </button>

              <button
                onClick={onOpenDeletion}
                className="w-full text-left py-1.5 text-rose-600 hover:text-rose-700 transition-colors flex items-center justify-between"
              >
                <span>Request Account & Data Deletion</span>
                <span className="text-[10px] bg-rose-50 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 px-2 py-0.5 rounded-full font-medium">Action</span>
              </button>

              <button
                onClick={onOpenTerms}
                className="w-full text-left py-1.5 hover:text-blue-600 transition-colors"
              >
                <span>Terms of Service Preview</span>
              </button>

              <a
                href={`mailto:${APP_METADATA.contactEmail}`}
                className="block py-1.5 hover:text-blue-600 transition-colors text-blue-600 dark:text-blue-400 font-medium"
              >
                Contact Support ({APP_METADATA.contactEmail})
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left text-gray-500 dark:text-slate-400">
            <span>© {new Date().getFullYear()} {APP_METADATA.companyName}. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span>IELTS is a registered trademark of University of Cambridge ESOL, British Council, and IDP Education Australia.</span>
          </div>

          <button
            onClick={scrollToTop}
            className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-md border transition-colors ${
              darkMode
                ? 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
                : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200 shadow-xs'
            }`}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
