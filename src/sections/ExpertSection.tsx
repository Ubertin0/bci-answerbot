import Image from 'next/image';
import { Check, ExternalLink } from 'lucide-react';

const BENEFITS = [
  'Вы общаетесь напрямую с инженером, который лично проектирует и разворачивает систему.',
  'Решения принимаются за часы, а не за недели корпоративных согласований.',
  'Персональная ответственность за архитектуру, качество RAG и бесперебойную работу.',
];

export default function ExpertSection() {
  return (
    <section id="expert" className="w-full bg-[#0a0f0a] py-24 lg:py-32">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="fade-blur-element flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          <div className="flex-shrink-0">
            <div className="relative w-[280px] h-[340px] rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(74,100,65,0.15)] border border-white/10">
              <Image
                src="/images/expert-photo.jpg"
                alt="Евгений Баландин — архитектор решения BCI"
                fill
                sizes="280px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <h2
              className="font-heading font-bold text-white leading-tight mb-4"
              style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
            >
              Архитектор решения
            </h2>

            <h3 className="font-heading font-bold text-brand-base text-xl mb-2">
              Евгений Баландин
            </h3>

            <p className="font-mono text-warmgray/75 text-sm mb-6">
              Платформенный инженер и архитектор RAG-систем в BCI | Balandin Cloud Infrastructure.
            </p>

            <p className="font-mono text-warmgray/85 text-sm leading-relaxed mb-8 max-w-[640px]">
              20 лет опыта управления комплексными подрядными проектами в реальном секторе. Я
              перенёс стандарты жёсткой дисциплины, контроля рисков и соблюдения SLA в
              IT-инфраструктуру. Специализируюсь на платформенной инженерии и внедрении
              корпоративных RAG-агентов в закрытые и комплаенс-чувствительные контуры.
            </p>

            <div className="mb-8">
              <p className="font-heading font-bold text-white text-sm mb-4">
                Почему это важно для вас
              </p>
              <ul className="space-y-3">
                {BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-brand-base flex-shrink-0 mt-0.5" />
                    <span className="font-mono text-warmgray/80 text-sm leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-block px-8 py-3 bg-brand-base text-[#040404] font-heading font-bold text-sm rounded hover:brightness-110 transition-all duration-300 shadow-[0_0_30px_rgba(210,216,178,0.2)]"
              >
                Задать технический вопрос
              </a>
              <a
                href="https://t.me/BalandinEugene"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 border border-white/15 text-warmgray hover:border-brand-base hover:text-brand-base font-mono text-xs rounded transition-colors"
              >
                Telegram
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/eugene-balandin"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 border border-white/15 text-warmgray hover:border-brand-base hover:text-brand-base font-mono text-xs rounded transition-colors"
              >
                LinkedIn
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
