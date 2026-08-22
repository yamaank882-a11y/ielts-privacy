import React, { useState } from 'react';
import { List, X, ChevronRight, Search, ShieldCheck } from 'lucide-react';
import { PolicySection } from '../types';

interface MobileTocDrawerProps {
  sections: PolicySection[];
  activeSectionId: string;
  darkMode: boolean;
}

export const MobileTocDrawer: React.FC<MobileTocDrawerProps> = ({
  sections,
  activeSectionId,
  darkMode
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');

  const activeSection = sections.find((s) => s.id === activeSectionId) || sections[0];

  const filtered = sections.filter(
    (s) =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="lg:hidden">
      {/* Mobile Floating Sticky Bar */}
      <div className={`fixed bottom-4 left-4 right-4 z-30 p-2.5 rounded-xl border shadow-lg flex items-center justify-between ${
        darkMode
          ? 'bg-slate-900/95 border-slate-700 text-white backdrop-blur-lg'
          : 'bg-white/95 border-gray-200 text-gray-900 backdrop-blur-lg'
      }`}>
        <div className="flex items-center space-x-2.5 truncate pr-2">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse shrink-0" />
          <div className="flex flex-col truncate">
            <span className="text-[10px] uppercase font-semibold text-gray-400 dark:text-slate-500">Current Section</span>
            <span className="text-xs font-semibold truncate">{activeSection.shortTitle}</span>
          </div>
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-xs shrink-0 transition-colors"
        >
          <List className="w-3.5 h-3.5" />
          <span>Jump to (19)</span>
        </button>
      </div>

      {/* Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/50 backdrop-blur-xs">
          <div
            className={`w-full max-h-[85vh] rounded-t-2xl border-t p-5 flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-200 ${
              darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-gray-200 text-gray-900'
            }`}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-200 dark:border-slate-800">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h3 className="font-bold text-base">Policy Sections</h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search within Drawer */}
            <div className="relative my-3">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search all 19 sections..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`w-full pl-9 pr-3 py-2 text-sm rounded-md border ${
                  darkMode
                    ? 'bg-slate-800 border-slate-700 text-white placeholder:text-slate-500'
                    : 'bg-[#f9fafb] border-gray-200 text-gray-900 placeholder:text-gray-400'
                }`}
              />
            </div>

            {/* List */}
            <div className="overflow-y-auto space-y-1 py-1 flex-1">
              {filtered.map((section) => {
                const isActive = section.id === activeSectionId;
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between p-2.5 rounded-md transition-colors ${
                      isActive
                        ? darkMode
                          ? 'bg-blue-950/70 text-blue-300 font-semibold border-l-4 border-blue-500'
                          : 'bg-blue-50 text-blue-900 font-semibold border-l-4 border-blue-600'
                        : darkMode
                          ? 'hover:bg-slate-800 text-slate-300'
                          : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-xs font-mono text-gray-400 font-medium">
                        {section.number.toString().padStart(2, '0')}
                      </span>
                      <span className="text-sm">{section.shortTitle}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
