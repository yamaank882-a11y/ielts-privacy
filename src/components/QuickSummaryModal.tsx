import React from 'react';
import { X, CheckCircle2, ShieldAlert, Sparkles, Database, Lock, UserX, ArrowRight } from 'lucide-react';
import { APP_METADATA } from '../data/privacyContent';

interface QuickSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  onNavigateToSection: (sectionId: string) => void;
}

export const QuickSummaryModal: React.FC<QuickSummaryModalProps> = ({
  isOpen,
  onClose,
  darkMode,
  onNavigateToSection
}) => {
  if (!isOpen) return null;

  const handleJump = (sectionId: string) => {
    onClose();
    onNavigateToSection(sectionId);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className={`w-full max-w-3xl rounded-xl border shadow-xl overflow-hidden flex flex-col max-h-[90vh] ${
          darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'
        }`}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                Privacy Policy: Key Highlights
              </h3>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                Plain-language summary of how IELTS AI Coach by KorvenzaTech protects you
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

        {/* Body Content */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-6 flex-1 scrollbar-thin text-sm">
          {/* Top 3 What We Do / What We Don't Do Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* What we do */}
            <div className={`p-4 rounded-lg border ${
              darkMode ? 'bg-emerald-950/20 border-emerald-800/40 text-emerald-100' : 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
            }`}>
              <div className="flex items-center space-x-2 font-bold text-emerald-700 dark:text-emerald-400 mb-3 text-xs">
                <CheckCircle2 className="w-4 h-4" />
                <span>What We Do For Your Learning</span>
              </div>
              <ul className="space-y-2 text-xs leading-relaxed">
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>Use encrypted connections (TLS 1.3) and encrypted databases (AES-256) for your practice history.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>Analyze your essays & speech audio strictly to provide IELTS band scores, grammar fixes, and fluency insights.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>Provide direct self-service tools to delete your entire account and all recordings at any time.</span>
                </li>
              </ul>
            </div>

            {/* What we never do */}
            <div className={`p-4 rounded-lg border ${
              darkMode ? 'bg-rose-950/20 border-rose-800/40 text-rose-100' : 'bg-rose-50/60 border-rose-200 text-rose-950'
            }`}>
              <div className="flex items-center space-x-2 font-bold text-rose-700 dark:text-rose-400 mb-3 text-xs">
                <ShieldAlert className="w-4 h-4" />
                <span>What We NEVER Do</span>
              </div>
              <ul className="space-y-2 text-xs leading-relaxed">
                <li className="flex items-start space-x-2">
                  <span className="text-rose-600 font-bold">•</span>
                  <span>We never sell your personal contact info, essays, or voice recordings to third-party advertisers.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-rose-600 font-bold">•</span>
                  <span>We do not record ambient background audio outside of active speaking practice prompts.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-rose-600 font-bold">•</span>
                  <span>We do not publish your submitted essays or mock test results publicly.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Detailed Pillars */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-slate-400">
              Core Privacy Pillars
            </h4>

            {/* AI Mechanics */}
            <div className={`p-4 rounded-lg border flex items-start justify-between gap-4 ${
              darkMode ? 'bg-slate-950/50 border-slate-800' : 'bg-[#f9fafb] border-gray-200'
            }`}>
              <div className="space-y-1">
                <h5 className="font-semibold text-sm">AI Scoring & Audio Transcription</h5>
                <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>
                  Your speaking tests and writing task submissions are processed by AI models under zero-retention enterprise terms to evaluate pronunciation, grammar, and lexical diversity.
                </p>
              </div>
              <button
                onClick={() => handleJump('ai-processing')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 flex items-center space-x-1 shrink-0 mt-1"
              >
                <span>Section 9</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Data Deletion */}
            <div className={`p-4 rounded-lg border flex items-start justify-between gap-4 ${
              darkMode ? 'bg-slate-950/50 border-slate-800' : 'bg-[#f9fafb] border-gray-200'
            }`}>
              <div className="space-y-1">
                <h5 className="font-semibold text-sm">Account & Practice Deletion</h5>
                <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>
                  You retain complete ownership over your learning history. Deleting your account from Settings permanently removes all recordings, diagnostic charts, and personal data.
                </p>
              </div>
              <button
                onClick={() => handleJump('account-data-deletion')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 flex items-center space-x-1 shrink-0 mt-1"
              >
                <span>Section 15</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* User Rights */}
            <div className={`p-4 rounded-lg border flex items-start justify-between gap-4 ${
              darkMode ? 'bg-slate-950/50 border-slate-800' : 'bg-[#f9fafb] border-gray-200'
            }`}>
              <div className="space-y-1">
                <h5 className="font-semibold text-sm">Your Rights & Data Portability</h5>
                <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>
                  You have the right to export your practice logs, update your IELTS targets, and request assistance from our privacy team at support@korvenzatech.com anytime.
                </p>
              </div>
              <button
                onClick={() => handleJump('user-rights-choices')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 flex items-center space-x-1 shrink-0 mt-1"
              >
                <span>Section 14</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#f9fafb] dark:bg-slate-950 border-t border-gray-200 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs text-gray-500">
            For full legal stipulations, please read the complete policy text below.
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors"
          >
            Close Summary
          </button>
        </div>
      </div>
    </div>
  );
};
