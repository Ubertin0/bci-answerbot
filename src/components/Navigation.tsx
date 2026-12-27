'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Проблемы', target: '#features' },
  { label: 'Калькулятор ROI', target: '#calculator' },
  { label: 'Архитектура', target: '#architecture' },
  { label: 'Стоимость', target: '#pricing' },
  { label: 'FAQ', target: '#faq' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (target: string) => {
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#040404]/90 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex items-center justify-between h-16">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="flex flex-col"
        >
          <span className="text-white font-heading font-bold text-sm tracking-wide">
            BCI <span className="text-warmgray">|</span> Balandin Cloud
          </span>
          <span className="font-mono text-[10px] text-warmgray/80 tracking-widest uppercase">
            Balandin Cloud Infrastructure
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Основная навигация">
          {NAV_LINKS.map((link) => (
            <button
              key={link.target}
              type="button"
              onClick={() => handleNavClick(link.target)}
              className="text-sm text-warmgray hover:text-white transition-colors duration-300 font-heading"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => handleNavClick('#contact')}
          className="hidden lg:block px-5 py-2 border border-brand-base text-brand-base text-sm font-heading rounded hover:bg-brand-base hover:text-[#040404] transition-all duration-300"
        >
          Обсудить задачу
        </button>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          className="lg:hidden text-warmgray hover:text-white transition-colors"
          aria-label={isMobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#040404]/95 backdrop-blur-xl border-t border-white/10">
          <nav className="flex flex-col px-6 py-4 gap-1" aria-label="Мобильная навигация">
            {NAV_LINKS.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => {
                  handleNavClick(link.target);
                  setIsMobileMenuOpen(false);
                }}
                className="text-left py-3 text-sm text-warmgray hover:text-white transition-colors font-heading border-b border-white/5 last:border-b-0"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                handleNavClick('#contact');
                setIsMobileMenuOpen(false);
              }}
              className="mt-3 py-3 border border-brand-base text-brand-base text-sm font-heading rounded hover:bg-brand-base hover:text-[#040404] transition-all duration-300"
            >
              Обсудить задачу
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
