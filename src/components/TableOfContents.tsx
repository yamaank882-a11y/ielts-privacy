import React, { useState, useMemo } from 'react';
import { Search, ChevronRight, Hash, Sparkles, HelpCircle, Mail } from 'lucide-react';
import { PolicySection } from '../types';

interface TableOfContentsProps {
  sections: PolicySection[];
  activeSectionId: string;
  darkMode: boolean;
  onSelectSection?: (id: string) => void;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  sections,
  activeSectionId,
  darkMode,
  onSelectSection
}) => {
  const [filterQuery, setFilterQuery] = useState('');

  const filteredSections = useMemo(() => {
    if (!filterQuery.trim()) return sections;
    const q = filterQuery.toLowerCase();
    return sections.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [sections, filterQuery]);

  const activeIndex = sections.findIndex((s) => s.id === activeSectionId);
  const progressPercent = activeIndex >= 0 ? Math.round(((activeIndex + 1) / sections.length) * 100) : 0;

  return (
    <aside
      id="desktop-toc"
      aria-label="Table of Contents"
      className={`sticky top-24 rounded-xl border p-4 sm:p-5 transition-colors ${
        darkMode
          ? 'bg-slate-900/90 border-slate-800 shadow-sm'
          : 'bg-[#f9fafb] border-[#e5e7eb] shadow-xs'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className={`text-xs font-semibold uppercase tracking-wider ${
          darkMode ? 'text-slate-400' : 'text-gray-500'
        }`}>
          On this page ({sections.length})
        </h3>
        <span className={`text-[11px] font-mono font-medium ${
          darkMode ? 'text-blue-400' : 'text-blue-600'
        }`}>
          {progressPercent}% Read
        </span>
      </div>

      {/* Reading Progress Bar */}
      <div className="w-full bg-gray-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mb-4">
        <div
          className="bg-blue-600 h-full rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Quick Search Filter */}
      <div className="relative mb-3">
        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={filterQuery}
          onChange={(e) => setFilterQuery(e.target.value)}
          placeholder="Filter sections..."
          className={`w-full pl-8 pr-3 py-1.5 text-xs rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 ${
            darkMode
              ? 'bg-slate-800/80 border-slate-700 text-slate-200 placeholder:text-slate-500'
              : 'bg-white border-gray-200 text-gray-900 placeholder:text-gray-400'
          }`}
        />
        {filterQuery && (
          <button
            onClick={() => setFilterQuery('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-gray-400 hover:text-gray-600 dark:hover:text-slate-200"
          >
            Clear
          </button>
        )}
      </div>

      {/* Sections List */}
      <nav className="space-y-1 max-h-[calc(100vh-280px)] overflow-y-auto pr-1 text-xs scrollbar-thin">
        {filteredSections.map((section) => {
          const isActive = section.id === activeSectionId;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={() => onSelectSection?.(section.id)}
              className={`group flex items-center justify-between px-3 py-2 rounded-md transition-all text-xs sm:text-[13px] ${
                isActive
                  ? darkMode
                    ? 'bg-slate-800 text-blue-400 font-semibold border border-slate-700 shadow-sm'
                    : 'bg-white text-blue-600 font-semibold border border-gray-200 shadow-xs'
                  : darkMode
                    ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/70'
              }`}
            >
              <div className="flex items-center space-x-2 truncate">
                <span className={`text-[11px] font-mono shrink-0 ${
                  isActive
                    ? darkMode ? 'text-blue-400' : 'text-blue-600'
                    : 'text-gray-400'
                }`}>
                  {section.number.toString().padStart(2, '0')}.
                </span>
                <span className="truncate">{section.shortTitle}</span>
              </div>
              <ChevronRight
                className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                  isActive
                    ? 'translate-x-0.5 opacity-100 text-blue-600 dark:text-blue-400'
                    : 'opacity-0 group-hover:opacity-100 text-gray-400'
                }`}
              />
            </a>
          );
        })}

        {filteredSections.length === 0 && (
          <div className="text-center py-6 text-gray-400 text-xs">
            No sections matching "{filterQuery}"
          </div>
        )}

        <div className="pt-3 mt-2 border-t border-gray-200 dark:border-slate-800 space-y-1">
          <a
            href="#faq-section"
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-md transition-colors text-xs ${
              darkMode ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/70'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
            <span>Privacy FAQs</span>
          </a>
          <a
            href="#contact-section"
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-md transition-colors text-xs ${
              darkMode ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/70'
            }`}
          >
            <Mail className="w-3.5 h-3.5 text-blue-600" />
            <span>Contact KorvenzaTech</span>
          </a>
        </div>
      </nav>
    </aside>
  );
};
