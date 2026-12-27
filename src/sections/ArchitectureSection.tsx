const PIPELINE_STEPS = [
  {
    num: '01',
    title: 'Входной интерфейс',
    desc: 'Запрос поступает из вашего Service Desk или канала связи: Jira Service Management, Битрикс24, OTRS, Helpdesk или Telegram.',
  },
  {
    num: '02',
    title: 'Оркестрация (n8n)',
    desc: 'Локальный инстанс n8n принимает вебхук, нормализует текст, очищает служебный шум и маршрутизирует запрос.',
  },
  {
    num: '03',
    title: 'Векторный поиск (Qdrant)',
    desc: 'Запрос преобразуется в эмбеддинг и ищет релевантные фрагменты регламентов, инструкций и закрытых тикетов в Qdrant.',
  },
  {
    num: '04',
    title: 'Инференс LLM (3 варианта контура)',
    desc: 'РФ-облако 152-ФЗ (Yandex Foundation Models, GigaChat, Cloud.ru), арендованный GPU в РФ ЦОД или локальный сервер (vLLM / Ollama + Qwen / Llama).',
  },
  {
    num: '05',
    title: 'Выдача решения',
    desc: 'Время обработки: 5–15 секунд. При низкой уверенности тикет автоматически эскалируется на L1/L2 с кратким резюме.',
  },
];

const DEPLOYMENT_MODES = [
  {
    metric: 'Затраты на железо (CapEx)',
    cloud: '0 ₽',
    rent: '0 ₽',
    onprem: '0 ₽ (если сервер есть) или от 1,5–2+ млн ₽',
  },
  {
    metric: 'Ежемесячный OpEx',
    cloud: '~25–50 тыс. ₽ (API по факту)',
    rent: '~60–120 тыс. ₽ (выделенный GPU)',
    onprem: '~15 тыс. ₽ (электричество и обслуживание)',
  },
  {
    metric: 'Срок запуска',
    cloud: 'от 2 недель',
    rent: '2–4 недели',
    onprem: '4–6 недель',
  },
  {
    metric: 'Соответствие 152-ФЗ',
    cloud: 'Да (РФ-провайдеры с аттестацией)',
    rent: 'Да (изолированный РФ ЦОД)',
    onprem: 'Максимальное (полный Air-Gap)',
  },
  {
    metric: 'Когда выбирать',
    cloud: 'Быстрый пилот и старт без закупки серверов',
    rent: 'Данные нельзя слать в API, но покупать GPU невыгодно',
    onprem: 'Жёсткий запрет СБ на выход трафика или есть свой сервер',
  },
];

