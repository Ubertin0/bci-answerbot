# BCI | Balandin Cloud Infrastructure

Лендинг и калькулятор окупаемости (ROI) для внедрения корпоративных RAG-агентов первой линии техподдержки (L1) с соблюдением 152-ФЗ: РФ-облако, аренда выделенного GPU в РФ ЦОД или On-Premise Air-Gap.

**Продакшн:** https://balandin-cloud.ru/

## Стек
- **Фронтенд:** Next.js 15 (App Router, `output: 'export'`), React 19, TypeScript
- **Стили и шрифты:** Tailwind CSS v3, локальные шрифты через `next/font/google` (`Inter`, `JetBrains Mono`, `Playfair Display`)
- **Экспорт PDF в ROI-калькуляторе:** ленивый импорт `html2canvas` и `jspdf`
- **SEO / AI-SEO:** динамический `src/app/sitemap.ts`, `public/robots.txt`, `public/llms.txt`, JSON-LD `@graph` (`Organization`, `Person`, `Service`, `FAQPage`), `src/app/opengraph-image.jpg`
- **Приём заявок:** Cloudflare Worker в `workers/telegram-leads/` (отправляет лиды в Telegram-бот, при недоступности вебхука форма откатывается к предзаполненному сообщению в Telegram)

## Локальная разработка
```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # ESLint
npm run build    # статический экспорт в ./out
```

## Деплой (GitHub Pages)
Деплой настроен через GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) при каждом пуше в ветку `main`.
- Источник GitHub Pages: **GitHub Actions** (`build_type: workflow`).
- Переменная репозитория `NEXT_PUBLIC_WEBHOOK_URL` (Settings → Secrets and variables → Actions → Variables) задаёт URL вебхука для формы заявок.

## Cloudflare Worker (заявки в Telegram)
Исходники лежат в [`workers/telegram-leads/`](workers/telegram-leads/) (секреты в git не хранятся).

```bash
cd workers/telegram-leads
npx wrangler login
npx wrangler deploy
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
```

При смене URL воркера (например, после привязки собственного поддомена) обновите `NEXT_PUBLIC_WEBHOOK_URL` в GitHub Variables и перезапустите workflow `Deploy to GitHub Pages`.
