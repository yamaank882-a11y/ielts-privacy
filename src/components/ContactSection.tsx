import React, { useState } from 'react';
import { Mail, Globe, Clock, ShieldCheck, Copy, Check, ExternalLink, Send } from 'lucide-react';
import { APP_METADATA } from '../data/privacyContent';

interface ContactSectionProps {
  darkMode: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ darkMode }) => {
  const [copied, setCopied] = useState(false);
  const [inquiryType, setInquiryType] = useState('Data Access / Export');
  const [userMsg, setUserMsg] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(APP_METADATA.contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendDraft = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:${APP_METADATA.contactEmail}?subject=${encodeURIComponent(
      `Privacy Inquiry [${inquiryType}] - IELTS AI Coach`
    )}&body=${encodeURIComponent(userMsg || 'Hello KorvenzaTech Privacy Team,\n\nI have a privacy inquiry regarding my IELTS AI Coach account...')}`;
    window.location.href = mailto;
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 4000);
  };

  return (
    <section
      id="contact-section"
      className={`scroll-mt-24 rounded-xl border p-6 sm:p-8 lg:p-10 transition-colors ${
        darkMode
          ? 'bg-slate-900 border-slate-800 text-white shadow-sm'
          : 'bg-white border-[#e5e7eb] text-gray-900 shadow-xs'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Official Contact & Developer Info */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-center space-x-2 text-xs font-mono font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <ShieldCheck className="w-4 h-4" />
            <span>Official Data Controller</span>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Contact KorvenzaTech
            </h2>
            <p className={`mt-2 text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-gray-600'}`}>
              Have questions about your IELTS speaking transcripts, AI evaluation processing, or wish to submit a privacy rights request? Reach out to our privacy team.
            </p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            {/* Email Card */}
            <div className={`p-4 rounded-lg border flex items-center justify-between ${
              darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-[#f9fafb] border-gray-200'
            }`}>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-md bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold block">
                    Privacy & Support Email
                  </span>
                  <a
                    href={`mailto:${APP_METADATA.contactEmail}`}
                    className="font-bold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {APP_METADATA.contactEmail}
                  </a>
                </div>
              </div>

              <button
                onClick={handleCopyEmail}
                className={`p-1.5 rounded-md border text-xs flex items-center space-x-1 transition-colors ${
                  copied
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300'
                    : darkMode
                      ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                      : 'bg-white hover:bg-gray-100 border-gray-200 text-gray-700 shadow-xs'
                }`}
                title="Copy email address"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {/* Official Website */}
            <div className={`p-4 rounded-lg border flex items-center justify-between ${
              darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-[#f9fafb] border-gray-200'
            }`}>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-md bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 flex items-center justify-center">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold block">
                    Developer Organization
                  </span>
                  <span className="font-bold">{APP_METADATA.companyName}</span>
                </div>
              </div>

              <a
                href={APP_METADATA.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-200 hover:bg-gray-50 border border-gray-200 dark:border-slate-700 shadow-xs"
              >
                <span>Visit Site</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Response Time SLA */}
            <div className={`p-3.5 rounded-lg border flex items-center space-x-3 text-xs ${
              darkMode ? 'bg-slate-950/40 border-slate-800 text-slate-300' : 'bg-[#f9fafb] border-gray-200 text-gray-600'
            }`}>
              <Clock className="w-4 h-4 text-amber-500 shrink-0" />
              <span>
                <strong>Response Commitment:</strong> Inquiries are acknowledged within 1–2 business days.
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Quick In-App Message Launcher */}
        <div className="lg:col-span-6">
          <form
            onSubmit={handleSendDraft}
            className={`p-5 sm:p-6 rounded-xl border space-y-4 ${
              darkMode ? 'bg-slate-950/70 border-slate-800' : 'bg-[#f9fafb] border-gray-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm">Direct Email Generator</h3>
              <span className="text-[11px] text-gray-500">Opens in your mail app</span>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 dark:text-slate-400 block mb-1.5">
                Inquiry Topic
              </label>
              <select
                value={inquiryType}
                onChange={(e) => setInquiryType(e.target.value)}
                className={`w-full px-3 py-2 text-xs rounded-md border ${
                  darkMode
                    ? 'bg-slate-900 border-slate-700 text-white'
                    : 'bg-white border-gray-200 text-gray-900'
                }`}
              >
                <option value="Data Access / Export">Data Access / Export Practice Logs</option>
                <option value="Account Deletion Assistance">Account Deletion Assistance</option>
                <option value="AI Scoring Transparency Question">AI Scoring Transparency Question</option>
                <option value="Rectification of Account Info">Rectification of Account Info</option>
                <option value="General Privacy Inquiry">General Privacy Inquiry</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500 dark:text-slate-400 block mb-1.5">
                Your Question or Message
              </label>
              <textarea
                rows={3}
                placeholder="Describe your inquiry or question regarding your IELTS AI Coach data..."
                value={userMsg}
                onChange={(e) => setUserMsg(e.target.value)}
                className={`w-full px-3 py-2 text-xs rounded-md border ${
                  darkMode
                    ? 'bg-slate-900 border-slate-700 text-white placeholder:text-slate-500'
                    : 'bg-white border-gray-200 text-gray-900 placeholder:text-gray-400'
                }`}
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-md text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Compose Email to {APP_METADATA.contactEmail}</span>
            </button>

            {sentSuccess && (
              <p className="text-xs text-emerald-600 font-medium text-center">
                Opening email client with pre-filled privacy inquiry...
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
