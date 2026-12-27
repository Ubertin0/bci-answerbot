import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-[#040404] border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="flex flex-col mb-6">
              <span className="text-white font-heading font-bold text-lg tracking-wide">
                BCI <span className="text-warmgray">|</span> Balandin Cloud Infrastructure
              </span>
              <span className="font-mono text-[10px] text-warmgray/60 tracking-widest uppercase">
                Корпоративные RAG-агенты • 152-ФЗ
              </span>
            </div>
            <p className="font-mono text-warmgray/65 text-xs leading-relaxed max-w-[500px]">
              Проектирование и внедрение RAG-систем под требования безопасности и бюджет клиента:
              РФ-облако 152-ФЗ (Yandex Foundation Models, GigaChat, Cloud.ru), выделенный GPU в
              российском ЦОД или полный On-Premise Air-Gap. Без передачи данных в зарубежные
              публичные API.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-16 gap-y-8">
            <div>
              <p className="font-mono text-[10px] text-warmgray/60 tracking-widest uppercase mb-4">
                Навигация
              </p>
              <ul className="space-y-3">
                {[
                  { label: 'Проблемы', target: '#features' },
                  { label: 'Калькулятор ROI', target: '#calculator' },
                  { label: 'Архитектура', target: '#architecture' },
                  { label: 'Стоимость', target: '#pricing' },
                  { label: 'FAQ', target: '#faq' },
                ].map((link) => (
                  <li key={link.target}>
                    <a
                      href={link.target}
                      onClick={(e) => {
                        e.preventDefault();
                        document.querySelector(link.target)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="font-mono text-warmgray/75 text-xs hover:text-brand-base transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <Link
                    href="/privacy/"
                    className="font-mono text-warmgray/75 text-xs hover:text-brand-base transition-colors"
                  >
                    Политика конфиденциальности
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10px] text-warmgray/60 tracking-widest uppercase mb-4">
                Контакты
              </p>
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://t.me/BalandinEugene"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-warmgray/75 text-xs hover:text-brand-base transition-colors"
                  >
                    Telegram (@BalandinEugene)
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/eugene-balandin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-warmgray/75 text-xs hover:text-brand-base transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/79029824436"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-warmgray/75 text-xs hover:text-brand-base transition-colors"
                  >
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full overflow-hidden py-8 border-t border-white/5">
        <div className="inline-flex whitespace-nowrap animate-footer-marquee">
          <span
            className="font-display text-brand-ink/40 tracking-tight mx-8"
            style={{ fontSize: '5vw' }}
          >
            PRIVACY • CONTROL • INFRASTRUCTURE •
          </span>
          <span
            className="font-display text-brand-ink/40 tracking-tight mx-8"
            aria-hidden="true"
            style={{ fontSize: '5vw' }}
          >
            PRIVACY • CONTROL • INFRASTRUCTURE •
          </span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-warmgray/55 text-[10px] tracking-wider">
          © 2026 BCI | Balandin Cloud Infrastructure. Все права защищены.
        </span>
        <span className="font-mono text-warmgray/55 text-[10px] tracking-wider">
          РФ-облако 152-ФЗ • Аренда GPU • On-Premise Air-Gap
        </span>
      </div>

      <style>{`
        @keyframes footer-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-footer-marquee {
          animation: footer-marquee 24s linear infinite;
        }
      `}</style>
    </footer>
  );
}
