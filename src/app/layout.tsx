import './globals.css';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Playfair_Display } from 'next/font/google';
import { GoogleTagManager } from '@next/third-parties/google';
import { FAQ_ITEMS } from '../data/faq';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '700', '900'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  weight: ['400'],
  style: ['italic'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://balandin-cloud.ru'),
  title: 'BCI | Balandin Cloud Infrastructure — Корпоративный RAG-агент для L1-поддержки по 152-ФЗ',
  description:
    'Внедрение корпоративных RAG-агентов для автоматизации первой линии поддержки (L1). Закрывает 40–60% типовых тикетов за 5–15 сек. РФ-облако 152-ФЗ, аренда GPU или On-Premise.',
  keywords: [
    'корпоративный RAG-агент',
    'автоматизация L1-поддержки',
    'ИИ-агент для техподдержки',
    '152-ФЗ',
    'РФ-облако',
    'аренда GPU',
    'On-Premise',
    'Air-Gap',
    'n8n',
    'Qdrant',
    'vLLM',
    'Ollama',
  ],
  authors: [{ name: 'Евгений Баландин', url: 'https://www.linkedin.com/in/eugene-balandin' }],
  alternates: {
    canonical: 'https://balandin-cloud.ru/',
  },
  icons: {
    icon: '/bci-favicon.svg',
    shortcut: '/bci-favicon.svg',
  },
  openGraph: {
    title: 'BCI | Balandin Cloud Infrastructure — Корпоративный RAG-агент для L1-поддержки',
    description:
      'Закрывает 40–60% типовых обращений за 5–15 сек. Выбор контура по 152-ФЗ: РФ-облако без покупки GPU, выделенный GPU в РФ ЦОД или On-Premise Air-Gap.',
    url: 'https://balandin-cloud.ru/',
    siteName: 'BCI | Balandin Cloud Infrastructure',
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BCI | Balandin Cloud Infrastructure — RAG-агент для L1-поддержки',
    description:
      'Закрывает 40–60% типовых обращений за 5–15 сек. РФ-облако 152-ФЗ, аренда GPU или On-Premise.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://balandin-cloud.ru/#organization',
      name: 'BCI | Balandin Cloud Infrastructure',
      url: 'https://balandin-cloud.ru/',
      founder: { '@id': 'https://balandin-cloud.ru/#founder' },
      sameAs: [
        'https://www.linkedin.com/in/eugene-balandin',
        'https://t.me/BalandinEugene',
      ],
    },
    {
      '@type': 'Person',
      '@id': 'https://balandin-cloud.ru/#founder',
      name: 'Евгений Баландин',
      jobTitle: 'Платформенный инженер и архитектор RAG-систем',
      url: 'https://www.linkedin.com/in/eugene-balandin',
      worksFor: { '@id': 'https://balandin-cloud.ru/#organization' },
      sameAs: [
        'https://www.linkedin.com/in/eugene-balandin',
        'https://t.me/BalandinEugene',
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://balandin-cloud.ru/#service',
      name: 'Внедрение корпоративного RAG-агента BCI для L1-поддержки',
      serviceType: 'Автоматизация первой линии технической поддержки (RAG / LLM)',
      provider: { '@id': 'https://balandin-cloud.ru/#organization' },
      areaServed: {
        '@type': 'Country',
        name: 'RU',
      },
      description:
        'Проектирование и внедрение корпоративных RAG-агентов для автоматизации L1-поддержки и поиска по базе знаний. Закрывает 40–60% типовых тикетов за 5–15 секунд с соблюдением 152-ФЗ (РФ-облако, аренда GPU в РФ ЦОД или On-Premise Air-Gap).',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Тарифы внедрения BCI',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'Пилотный проект (Proof of Concept)',
            price: '250000',
            priceCurrency: 'RUB',
            availability: 'https://schema.org/InStock',
            description:
              'Развёртывание базового RAG-пайплайна в выбранном контуре за 2 недели, интеграция с 1 каналом и загрузка до 50 регламентов.',
          },
          {
            '@type': 'Offer',
            name: 'Production Внедрение',
            price: '850000',
            priceCurrency: 'RUB',
            availability: 'https://schema.org/InStock',
            description:
              'Полноценное внедрение за 4–6 недель: интеграция с Helpdesk/CRM (Jira, Битрикс24, OTRS), автосинхронизация Confluence/PDF, кастомные пайплайны n8n + Qdrant, документация для ИБ.',
          },
          {
            '@type': 'Offer',
            name: 'SLA и Поддержка (ежемесячно)',
            price: '80000',
            priceCurrency: 'RUB',
            availability: 'https://schema.org/InStock',
            description:
              'Опциональное сопровождение: мониторинг n8n/Qdrant, обновление промптов и моделей, контроль качества ответов, приоритетный L3.',
          },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://balandin-cloud.ru/#faq',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} ${jetbrainsMono.variable} ${playfairDisplay.variable}`}
    >
      <body className="bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        {children}
      </body>
      <GoogleTagManager gtmId="GTM-TTT5QVPC" />
    </html>
  );
}
