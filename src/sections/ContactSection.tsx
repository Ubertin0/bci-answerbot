import LeadForm from '../components/LeadForm';

interface ContactSectionProps {
  selectedPlan?: string;
}

export default function ContactSection({ selectedPlan }: ContactSectionProps) {
  return (
    <section id="contact" className="w-full bg-[#040404] py-24 lg:py-32 border-t border-white/10">
      <div className="max-w-[820px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <h2
            className="fade-blur-element font-heading font-bold text-white leading-tight mb-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
          >
            Обсудим архитектуру под ваш контур
          </h2>
          <p className="fade-blur-element font-mono text-warmgray/75 text-sm max-w-[620px] mx-auto">
            Оставьте заявку — разберём ваш поток тикетов, подберём оптимальный контур (РФ-облако
            152-ФЗ, аренда GPU или On-Premise) и оценим экономику пилота.
          </p>
        </div>

        <div className="max-w-[580px] mx-auto">
          <LeadForm selectedPlan={selectedPlan} />
        </div>

        <div className="text-center mt-10 space-y-3">
          <p className="font-mono text-xs text-warmgray/70">Или напишите мне напрямую:</p>
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="https://t.me/BalandinEugene"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-brand-base hover:underline underline-offset-4 transition-colors"
            >
              Telegram (@BalandinEugene)
            </a>
            <a
              href="https://www.linkedin.com/in/eugene-balandin"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-warmgray/80 hover:text-brand-base underline underline-offset-4 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://wa.me/79029824436"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-warmgray/80 hover:text-brand-base underline underline-offset-4 transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
