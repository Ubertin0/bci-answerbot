import { Check, Shield } from 'lucide-react';
import MetallicInkBackground from '../components/MetallicInkBackground';

export default function HeroSection() {
  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-[#040404] min-h-[680px] lg:min-h-[100vh] flex flex-col justify-center py-24 pb-20"
    >
      <MetallicInkBackground />

      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center max-w-[1000px] mx-auto">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-base/30 bg-brand-base/5 font-mono text-[11px] text-brand-base tracking-wider uppercase mb-6">
          152-ФЗ • РФ-облако / Аренда GPU / On-Premise
        </span>

        <h1
          className="font-display text-white leading-[1.12] tracking-tight max-w-[920px]"
          style={{
            fontSize: 'clamp(1.9rem, 4.6vw, 3.8rem)',
            textShadow:
              '0 4px 60px rgba(0,0,0,0.95), 0 0 100px rgba(0,0,0,0.8), 0 2px 30px rgba(0,0,0,0.9)',
          }}
        >
          Корпоративный RAG-агент для автоматизации поддержки L1 по 152-ФЗ
        </h1>

        <p
          className="mt-6 font-mono text-warmgray/90 max-w-[680px] leading-relaxed"
          style={{
            fontSize: 'clamp(0.82rem, 1.05vw, 0.98rem)',
            textShadow: '0 2px 20px rgba(0,0,0,0.9)',
          }}
        >
          Закрывает 40–60% типовых обращений за 5–15 секунд на базе ваших регламентов, вики и
          истории тикетов. Развёртывание в РФ-облаке 152-ФЗ, на арендованном GPU или On-Premise —
          без обязательной покупки дорогого сервера.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center">
          <a
            href="#calculator"
            onClick={(e) => {
              e.preventDefault();
              handleScrollTo('#calculator');
            }}
            className="px-8 py-3.5 bg-brand-base text-[#040404] font-heading font-bold text-sm rounded hover:brightness-110 transition-all duration-300 shadow-[0_0_30px_rgba(210,216,178,0.2)]"
          >
            Рассчитать окупаемость
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleScrollTo('#contact');
            }}
            className="px-8 py-3.5 border border-brand-base text-brand-base font-heading text-sm rounded hover:bg-brand-base hover:text-[#040404] transition-all duration-300"
          >
            Обсудить архитектуру
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 max-w-[820px] text-left">
          {[
            'Ответ за 5–15 секунд',
            'Автоматизация L1 — 40–60%',
            '152-ФЗ: Облако РФ / GPU / On-Prem',
            'Без вендор-лока и слива ПДн',
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 text-warmgray/90 text-xs font-mono"
            >
              <Check className="w-4 h-4 text-brand-base flex-shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-3 px-5 py-3 rounded-lg border border-brand-base/25 bg-[#0a0f0a]/80 backdrop-blur-sm">
          <Shield className="w-4 h-4 text-brand-base flex-shrink-0" />
          <span className="text-warmgray/90 text-xs font-mono">
            Веду лично 1–2 внедрения параллельно — от архитектуры до запуска в прод.
          </span>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full z-10 border-t border-white/10 bg-[#040404]/70 backdrop-blur-sm py-3 overflow-hidden">
        <div className="inline-flex whitespace-nowrap animate-marquee">
          <span className="font-mono text-[11px] text-warmgray/80 tracking-widest mx-8">
            RAG Enterprise • n8n Orchestration • Qdrant Vector DB • РФ-облако 152-ФЗ • Аренда GPU • On-Premise Air-Gap •
          </span>
          <span
            className="font-mono text-[11px] text-warmgray/80 tracking-widest mx-8"
            aria-hidden="true"
          >
            RAG Enterprise • n8n Orchestration • Qdrant Vector DB • РФ-облако 152-ФЗ • Аренда GPU • On-Premise Air-Gap •
          </span>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 34s linear infinite;
        }
      `}</style>
    </section>
  );
}
