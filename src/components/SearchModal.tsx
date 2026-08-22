import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ChevronRight, Hash, Sparkles } from 'lucide-react';
import { PolicySection } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  sections: PolicySection[];
  darkMode: boolean;
  onSelectSection: (sectionId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  sections,
  darkMode,
  onSelectSection
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onSelectSection(''); // opens search in parent
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onSelectSection]);

  if (!isOpen) return null;

  const results = query.trim()
    ? sections
        .map((s) => {
          const q = query.toLowerCase();
          const titleMatch = s.title.toLowerCase().includes(q);
          const summaryMatch = s.summary.toLowerCase().includes(q);
          const tagMatch = s.tags.some((t) => t.toLowerCase().includes(q));
          
          let matchingParagraph = '';
          for (const sub of s.subsections) {
            for (const p of sub.content) {
              if (p.toLowerCase().includes(q)) {
                matchingParagraph = p;
                break;
              }
            }
            if (matchingParagraph) break;
          }

          if (titleMatch || summaryMatch || tagMatch || matchingParagraph) {
            return {
              section: s,
              snippet: matchingParagraph || s.summary
            };
          }
          return null;
        })
        .filter(Boolean)
    : [];

  const handleSelect = (id: string) => {
    onSelectSection(id);
    onClose();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className={`w-full max-w-2xl rounded-xl border shadow-xl overflow-hidden flex flex-col max-h-[80vh] ${
          darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'
        }`}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-gray-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search IELTS AI Coach privacy policy (e.g. speaking audio, deletion, retention)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={`w-full text-sm sm:text-base bg-transparent focus:outline-none placeholder:text-gray-400 dark:placeholder:text-slate-500 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400 ml-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        {!query && (
          <div className="p-4 border-b border-gray-100 dark:border-slate-800/80 bg-[#f9fafb] dark:bg-slate-950/40">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-slate-500 block mb-2">
              Popular Privacy Topics
            </span>
            <div className="flex flex-wrap gap-2">
              {['audio recordings', 'delete account', 'AI scoring', 'data retention', 'user rights', 'cookies', 'security'].map((topic) => (
                <button
                  key={topic}
                  onClick={() => setQuery(topic)}
                  className={`text-xs px-2.5 py-1 rounded-md border transition-colors ${
                    darkMode
                      ? 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-300'
                      : 'bg-white border-gray-200 hover:bg-gray-50 text-gray-700 shadow-xs'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results List */}
        <div className="overflow-y-auto p-3 space-y-2 flex-1 scrollbar-thin">
          {query && results.length === 0 && (
            <div className="text-center py-12 space-y-2">
              <p className="text-sm font-medium text-gray-400 dark:text-slate-400">
                No matching privacy clauses found for "{query}"
              </p>
              <p className="text-xs text-gray-500 dark:text-slate-500">
                Try searching for broader terms like "account", "audio", "delete", or "support".
              </p>
            </div>
          )}

          {results.map((item: any, idx) => {
            const sec: PolicySection = item.section;
            return (
              <button
                key={idx}
                onClick={() => handleSelect(sec.id)}
                className={`w-full text-left p-3.5 rounded-lg border transition-all flex items-start justify-between group ${
                  darkMode
                    ? 'bg-slate-800/40 border-slate-800 hover:bg-slate-800 hover:border-slate-700'
                    : 'bg-white border-gray-100 hover:bg-gray-50 hover:border-gray-200'
                }`}
              >
                <div className="space-y-1 pr-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                      Section {sec.number}
                    </span>
                    <span className="text-xs text-gray-400 dark:text-slate-500">•</span>
                    <h4 className="text-sm font-semibold tracking-tight">
                      {sec.title}
                    </h4>
                  </div>
                  <p className="text-xs leading-relaxed text-gray-600 dark:text-slate-400 line-clamp-2">
                    {item.snippet}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-transform shrink-0 mt-1" />
              </button>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="px-4 py-2.5 bg-[#f9fafb] dark:bg-slate-950 border-t border-gray-200 dark:border-slate-800 flex items-center justify-between text-xs text-gray-400 dark:text-slate-500">
          <span>{results.length > 0 ? `${results.length} relevant sections` : 'Instant keyboard search'}</span>
          <span className="font-mono text-[11px]">ESC to close</span>
        </div>
      </div>
    </div>
  );
};
