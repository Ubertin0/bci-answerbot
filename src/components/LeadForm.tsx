'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { Check, Copy, ExternalLink, Send } from 'lucide-react';

type FormStatus = 'idle' | 'loading' | 'success_webhook' | 'success_telegram' | 'error';

type TurnstileWidgetId = string;

interface TurnstileRenderOptions {
  sitekey: string;
  action: string;
  theme?: 'light' | 'dark' | 'auto';
  language?: string;
  callback: (token: string) => void;
  'expired-callback'?: () => void;
  'error-callback'?: () => void;
}

interface TurnstileApi {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => TurnstileWidgetId;
  reset: (widgetId: TurnstileWidgetId) => void;
  remove: (widgetId: TurnstileWidgetId) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

interface LeadFormProps {
  selectedPlan?: string;
}

const PLAN_OPTIONS = [
  'Консультация / аудит',
  'Пилотный проект',
  'Production Внедрение',
  'SLA и Поддержка',
];

const CONTOUR_OPTIONS = [
  'Пока не определились',
  'РФ-облако 152-ФЗ',
  'Аренда GPU в РФ ЦОД',
  'On-Premise Air-Gap',
];

const TURNSTILE_ACTION = 'contact';

export default function LeadForm({ selectedPlan }: LeadFormProps) {
  const webhookUrl = process.env.NEXT_PUBLIC_WEBHOOK_URL;
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const isTurnstileEnabled = Boolean(webhookUrl && turnstileSiteKey);

  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [telegramUrl, setTelegramUrl] = useState('');
  const [messageText, setMessageText] = useState('');
  const [copied, setCopied] = useState(false);

  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileError, setTurnstileError] = useState(false);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<TurnstileWidgetId | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    company: '',
    plan: selectedPlan || PLAN_OPTIONS[0],
    contour: CONTOUR_OPTIONS[0],
    comment: '',
    honeypot: '',
    consent: false,
  });

  useEffect(() => {
    if (selectedPlan && PLAN_OPTIONS.includes(selectedPlan)) {
      setFormData((prev) => ({ ...prev, plan: selectedPlan }));
    }
  }, [selectedPlan]);

  const renderTurnstile = useCallback(() => {
    if (
      !isTurnstileEnabled ||
      !turnstileSiteKey ||
      !turnstileContainerRef.current ||
      !window.turnstile ||
      turnstileWidgetIdRef.current !== null
    ) {
      return;
    }

    turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
      sitekey: turnstileSiteKey,
      action: TURNSTILE_ACTION,
      theme: 'dark',
      language: 'ru',
      callback: (token: string) => {
        setTurnstileToken(token);
        setTurnstileError(false);
      },
      'expired-callback': () => {
        setTurnstileToken('');
      },
      'error-callback': () => {
        setTurnstileToken('');
        setTurnstileError(true);
      },
    });
  }, [isTurnstileEnabled, turnstileSiteKey]);

  useEffect(() => {
    if (!isTurnstileEnabled) return;

    if (status === 'idle' || status === 'error') {
      renderTurnstile();
    }

    return () => {
      if (turnstileWidgetIdRef.current !== null && window.turnstile) {
        try {
          window.turnstile.remove(turnstileWidgetIdRef.current);
        } catch {
          // Widget may already be detached during view transition
        }
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [isTurnstileEnabled, status, renderTurnstile]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const buildMessageText = () => {
    const lines = [
      'Заявка с сайта balandin-cloud.ru',
      `Имя: ${formData.name.trim()}`,
      `Контакт: ${formData.contact.trim()}`,
      formData.company.trim() ? `Компания: ${formData.company.trim()}` : null,
      `Формат: ${formData.plan}`,
      `Контур: ${formData.contour}`,
      formData.comment.trim() ? `Задача: ${formData.comment.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (formData.honeypot) {
      setStatus('success_webhook');
      return;
    }

    if (!formData.name.trim() || !formData.contact.trim() || !formData.consent) {
      setErrorMessage('Пожалуйста, заполните обязательные поля и подтвердите согласие.');
      setStatus('error');
      return;
    }

    if (isTurnstileEnabled && !turnstileToken) {
      setErrorMessage(
        'Пожалуйста, дождитесь завершения проверки защиты от ботов (или напишите напрямую в Telegram).'
      );
      setStatus('error');
      return;
    }

    setStatus('loading');

    const formattedMessage = buildMessageText();
    const tgLink = `https://t.me/BalandinEugene?text=${encodeURIComponent(formattedMessage)}`;

    setMessageText(formattedMessage);
    setTelegramUrl(tgLink);

    if (!webhookUrl) {
      window.open(tgLink, '_blank', 'noopener,noreferrer');
      setStatus('success_telegram');
      return;
    }

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          contact: formData.contact.trim(),
          company: formData.company.trim(),
          plan: formData.plan,
          contour: formData.contour,
          comment: formData.comment.trim(),
          'cf-turnstile-response': turnstileToken,
          timestamp: new Date().toISOString(),
        }),
      });

      if (response.status === 429) {
        setErrorMessage(
          'Слишком много запросов. Подождите пару минут или напишите напрямую в Telegram.'
        );
        setStatus('error');
        return;
      }

      if (response.status === 403) {
        setErrorMessage(
          'Проверка защиты от ботов не пройдена. Попробуйте отправить форму ещё раз или напишите напрямую в Telegram.'
        );
        setStatus('error');
        return;
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus('success_webhook');
    } catch (error) {
      console.error('Webhook submission failed:', error);
      window.open(tgLink, '_blank', 'noopener,noreferrer');
      setStatus('success_telegram');
    } finally {
      if (turnstileWidgetIdRef.current !== null && window.turnstile) {
        try {
          window.turnstile.reset(turnstileWidgetIdRef.current);
        } catch {
          // Ignore reset errors if widget was unmounted
        }
      }
      setTurnstileToken('');
    }
  };

  if (status === 'success_webhook') {
    return (
      <div className="text-center py-8 px-6 rounded-xl border border-emerald-500/30 bg-emerald-500/5">
        <div className="w-12 h-12 rounded-full bg-emerald-500/15 flex items-center justify-center mx-auto mb-4">
          <Check className="w-6 h-6 text-emerald-400" />
        </div>
        <p className="text-white text-lg font-heading font-bold mb-2">
          Заявка отправлена
        </p>
        <p className="text-warmgray/80 font-mono text-xs leading-relaxed mb-6">
          Спасибо! Я изучу вводные и свяжусь с вами в течение рабочего дня. Если нужно срочно —
          напишите напрямую в Telegram.
        </p>
        <a
          href="https://t.me/BalandinEugene"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 border border-brand-base text-brand-base font-mono text-xs rounded-lg hover:bg-brand-base hover:text-[#040404] transition-colors"
        >
          Открыть Telegram (@BalandinEugene)
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  if (status === 'success_telegram') {
    return (
      <div className="py-8 px-6 rounded-xl border border-brand-base/35 bg-[#0b100b] text-center">
        <div className="w-12 h-12 rounded-full bg-brand-base/15 flex items-center justify-center mx-auto mb-4">
          <Send className="w-5 h-5 text-brand-base" />
        </div>
        <p className="text-white text-lg font-heading font-bold mb-2">
          Заявка готова к отправке в Telegram
        </p>
        <p className="text-warmgray/80 font-mono text-xs leading-relaxed mb-6">
          Мы открыли чат с <span className="text-white">@BalandinEugene</span> с предзаполненным
          текстом. Если окно не открылось автоматически — нажмите кнопку ниже или скопируйте текст.
        </p>

        <pre className="text-left font-mono text-[11px] text-warmgray/85 bg-[#040404] border border-white/10 rounded-lg p-4 mb-5 whitespace-pre-wrap break-words">
          {messageText}
        </pre>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-base text-[#040404] font-heading font-bold text-xs rounded-lg hover:brightness-110 transition-all"
          >
            Открыть Telegram с заявкой
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-white/20 text-warmgray hover:border-brand-base hover:text-brand-base font-mono text-xs rounded-lg transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Скопировано' : 'Скопировать текст'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-5 font-mono text-[11px] text-warmgray/60 hover:text-white underline underline-offset-4"
        >
          Вернуться к редактированию формы
        </button>
      </div>
    );
  }

  return (
    <>
      {isTurnstileEnabled && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={renderTurnstile}
        />
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="lead-name" className="block text-xs font-mono text-warmgray/80 mb-2">
              Имя <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              id="lead-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/15 rounded-lg text-white font-mono text-sm placeholder:text-warmgray/35 focus:outline-none focus:border-brand-base transition-colors"
              placeholder="Ваше имя"
            />
          </div>

          <div>
            <label htmlFor="lead-contact" className="block text-xs font-mono text-warmgray/80 mb-2">
              Telegram или Email <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              id="lead-contact"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/15 rounded-lg text-white font-mono text-sm placeholder:text-warmgray/35 focus:outline-none focus:border-brand-base transition-colors"
              placeholder="@username или email"
            />
          </div>
        </div>

        <div>
          <label htmlFor="lead-company" className="block text-xs font-mono text-warmgray/80 mb-2">
            Компания
          </label>
          <input
            type="text"
            id="lead-company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/15 rounded-lg text-white font-mono text-sm placeholder:text-warmgray/35 focus:outline-none focus:border-brand-base transition-colors"
            placeholder="Название компании (необязательно)"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="lead-plan" className="block text-xs font-mono text-warmgray/80 mb-2">
              Интересующий формат
            </label>
            <select
              id="lead-plan"
              name="plan"
              value={formData.plan}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/15 rounded-lg text-white font-mono text-sm focus:outline-none focus:border-brand-base transition-colors"
            >
              {PLAN_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-[#0a0a0a]">
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="lead-contour" className="block text-xs font-mono text-warmgray/80 mb-2">
              Желаемый контур
            </label>
            <select
              id="lead-contour"
              name="contour"
              value={formData.contour}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/15 rounded-lg text-white font-mono text-sm focus:outline-none focus:border-brand-base transition-colors"
            >
              {CONTOUR_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-[#0a0a0a]">
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="lead-comment" className="block text-xs font-mono text-warmgray/80 mb-2">
            Коротко о задаче
          </label>
          <textarea
            id="lead-comment"
            name="comment"
            rows={3}
            value={formData.comment}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-[#0a0a0a] border border-white/15 rounded-lg text-white font-mono text-sm placeholder:text-warmgray/35 focus:outline-none focus:border-brand-base transition-colors resize-none"
            placeholder="Сколько операторов L1, какой Helpdesk (Jira / Битрикс24 / OTRS / Telegram)..."
          />
        </div>

        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="lead-honeypot">Leave this empty</label>
          <input
            type="text"
            id="lead-honeypot"
            name="honeypot"
            value={formData.honeypot}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id="lead-consent"
            name="consent"
            checked={formData.consent}
            onChange={handleChange}
            required
            className="mt-1 w-4 h-4 accent-[#D2D8B2]"
          />
          <label htmlFor="lead-consent" className="text-xs font-mono text-warmgray/75 leading-relaxed">
            Я согласен на обработку персональных данных в соответствии с{' '}
            <Link
              href="/privacy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-base underline underline-offset-2 hover:brightness-110"
            >
              политикой обработки персональных данных
            </Link>{' '}
            <span className="text-red-400">*</span>
          </label>
        </div>

        {isTurnstileEnabled && (
          <div className="space-y-2">
            <div ref={turnstileContainerRef} className="min-h-[65px]" />
            {turnstileError && (
              <p className="font-mono text-[11px] text-amber-300 leading-relaxed">
                Не удалось загрузить проверку Cloudflare (возможно, её блокирует расширение
                браузера) — напишите напрямую в Telegram{' '}
                <a
                  href="https://t.me/BalandinEugene"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-base underline underline-offset-2"
                >
                  @BalandinEugene
                </a>
                .
              </p>
            )}
          </div>
        )}

        {status === 'error' && (
          <div className="text-red-400 text-xs font-mono" role="alert">
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={!formData.consent || status === 'loading' || (isTurnstileEnabled && !turnstileToken)}
          className="w-full py-4 bg-brand-base text-[#040404] font-heading font-bold text-sm rounded-lg hover:brightness-110 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:brightness-100"
        >
          {status === 'loading' ? 'Отправка...' : 'Отправить заявку'}
        </button>
      </form>
    </>
  );
}
