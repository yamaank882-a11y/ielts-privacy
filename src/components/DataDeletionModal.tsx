import React, { useState } from 'react';
import { X, Trash2, Mail, Copy, Check, AlertTriangle, ShieldCheck, ArrowRight } from 'lucide-react';
import { APP_METADATA } from '../data/privacyContent';

interface DataDeletionModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  onNavigateToSection: (sectionId: string) => void;
}

export const DataDeletionModal: React.FC<DataDeletionModalProps> = ({
  isOpen,
  onClose,
  darkMode,
  onNavigateToSection
}) => {
  const [userEmail, setUserEmail] = useState('');
  const [copiedTemplate, setCopiedTemplate] = useState(false);

  if (!isOpen) return null;

  const emailTemplate = `To: ${APP_METADATA.contactEmail}
Subject: Data Deletion Request - IELTS AI Coach
Body:
Hello KorvenzaTech Privacy Team,

I am requesting the permanent deletion of my IELTS AI Coach account and all associated personal data under the Privacy Policy.

Registered Email: ${userEmail || '[Your Account Email Here]'}
Account Name: [Your Name/Display Name]

Please permanently erase:
1. All IELTS speaking practice audio files and transcripts
2. All submitted IELTS essays, task evaluations, and feedback notes
3. My target band scores, diagnostic statistics, and account credentials

Thank you.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(emailTemplate);
    setCopiedTemplate(true);
    setTimeout(() => setCopiedTemplate(false), 2500);
  };

  const mailtoLink = `mailto:${APP_METADATA.contactEmail}?subject=${encodeURIComponent('Data Deletion Request - IELTS AI Coach')}&body=${encodeURIComponent(
    `Hello KorvenzaTech Privacy Team,\n\nI am requesting the permanent deletion of my IELTS AI Coach account and all associated personal data under the Privacy Policy.\n\nRegistered Email: ${userEmail || '[Please enter your account email]'}\n\nPlease permanently delete all my IELTS speaking audio recordings, practice essays, diagnostic band scores, and account profile.\n\nThank you.`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className={`w-full max-w-2xl rounded-xl border shadow-xl overflow-hidden flex flex-col max-h-[90vh] ${
          darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'
        }`}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 flex items-center justify-center">
              <Trash2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                Account & Data Deletion
              </h3>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                Self-service controls & formal privacy request assistant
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
        <div className="overflow-y-auto p-5 sm:p-6 space-y-5 flex-1 scrollbar-thin text-sm">
          {/* Irreversible notice */}
          <div className={`p-4 rounded-lg border flex items-start space-x-3 ${
            darkMode ? 'bg-amber-950/30 border-amber-800/50 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}>
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs leading-relaxed">
              <span className="font-bold block mb-1">Permanent & Irreversible Erasure</span>
              Deleting your account permanently scrubs your speaking audio files, speech-to-text transcripts, practice essays, band score trajectory, and account profile. Once completed, this data cannot be recovered.
            </div>
          </div>

          {/* Option 1: In-App Self Service */}
          <div className={`p-4 sm:p-5 rounded-lg border ${
            darkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-[#f9fafb] border-gray-200'
          }`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Option 1 (Fastest)
              </span>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                Instant Self-Service
              </span>
            </div>
            <h4 className="font-semibold text-sm mb-1 text-gray-900 dark:text-white">In-App Account Deletion</h4>
            <p className={`text-xs leading-relaxed mb-3 ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>
              You can instantly trigger complete account deletion inside the IELTS AI Coach web or mobile application without contacting support.
            </p>
            <ol className="text-xs space-y-1.5 list-decimal list-inside text-gray-600 dark:text-slate-400 font-mono bg-white dark:bg-slate-900 p-3 rounded-md border border-gray-200 dark:border-slate-800">
              <li>Open your IELTS AI Coach dashboard</li>
              <li>Click your profile avatar &rarr; <strong>Settings</strong></li>
              <li>Select <strong>Privacy & Data Management</strong></li>
              <li>Click <strong>Permanently Delete Account</strong> & confirm password</li>
            </ol>
          </div>

          {/* Option 2: Email Request to KorvenzaTech */}
          <div className={`p-4 sm:p-5 rounded-lg border ${
            darkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-[#f9fafb] border-gray-200'
          }`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Option 2
              </span>
              <span className="text-[11px] text-gray-500">
                Processed within 48-72 hrs
              </span>
            </div>
            <h4 className="font-semibold text-sm mb-1 text-gray-900 dark:text-white">Email Request to Support</h4>
            <p className={`text-xs leading-relaxed mb-3 ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>
              Send a request directly from your registered email address to our support desk at <strong className="text-blue-600 dark:text-blue-400">{APP_METADATA.contactEmail}</strong>.
            </p>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-gray-500 dark:text-slate-400 block mb-1">
                  Optional: Enter your account email to pre-fill template
                </label>
                <input
                  type="email"
                  placeholder="your-email@example.com"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  className={`w-full px-3 py-2 text-xs rounded-md border ${
                    darkMode
                      ? 'bg-slate-900 border-slate-700 text-white placeholder:text-slate-500'
                      : 'bg-white border-gray-200 text-gray-900 placeholder:text-gray-400'
                  }`}
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={mailtoLink}
                  className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-md text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Send Email via Mail App</span>
                </a>

                <button
                  onClick={handleCopy}
                  className={`inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-md text-xs font-semibold border transition-colors ${
                    copiedTemplate
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : darkMode
                        ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                        : 'bg-white hover:bg-gray-50 text-gray-700 border-gray-200 shadow-xs'
                  }`}
                >
                  {copiedTemplate ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedTemplate ? 'Template Copied!' : 'Copy Email Template'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#f9fafb] dark:bg-slate-950 border-t border-gray-200 dark:border-slate-800 flex items-center justify-between">
          <button
            onClick={() => {
              onClose();
              onNavigateToSection('account-data-deletion');
            }}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 flex items-center space-x-1"
          >
            <span>Read full deletion policy (Section 15)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md text-xs font-semibold bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
