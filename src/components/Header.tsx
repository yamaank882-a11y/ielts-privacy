import React, { useState, useEffect } from 'react';
import { Shield, Search, Sparkles, Trash2, BookOpen, ExternalLink, Moon, Sun, ArrowLeft } from 'lucide-react';
import { APP_METADATA } from '../data/privacyContent';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenSummary: () => void;
  onOpenDeletion: () => void;
  onOpenTerms: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch,
  onOpenSummary,
  onOpenDeletion,
  onOpenTerms,
  darkMode,
  onToggleDarkMode
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-40 transition-all duration-200 ${
        isScrolled
          ? darkMode
            ? 'bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-lg shadow-black/20'
            : 'bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
          : darkMode
            ? 'bg-slate-900 border-b border-slate-800'
            : 'bg-white border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Brand Logo & Name */}
          <div className="flex items-center space-x-3">
            <a
              href="#hero-section"
              className="flex items-center space-x-3 group focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-lg p-1"
              id="brand-logo-link"
            >
              <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-sm group-hover:bg-blue-700 transition-colors duration-200">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center space-x-2">
                  <span className={`font-bold text-base tracking-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {APP_METADATA.appName}
                  </span>
                  <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                    darkMode ? 'bg-blue-900/60 text-blue-300 border border-blue-700/50' : 'bg-blue-50 text-blue-600 border border-blue-100'
                  }`}>
                    Privacy
                  </span>
                </div>
                <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                  by {APP_METADATA.companyName}
                </span>
              </div>
            </a>
          </div>

          {/* Quick Action Navigation */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Quick Search Button */}
            <button
              id="header-search-btn"
              onClick={onOpenSearch}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                darkMode
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200'
              }`}
              title="Search privacy policy"
              aria-label="Search privacy policy"
            >
              <Search className="w-3.5 h-3.5 text-gray-400" />
              <span className="hidden md:inline text-gray-600 dark:text-slate-300">Search Policy...</span>
              <kbd className={`hidden md:inline text-[10px] font-mono px-1.5 py-0.5 rounded ${
                darkMode ? 'bg-slate-900 text-slate-400' : 'bg-white text-gray-500 border border-gray-200 shadow-xs'
              }`}>
                ⌘K
              </kbd>
            </button>

            {/* Quick Summary Pill */}
            <button
              id="header-summary-btn"
              onClick={onOpenSummary}
              className={`hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                darkMode
                  ? 'bg-blue-950/70 hover:bg-blue-900/80 text-blue-300 border border-blue-800/60'
                  : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-100'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Key Highlights</span>
            </button>

            {/* Terms of Service Link */}
            <button
              id="header-terms-btn"
              onClick={onOpenTerms}
              className={`hidden lg:flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                darkMode
                  ? 'text-slate-300 hover:text-white hover:bg-slate-800'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Terms of Service</span>
            </button>

            {/* Data Deletion Quick Jump */}
            <button
              id="header-deletion-btn"
              onClick={onOpenDeletion}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                darkMode
                  ? 'bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-800/40'
                  : 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-100'
              }`}
              title="Data Deletion Request"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
              <span className="hidden sm:inline">Data Deletion</span>
            </button>

            {/* Theme Toggle */}
            <button
              id="header-theme-toggle-btn"
              onClick={onToggleDarkMode}
              className={`p-1.5 rounded-md border transition-colors ${
                darkMode
                  ? 'bg-slate-800 text-amber-300 hover:bg-slate-700 border-slate-700'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border-gray-200'
              }`}
              aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
