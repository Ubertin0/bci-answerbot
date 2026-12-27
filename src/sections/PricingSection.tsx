interface PricingSectionProps {
  onSelectPlan?: (planName: string) => void;
}

const PLANS = [
  {
    name: 'Пилотный проект',
    subtitle: 'Proof of Concept',
    price: 'от 250 000 ₽',
    priceNote: 'Единоразово',
    timeline: '2 недели',
    features: [
      'Запуск в выбранном контуре (РФ-облако 152-ФЗ, аренда GPU или ваш сервер)',
      'Интеграция с 1 каналом связи (Telegram или тестовая очередь)',
      'Загрузка и векторизация до 50 регламентов',
      'Замер точности на 50–100 обезличенных тикетах',
    ],
    highlighted: false,
  },
  {
    name: 'Production Внедрение',
    subtitle: 'Full Production',
    price: 'от 850 000 ₽',
    priceNote: 'Единоразово',
    timeline: '4–6 недель',
    features: [
      'Интеграция с Helpdesk / CRM (Jira, Битрикс24, OTRS)',
      'Автосинхронизация баз знаний (Confluence, Notion, PDF, DOCX)',
      'Кастомные пайплайны n8n + Qdrant и маршрутизация эскалаций',
      'Документация для службы ИБ и нагрузочное тестирование',
    ],
    highlighted: true,
  },
  {
    name: 'SLA и Поддержка',
    subtitle: 'Опционально',
    price: 'от 80 000 ₽',
    priceNote: '/ месяц',
    timeline: 'Постоянно',
    features: [
      'Мониторинг работоспособности n8n, Qdrant и LLM-контура',
      'Обновление промптов, моделей и стратегий чанкинга',
      'Контроль качества ответов по реальным тикетам',
      'Приоритетное исправление инцидентов (L3)',
    ],
    highlighted: false,
  },
];

export default function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const handleSelect = (planName: string) => {
    onSelectPlan?.(planName);
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="w-full bg-[#040404] py-24 lg:py-32">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <h2
            className="fade-blur-element font-heading font-bold text-white leading-tight mb-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
          >
            Понятная стоимость владения (TCO)
          </h2>
          <p className="fade-blur-element font-mono text-brand-base text-sm max-w-[680px] mx-auto">
            Фиксированная стоимость внедрения. Выбирайте контур под бюджет — от РФ-облака без
            затрат на железо до полного On-Premise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {PLANS.map((plan, i) => (
            <div
              key={plan.name}
              className={`fade-blur-element relative flex flex-col rounded-xl p-8 lg:p-10 transition-all duration-500 ${
                plan.highlighted
                  ? 'bg-[#0b100b] border-2 border-brand-base md:scale-[1.02] shadow-[0_0_40px_rgba(210,216,178,0.1)]'
                  : 'bg-white/[0.03] border border-white/10 hover:border-white/25'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-base text-[#040404] font-mono text-[10px] font-bold tracking-wider rounded-full whitespace-nowrap">
                  РЕКОМЕНДУЕМ
                </span>
              )}

              <span className="font-mono text-[10px] text-warmgray/60 tracking-widest uppercase mb-2">
                {plan.subtitle}
              </span>
              <h3 className="font-heading font-bold text-white text-xl mb-4">
                {plan.name}
              </h3>

              <div className="mb-6">
                <span className="font-heading font-bold text-white text-3xl">
                  {plan.price}
                </span>
                <span className="font-mono text-warmgray/60 text-xs ml-2">
                  {plan.priceNote}
                </span>
              </div>

              <div className="flex items-center gap-2 mb-6 pb-6 border-b border-white/10">
                <span className="font-mono text-brand-base text-[10px] tracking-wider">
                  СРОК ЗАПУСКА:
                </span>
                <span className="font-mono text-warmgray/85 text-xs">{plan.timeline}</span>
              </div>

              <ul className="flex-1 space-y-3 mb-8">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-base mt-1.5 flex-shrink-0" />
                    <span className="font-mono text-warmgray/80 text-xs leading-relaxed">
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => handleSelect(plan.name)}
                className={`w-full py-3 font-heading text-sm rounded transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-brand-base text-[#040404] font-bold hover:brightness-110'
                    : 'border border-white/20 text-warmgray hover:border-brand-base hover:text-brand-base'
                }`}
              >
                Выбрать план
              </button>
            </div>
          ))}
        </div>

        <div className="fade-blur-element relative rounded-xl border border-brand-base/25 bg-brand-ink/10 p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <h3 className="font-heading font-bold text-white text-xl mb-2">
              Реалистичная окупаемость — от 3 до 9 месяцев
            </h3>
            <p className="font-mono text-warmgray/80 text-sm max-w-[600px] leading-relaxed">
              В контуре РФ-облака 152-ФЗ или на арендованном GPU внедрение обычно окупается за
              3–5 месяцев без затрат на покупку сервера. Для On-Premise с покупкой собственного
              GPU — за 6–12 месяцев в зависимости от штата L1. Проверьте на своих цифрах в
              калькуляторе выше.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              document.querySelector('#calculator')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3 bg-brand-base text-[#040404] font-heading font-bold text-sm rounded hover:brightness-110 transition-all duration-300 whitespace-nowrap flex-shrink-0"
          >
            Проверить в калькуляторе
          </button>
        </div>
      </div>
    </section>
  );
}
