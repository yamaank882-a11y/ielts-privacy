import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Shield } from 'lucide-react';
import { PRIVACY_FAQS } from '../data/privacyFaq';

interface FaqSectionProps {
  darkMode: boolean;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ darkMode }) => {
  const [openIds, setOpenIds] = useState<string[]>([PRIVACY_FAQS[0].id, PRIVACY_FAQS[1].id]);

  const toggleFaq = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="faq-section" className="scroll-mt-24 space-y-6 pt-4">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 flex items-center justify-center">
          <HelpCircle className="w-4 h-4" />
        </div>
        <div>
          <h2 className={`text-xl sm:text-2xl font-bold tracking-tight ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Frequently Asked Questions
          </h2>
          <p className={`text-xs sm:text-sm ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
            Quick answers about AI evaluation, speech privacy, and your data rights
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {PRIVACY_FAQS.map((faq) => {
          const isOpen = openIds.includes(faq.id);
          return (
            <div
              key={faq.id}
              className={`rounded-xl border transition-all ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 text-slate-200'
                  : 'bg-white border-gray-200 text-gray-800 shadow-xs'
              }`}
            >
              <button
                onClick={() => toggleFaq(faq.id)}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 focus:outline-none"
                aria-expanded={isOpen}
              >
                <div className="flex items-center space-x-3">
                  <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${
                    darkMode ? 'bg-slate-800 text-blue-300' : 'bg-blue-50 text-blue-700'
                  }`}>
                    {faq.category}
                  </span>
                  <span className={`text-sm sm:text-base font-semibold ${
                    darkMode ? 'text-slate-100' : 'text-gray-900'
                  }`}>
                    {faq.question}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-blue-600' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className={`px-4 sm:px-5 pb-5 pt-2 border-t text-xs sm:text-sm leading-relaxed ${
                  darkMode ? 'border-slate-800 text-slate-300' : 'border-gray-100 text-gray-600'
                }`}>
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
