import React, { useState } from 'react';
import { Link2, Check, Info, AlertTriangle, ShieldCheck, HelpCircle } from 'lucide-react';
import { PolicySection } from '../types';

interface PolicySectionViewProps {
  section: PolicySection;
  darkMode: boolean;
}

export const PolicySectionView: React.FC<PolicySectionViewProps> = ({ section, darkMode }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    const url = `${window.location.origin}${window.location.pathname}#${section.id}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article
      id={section.id}
      className={`policy-section scroll-mt-24 rounded-xl border p-6 sm:p-8 lg:p-10 transition-colors ${
        darkMode
          ? 'bg-slate-900 border-slate-800 text-slate-200 shadow-sm'
          : 'bg-white border-[#e5e7eb] text-gray-800 shadow-xs'
      }`}
    >
      {/* Section Header */}
      <div className="flex items-start justify-between pb-5 border-b border-gray-100 dark:border-slate-800 mb-6">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
            <span>Section {section.number.toString().padStart(2, '0')}</span>
          </div>
          <h2 className={`text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            {section.number}. {section.title}
          </h2>
          <p className={`mt-2 text-sm sm:text-base leading-relaxed ${
            darkMode ? 'text-slate-400' : 'text-gray-600'
          }`}>
            {section.summary}
          </p>
        </div>

        {/* Copy Anchor Button */}
        <button
          onClick={handleCopyLink}
          className={`p-2 rounded-md border transition-all text-xs flex items-center space-x-1.5 shrink-0 ${
            copied
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
              : darkMode
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-400 border-slate-700'
                : 'bg-gray-50 hover:bg-gray-100 text-gray-600 border-gray-200'
          }`}
          title="Copy direct link to this section"
          aria-label={`Copy link to section ${section.title}`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden sm:inline">Copied</span>
            </>
          ) : (
            <>
              <Link2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Copy Link</span>
            </>
          )}
        </button>
      </div>

      {/* Subsections Content */}
      <div className="space-y-8">
        {section.subsections.map((sub) => (
          <div key={sub.id} id={sub.id} className="space-y-3.5">
            {/* Subsection Title and Badge */}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className={`text-base sm:text-lg font-semibold tracking-tight ${
                darkMode ? 'text-slate-100' : 'text-gray-900'
              }`}>
                {sub.title}
              </h3>
              {sub.badge && (
                <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                  sub.badge === 'Required'
                    ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800'
                    : sub.badge === 'User Controlled'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                      : sub.badge === 'Automated'
                        ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800'
                        : 'bg-gray-100 text-gray-700 border-gray-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                }`}>
                  {sub.badge}
                </span>
              )}
            </div>

            {/* Paragraphs */}
            <div className="space-y-3">
              {sub.content.map((p, idx) => (
                <p
                  key={idx}
                  className={`text-sm sm:text-base leading-relaxed ${
                    darkMode ? 'text-slate-300' : 'text-gray-700'
                  }`}
                >
                  {p}
                </p>
              ))}
            </div>

            {/* Structured Table if present */}
            {sub.table && (
              <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-slate-700 my-4 shadow-xs">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className={`border-b ${
                    darkMode ? 'bg-slate-800/80 border-slate-700 text-slate-300' : 'bg-[#f9fafb] border-gray-200 text-gray-700 font-semibold'
                  }`}>
                    <tr>
                      {sub.table.headers.map((h, i) => (
                        <th key={i} className="px-4 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                    {sub.table.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className={
                          rIdx % 2 === 0
                            ? darkMode
                              ? 'bg-slate-900/40'
                              : 'bg-white'
                            : darkMode
                              ? 'bg-slate-800/30'
                              : 'bg-[#f9fafb]/60'
                        }
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 ${
                              cIdx === 0
                                ? 'font-medium ' + (darkMode ? 'text-white' : 'text-gray-900')
                                : darkMode
                                  ? 'text-slate-300'
                                  : 'text-gray-600'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Callout Box if present */}
            {sub.callout && (
              <div className={`p-4 sm:p-5 rounded-r-lg border-l-4 flex items-start space-x-3.5 my-3 ${
                sub.callout.type === 'important'
                  ? darkMode
                    ? 'bg-rose-950/40 border-l-rose-500 border-y border-r border-rose-800/60 text-rose-200'
                    : 'bg-rose-50 border-l-rose-600 border-y border-r border-rose-200 text-rose-900'
                  : sub.callout.type === 'security'
                    ? darkMode
                      ? 'bg-emerald-950/40 border-l-emerald-500 border-y border-r border-emerald-800/60 text-emerald-200'
                      : 'bg-emerald-50 border-l-emerald-600 border-y border-r border-emerald-200 text-emerald-900'
                    : sub.callout.type === 'tip'
                      ? darkMode
                        ? 'bg-amber-950/40 border-l-amber-500 border-y border-r border-amber-800/60 text-amber-200'
                        : 'bg-amber-50 border-l-amber-500 border-y border-r border-amber-200 text-amber-900'
                      : darkMode
                        ? 'bg-blue-950/40 border-l-blue-500 border-y border-r border-blue-800/60 text-blue-200'
                        : 'bg-[#eff6ff] border-l-blue-600 border-y border-r border-blue-200 text-blue-950'
              }`}>
                <div className="shrink-0 mt-0.5">
                  {sub.callout.type === 'important' && <AlertTriangle className="w-5 h-5 text-rose-600" />}
                  {sub.callout.type === 'security' && <ShieldCheck className="w-5 h-5 text-emerald-600" />}
                  {sub.callout.type === 'tip' && <HelpCircle className="w-5 h-5 text-amber-600" />}
                  {sub.callout.type === 'info' && <Info className="w-5 h-5 text-blue-600" />}
                </div>
                <div className="space-y-1 text-xs sm:text-sm">
                  <h4 className="font-bold tracking-tight">
                    {sub.callout.title}
                  </h4>
                  <p className="leading-relaxed opacity-95 whitespace-pre-line">
                    {sub.callout.text}
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </article>
  );
};
