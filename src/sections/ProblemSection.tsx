const PROBLEMS = [
  {
    title: 'Раздутый ФОТ и ночные смены',
    body: 'Для закрытия одного круглосуточного поста требуется минимум 4,2 ставки (FTE) с учётом отпусков и больничных. При смене из 3 операторов вы оплачиваете труд 13 человек каждый месяц. RAG-агент забирает типовые ночные, выходные и пиковые запросы — 40–60% потока L1.',
    tag: '4.2 FTE на место',
  },
  {
    title: 'Риски 152-ФЗ и утечки в публичные LLM',
    body: 'Отправка тикетов и клиентских данных в зарубежные API (ChatGPT, Claude) — это прямое нарушение 152-ФЗ и риск утечки коммерческой тайны. Штрафы за утечку ПДн достигают 15–20 млн ₽, а при повторном инциденте включаются оборотные штрафы от 1% до 3% выручки.',
    tag: 'Штрафы до 15–20 млн ₽',
  },
  {
    title: 'Текучка кадров на однотипной рутине',
    body: '40–60% запросов первой линии — это повторяющиеся вопросы: доступы, статусы, инструкции, типовые ошибки. Сотрудники быстро выгорают работать «копипастерами», а бизнес снова и снова оплачивает найм, онбординг и замену ушедших специалистов.',
    tag: '40–60% — типовые запросы',
  },
  {
    title: 'Дорогое железо и страх вложений в GPU',
    body: 'На фоне дефицита и цен на видеокарты покупка собственного отказоустойчивого GPU-сервера стоит миллионы и далеко не всегда оправдана. Мы не навязываем CapEx: подбираем контур под реальный объём тикетов — от РФ-облака 152-ФЗ до аренды GPU или On-Premise.',
    tag: 'Без лишнего CapEx',
  },
];

export default function ProblemSection() {
  return (
    <section id="features" className="w-full bg-[#040404] py-24 lg:py-32">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <h2
          className="fade-blur-element font-heading text-white text-center font-bold leading-tight mb-16"
          style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
        >
          Почему расширение штата L1, публичные ИИ и слепая закупка GPU сжигают бюджет
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROBLEMS.map((card, i) => (
            <div
              key={card.title}
              className="fade-blur-element relative bg-offwhite rounded-xl p-8 lg:p-10 group hover:shadow-[0_0_40px_rgba(210,216,178,0.08)] transition-shadow duration-500"
              style={{
                transitionDelay: `${i * 80}ms`,
              }}
            >
              <div
                className="absolute inset-0 rounded-xl opacity-[0.03] pointer-events-none"
                style={{
                  backgroundImage: 'url(/images/card-texture.jpg)',
                  backgroundSize: '200px',
                }}
              />
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-[#040404] text-brand-base font-mono text-[10px] tracking-wider uppercase rounded mb-6">
                  {card.tag}
                </span>
                <h3 className="font-heading font-bold text-[#040404] text-lg mb-4 leading-snug">
                  {card.title}
                </h3>
                <p className="font-mono text-[#040404]/75 text-sm leading-relaxed">
                  {card.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
