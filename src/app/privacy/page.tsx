import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Политика обработки персональных данных — BCI | Balandin Cloud Infrastructure',
  description:
    'Условия обработки персональных данных, оставленных через форму обратной связи на сайте balandin-cloud.ru, в соответствии с 152-ФЗ.',
  alternates: {
    canonical: 'https://balandin-cloud.ru/privacy/',
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#040404] text-white py-20 px-6 lg:px-10">
      <div className="max-w-[820px] mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-brand-base hover:underline underline-offset-4 mb-10"
        >
          ← Вернуться на главную
        </Link>

        <h1 className="font-heading font-bold text-2xl sm:text-4xl text-white mb-4 leading-tight">
          Политика обработки персональных данных
        </h1>
        <p className="font-mono text-xs text-warmgray/60 mb-12">
          BCI | Balandin Cloud Infrastructure • balandin-cloud.ru • Актуально на 2026 год
        </p>

        <div className="space-y-8 font-mono text-sm text-warmgray/80 leading-relaxed">
          <section>
            <h2 className="font-heading font-bold text-white text-lg mb-3">
              1. Общие положения
            </h2>
            <p>
              Настоящая политика определяет порядок обработки и защиты персональных данных пользователей сайта{' '}
              <span className="text-white">balandin-cloud.ru</span> в соответствии с Федеральным законом РФ от
              27.07.2006 № 152-ФЗ «О персональных данных».
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-white text-lg mb-3">
              2. Какие данные собираются
            </h2>
            <p>При заполнении формы обратной связи пользователь добровольно указывает:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-warmgray/75">
              <li>имя;</li>
              <li>контакт для связи (Telegram, email или телефон);</li>
              <li>название компании (необязательно);</li>
              <li>интересующий формат и контур внедрения (необязательно).</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading font-bold text-white text-lg mb-3">
              3. Цели обработки
            </h2>
            <p>
              Указанные данные используются исключительно для обратной связи по вашему запросу: консультации,
              проведения первичного технического аудита, подготовки архитектурной схемы и оценки сроков внедрения
              RAG-агента.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-white text-lg mb-3">
              4. Передача и хранение данных
            </h2>
            <p>
              Персональные данные не продаются и не передаются третьим лицам в рекламных целях. Если отправка формы
              выполняется через переход в Telegram, передача сообщения происходит напрямую между пользователем и
              контактом Евгения Баландина ({' '}
              <a
                href="https://t.me/BalandinEugene"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-base hover:underline"
              >
                @BalandinEugene
              </a>
              ). Сайт не использует сторонние рекламные трекеры, Google Analytics / GTM и маркетинговые cookies.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-bold text-white text-lg mb-3">
              5. Отзыв согласия и удаление данных
            </h2>
            <p>
              Вы вправе в любой момент запросить уточнение или удаление ваших контактных данных, а также отозвать
              согласие на их обработку, написав напрямую в Telegram ({' '}
              <a
                href="https://t.me/BalandinEugene"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-base hover:underline"
              >
                @BalandinEugene
              </a>
              ) или через{' '}
              <a
                href="https://www.linkedin.com/in/eugene-balandin"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-base hover:underline"
              >
                LinkedIn
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