const CAPABILITIES = [
  {
    title: 'Бесшовная интеграция',
    desc: 'Благодаря оркестратору n8n агент связывается с корпоративными Helpdesk, CRM и legacy-системами по REST API и вебхукам.',
  },
  {
    title: 'Контролируемый TCO без лишнего CapEx',
    desc: 'Подбираем контур под реальный поток тикетов: старт в РФ-облаке 152-ФЗ или аренда GPU без миллионов на покупку видеокарт.',
  },
  {
    title: '152-ФЗ и прозрачность для ИБ',
    desc: 'Никаких обращений в зарубежные ChatGPT и Claude. Понятные схемы потоков данных, логирование и контроль доступа.',
  },
  {
    title: 'Снижение TTR и разгрузка L2',
    desc: 'Типовые запросы закрываются за 5–15 секунд с указанием источника, а сложные кейсы приходят на L2 уже с резюме.',
  },
];

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="w-full bg-offwhite py-24 lg:py-32">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <h2
            className="fade-blur-element font-heading font-bold text-[#040404] leading-tight mb-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
          >
            Прозрачная архитектура под ваш контур безопасности
          </h2>
          <p className="fade-blur-element font-mono text-[#040404]/65 text-sm max-w-[680px] mx-auto">
            Один и тот же надёжный пайплайн работает в РФ-облаке 152-ФЗ, на арендованном GPU в
            российском ЦОД или в полностью изолированном On-Premise контуре.
          </p>
        </div>

        {/* Clean SVG Pipeline Diagram */}
        <div className="fade-blur-element mb-16 rounded-2xl bg-[#070907] border border-[#040404]/15 p-4 sm:p-8 overflow-x-auto shadow-lg">
          <svg
            viewBox="0 0 1120 220"
            className="w-full min-w-[780px] h-auto"
            role="img"
            aria-label="Схема пайплайна BCI: Service Desk, Оркестратор n8n, Векторная БД Qdrant, Инференс LLM (РФ-облако 152-ФЗ / Аренда GPU / On-Premise vLLM), Ответ в тикет за 5–15 секунд"
          >
            <defs>
              <marker
                id="bci-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#D2D8B2" />
              </marker>
            </defs>

            {/* Connecting arrows */}
            <line x1="196" y1="108" x2="234" y2="108" stroke="#D2D8B2" strokeWidth="2" markerEnd="url(#bci-arrow)" />
            <line x1="418" y1="108" x2="456" y2="108" stroke="#D2D8B2" strokeWidth="2" markerEnd="url(#bci-arrow)" />
            <line x1="640" y1="108" x2="678" y2="108" stroke="#D2D8B2" strokeWidth="2" markerEnd="url(#bci-arrow)" />
            <line x1="884" y1="108" x2="922" y2="108" stroke="#D2D8B2" strokeWidth="2" markerEnd="url(#bci-arrow)" />

            {/* Node 1: Service Desk */}
            <rect x="16" y="46" width="180" height="124" rx="14" fill="#101410" stroke="#D2D8B2" strokeOpacity="0.35" strokeWidth="1.5" />
            <text x="106" y="76" textAnchor="middle" fill="#D2D8B2" fontSize="10" fontFamily="monospace" letterSpacing="1.5">01 • INPUT</text>
            <text x="106" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="sans-serif">Service Desk</text>
            <text x="106" y="130" textAnchor="middle" fill="#D1D1C9" fontSize="11" fontFamily="monospace">Jira / Битрикс24</text>
            <text x="106" y="148" textAnchor="middle" fill="#D1D1C9" fontSize="11" fontFamily="monospace">OTRS / Telegram</text>

            {/* Node 2: n8n Orchestrator */}
            <rect x="238" y="46" width="180" height="124" rx="14" fill="#101410" stroke="#D2D8B2" strokeOpacity="0.35" strokeWidth="1.5" />
            <text x="328" y="76" textAnchor="middle" fill="#D2D8B2" fontSize="10" fontFamily="monospace" letterSpacing="1.5">02 • ORCHESTRATION</text>
            <text x="328" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="sans-serif">Оркестратор n8n</text>
            <text x="328" y="130" textAnchor="middle" fill="#D1D1C9" fontSize="11" fontFamily="monospace">Webhooks & REST API</text>
            <text x="328" y="148" textAnchor="middle" fill="#D1D1C9" fontSize="11" fontFamily="monospace">Валидация / Маршруты</text>

            {/* Node 3: Qdrant Vector DB */}
            <rect x="460" y="46" width="180" height="124" rx="14" fill="#101410" stroke="#D2D8B2" strokeOpacity="0.35" strokeWidth="1.5" />
            <text x="550" y="76" textAnchor="middle" fill="#D2D8B2" fontSize="10" fontFamily="monospace" letterSpacing="1.5">03 • RAG RETRIEVAL</text>
            <text x="550" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="sans-serif">Векторная БД Qdrant</text>
            <text x="550" y="130" textAnchor="middle" fill="#D1D1C9" fontSize="11" fontFamily="monospace">Регламенты / Wiki</text>
            <text x="550" y="148" textAnchor="middle" fill="#D1D1C9" fontSize="11" fontFamily="monospace">Порог релевантности</text>

            {/* Node 4: LLM Inference */}
            <rect x="682" y="34" width="202" height="148" rx="14" fill="#141c13" stroke="#D2D8B2" strokeWidth="1.8" />
            <text x="783" y="64" textAnchor="middle" fill="#D2D8B2" fontSize="10" fontFamily="monospace" letterSpacing="1.5">04 • INFERENCE (152-ФЗ)</text>
            <text x="783" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="sans-serif">Инференс LLM</text>
            <rect x="700" y="106" width="166" height="20" rx="4" fill="#070907" stroke="#4A6441" strokeWidth="1" />
            <text x="783" y="120" textAnchor="middle" fill="#D2D8B2" fontSize="10" fontFamily="monospace">РФ-облако 152-ФЗ</text>
            <rect x="700" y="130" width="166" height="20" rx="4" fill="#070907" stroke="#4A6441" strokeWidth="1" />
            <text x="783" y="144" textAnchor="middle" fill="#D2D8B2" fontSize="10" fontFamily="monospace">Аренда GPU в РФ ЦОД</text>
            <rect x="700" y="154" width="166" height="20" rx="4" fill="#070907" stroke="#4A6441" strokeWidth="1" />
            <text x="783" y="168" textAnchor="middle" fill="#D2D8B2" fontSize="10" fontFamily="monospace">On-Premise (vLLM/Ollama)</text>

            {/* Node 5: Output */}
            <rect x="926" y="46" width="178" height="124" rx="14" fill="#101410" stroke="#D2D8B2" strokeOpacity="0.35" strokeWidth="1.5" />
            <text x="1015" y="76" textAnchor="middle" fill="#D2D8B2" fontSize="10" fontFamily="monospace" letterSpacing="1.5">05 • OUTPUT</text>
            <text x="1015" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700" fontFamily="sans-serif">Ответ в тикет</text>
            <text x="1015" y="130" textAnchor="middle" fill="#D2D8B2" fontSize="11" fontFamily="monospace">5–15 секунд</text>
            <text x="1015" y="148" textAnchor="middle" fill="#D1D1C9" fontSize="10" fontFamily="monospace">или эскалация на L1/L2</text>

            {/* Caption */}
            <text x="560" y="206" textAnchor="middle" fill="#D1D1C9" fillOpacity="0.6" fontSize="10" fontFamily="monospace">
              Строгий RAG-контур: ответ формируется только на основе найденных документов со ссылками на источник
            </text>
          </svg>
        </div>

        {/* Pipeline steps */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-20">
          {PIPELINE_STEPS.map((step, i) => (
            <div
              key={step.num}
              className="fade-blur-element relative p-6 bg-white rounded-xl border border-[#040404]/10 hover:border-brand-ink/40 transition-all duration-300"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <span className="font-mono text-[10px] text-brand-ink tracking-wider mb-3 block font-bold">
                STEP {step.num}
              </span>
              <h3 className="font-heading font-bold text-[#040404] text-sm mb-2 leading-snug">
                {step.title}
              </h3>
              <p className="font-mono text-[#040404]/65 text-[11px] leading-relaxed">
                {step.desc}
              </p>
              {i < PIPELINE_STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-brand-ink/40 text-lg z-10"
                >
                  →
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Comparison table of 3 deployment contours */}
        <div className="fade-blur-element mb-20">
          <h3 className="font-heading font-bold text-[#040404] text-xl sm:text-2xl mb-3 text-center">
            Сравнение 3 вариантов контура развёртывания
          </h3>
          <p className="font-mono text-[#040404]/60 text-xs sm:text-sm text-center max-w-[660px] mx-auto mb-8">
            Начать можно в РФ-облаке 152-ФЗ без покупки видеокарт и при росте требований ИБ
            перенести тот же стек на арендованный GPU или в свой дата-центр.
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#040404]/15 bg-white shadow-sm">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="bg-[#0a0f0a] text-white">
                  <th className="p-4 sm:p-5 font-heading font-bold text-xs sm:text-sm border-b border-white/10 w-[22%]">
                    Параметр
                  </th>
                  <th className="p-4 sm:p-5 font-heading font-bold text-xs sm:text-sm border-b border-white/10 w-[26%] text-brand-base">
                    РФ-облако 152-ФЗ
                  </th>
                  <th className="p-4 sm:p-5 font-heading font-bold text-xs sm:text-sm border-b border-white/10 w-[26%]">
                    Аренда GPU в РФ ЦОД
                  </th>
                  <th className="p-4 sm:p-5 font-heading font-bold text-xs sm:text-sm border-b border-white/10 w-[26%]">
                    On-Premise Air-Gap
                  </th>
                </tr>
              </thead>
              <tbody className="font-mono text-xs text-[#040404]/80">
                {DEPLOYMENT_MODES.map((row, idx) => (
                  <tr
                    key={row.metric}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-[#f4f5f2]'}
                  >
                    <td className="p-4 sm:p-5 font-heading font-bold text-[#040404] border-b border-[#040404]/10">
                      {row.metric}
                    </td>
                    <td className="p-4 sm:p-5 border-b border-[#040404]/10 bg-brand-ink/[0.04]">
                      {row.cloud}
                    </td>
                    <td className="p-4 sm:p-5 border-b border-[#040404]/10">
                      {row.rent}
                    </td>
                    <td className="p-4 sm:p-5 border-b border-[#040404]/10">
                      {row.onprem}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Capabilities grid */}
        <h3 className="fade-blur-element font-heading font-bold text-[#040404] text-xl mb-8 text-center">
          Инфраструктура, которая защищает ваши инвестиции
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAPABILITIES.map((cap, i) => (
            <div
              key={cap.title}
              className="fade-blur-element p-7 bg-white rounded-xl border border-[#040404]/10"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="w-8 h-8 rounded-lg bg-brand-ink/10 flex items-center justify-center mb-4">
                <span className="font-mono text-brand-ink text-xs font-bold">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h4 className="font-heading font-bold text-[#040404] text-sm mb-3">
                {cap.title}
              </h4>
              <p className="font-mono text-[#040404]/65 text-[11px] leading-relaxed">
                {cap.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
