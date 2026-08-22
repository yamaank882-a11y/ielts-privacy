import React from 'react';
import { X, BookOpen, ExternalLink, ShieldCheck, Check } from 'lucide-react';
import { APP_METADATA } from '../data/privacyContent';

interface TermsPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export const TermsPreviewModal: React.FC<TermsPreviewModalProps> = ({
  isOpen,
  onClose,
  darkMode
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className={`w-full max-w-2xl rounded-xl border shadow-xl overflow-hidden flex flex-col max-h-[85vh] ${
          darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'
        }`}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                Terms of Service Overview
              </h3>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                Summary of acceptable use and service provisions for IELTS AI Coach
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-3.5 flex-1 scrollbar-thin text-xs sm:text-sm">
          <div className={`p-4 rounded-lg border ${
            darkMode ? 'bg-slate-950/40 border-slate-800 text-slate-300' : 'bg-[#f9fafb] border-gray-200 text-gray-700'
          }`}>
            <h4 className="font-semibold text-sm mb-1.5 text-blue-600 dark:text-blue-400">1. Educational Preparation Aid</h4>
            <p className="leading-relaxed">
              IELTS AI Coach is designed as an intelligent self-study aid. All band scores, estimated ratings, and evaluation rubrics provided by the AI are indicative and meant for skill development. Official IELTS scores can only be conferred by accredited IELTS test centers.
            </p>
          </div>

          <div className={`p-4 rounded-lg border ${
            darkMode ? 'bg-slate-950/40 border-slate-800 text-slate-300' : 'bg-[#f9fafb] border-gray-200 text-gray-700'
          }`}>
            <h4 className="font-semibold text-sm mb-1.5 text-blue-600 dark:text-blue-400">2. User Account Integrity</h4>
            <p className="leading-relaxed">
              You are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account. You agree not to share your account credentials with unauthorized third parties.
            </p>
          </div>

          <div className={`p-4 rounded-lg border ${
            darkMode ? 'bg-slate-950/40 border-slate-800 text-slate-300' : 'bg-[#f9fafb] border-gray-200 text-gray-700'
          }`}>
            <h4 className="font-semibold text-sm mb-1.5 text-blue-600 dark:text-blue-400">3. User Content & Intellectual Property</h4>
            <p className="leading-relaxed">
              You retain all ownership of the text, essays, and speaking audio you produce. KorvenzaTech owns the AI coach scoring algorithms, user interface, test material library, and trademarks.
            </p>
          </div>

          <div className={`p-4 rounded-lg border ${
            darkMode ? 'bg-slate-950/40 border-slate-800 text-slate-300' : 'bg-[#f9fafb] border-gray-200 text-gray-700'
          }`}>
            <h4 className="font-semibold text-sm mb-1.5 text-blue-600 dark:text-blue-400">4. Subscriptions & Cancellations</h4>
            <p className="leading-relaxed">
              Paid subscriptions provide access to premium speaking and writing evaluation tiers. You may cancel your subscription renewal at any time via your account settings.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#f9fafb] dark:bg-slate-950 border-t border-gray-200 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs text-gray-500">
            Developer: KorvenzaTech ({APP_METADATA.website})
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};
