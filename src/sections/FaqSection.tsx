'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full bg-[#0a0f0a] py-24 lg:py-32 border-t border-white/5">
      <div className="max-w-[900px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <h2
            className="fade-blur-element font-heading font-bold text-white leading-tight mb-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
          >
            Частые вопросы
          </h2>
          <p className="fade-blur-element font-mono text-warmgray/75 text-sm max-w-[600px] mx-auto">
            Коротко и по делу о выборе контура, безопасности, интеграциях и запуске пилота.
          </p>
        </div>

        <div className="fade-blur-element space-y-3">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;

            return (
              <div
                key={item.question}
                className={`rounded-xl border transition-colors duration-300 ${
                  isOpen
                    ? 'border-brand-base/40 bg-[#0d120d]'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-heading font-bold text-white text-sm sm:text-base leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-brand-base flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-6 pb-6 pt-0"
                  >
                    <p className="font-mono text-warmgray/80 text-xs sm:text-sm leading-relaxed border-t border-white/5 pt-4">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
