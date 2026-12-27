'use client';

import { useState, useMemo, useRef } from 'react';
import {
  TrendingDown,
  Clock,
  Server,
  BarChart3,
  ShieldCheck,
  Download,
  AlertTriangle,
} from 'lucide-react';

type DeploymentMode = 'cloud' | 'rent' | 'onprem';

interface ContourConfig {
  id: DeploymentMode;
  label: string;
  shortLabel: string;
  defaultHardwareCost: number;
  infraOpex: number;
  infraNote: string;
}

const CONTOURS: Record<DeploymentMode, ContourConfig> = {
  cloud: {
    id: 'cloud',
    label: 'РФ-облако 152-ФЗ',
    shortLabel: 'РФ-облако',
    defaultHardwareCost: 0,
    infraOpex: 35000,
    infraNote: 'API Yandex Foundation Models / GigaChat / Cloud.ru (~35 000 ₽/мес)',
  },
  rent: {
    id: 'rent',
    label: 'Аренда GPU в РФ ЦОД',
    shortLabel: 'Аренда GPU',
    defaultHardwareCost: 0,
    infraOpex: 75000,
    infraNote: 'Выделенный GPU в Selectel / Cloud.ru / MWS (~75 000 ₽/мес)',
  },
  onprem: {
    id: 'onprem',
    label: 'On-Premise Air-Gap',
    shortLabel: 'On-Premise',
    defaultHardwareCost: 1800000,
    infraOpex: 15000,
    infraNote: 'Электричество и базовое обслуживание сервера (~15 000 ₽/мес)',
  },
};

const SLA_MONTHLY_COST = 80000;

export default function RoiCalculator() {
  const [mode, setMode] = useState<DeploymentMode>('cloud');
  const [l1Staff, setL1Staff] = useState(6);
  const [avgSalary, setAvgSalary] = useState(120000);
  const [nightShiftCost, setNightShiftCost] = useState(60000);
  const [hrCost, setHrCost] = useState(40000);
  const [hardwareCost, setHardwareCost] = useState(0);
  const [integrationCost, setIntegrationCost] = useState(850000);
  const [automationRate, setAutomationRate] = useState(50);
  const [includeSla, setIncludeSla] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const calculatorRef = useRef<HTMLDivElement>(null);

  const contour = CONTOURS[mode];

  const handleModeChange = (nextMode: DeploymentMode) => {
    setMode(nextMode);
    setHardwareCost(CONTOURS[nextMode].defaultHardwareCost);
  };

  const handleExportPDF = async () => {
    if (!calculatorRef.current) return;
    setIsExporting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 120));
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf'),
      ]);

      const canvas = await html2canvas(calculatorRef.current, {
        scale: 2,
        backgroundColor: '#0d0f0d',
        windowWidth: 1200,
      });
      const imgData = canvas.toDataURL('image/jpeg', 0.94);
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const imgRatio = canvas.width / canvas.height;
      const pdfHeight = pdfWidth / imgRatio;

      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, Math.min(pdfHeight, 297));
      pdf.save(`BCI_ROI_${mode}.pdf`);
    } catch (error) {
      console.error('Ошибка экспорта PDF:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const metrics = useMemo(() => {
    const automationFactor = automationRate / 100;
    const baseMonthlyCost = l1Staff * avgSalary + nightShiftCost + hrCost;
    const currentYearlyCost = baseMonthlyCost * 12;

    const infraOpex = CONTOURS[mode].infraOpex;
    const slaCost = includeSla ? SLA_MONTHLY_COST : 0;
    const effectiveHardwareCost = mode === 'onprem' ? hardwareCost : 0;

    const newMonthlyCost =
      baseMonthlyCost * (1 - automationFactor) + infraOpex + slaCost;
    const monthlySavings = baseMonthlyCost - newMonthlyCost;
    const totalInvestment = effectiveHardwareCost + integrationCost;
    const paybackPeriod =
      monthlySavings > 0 ? totalInvestment / monthlySavings : null;

    const tcoWithoutAI_1Yr = currentYearlyCost;
    const tcoWithAI_1Yr = totalInvestment + newMonthlyCost * 12;

    return {
      currentMonthlyCost: baseMonthlyCost,
      newMonthlyCost,
      infraOpex,
      slaCost,
      monthlySavings,
      totalInvestment,
      effectiveHardwareCost,
      paybackPeriod,
      tcoWithoutAI_1Yr,
      tcoWithAI_1Yr,
    };
  }, [
    mode,
    l1Staff,
    avgSalary,
    nightShiftCost,
    hrCost,
    hardwareCost,
    integrationCost,
    automationRate,
    includeSla,
  ]);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      maximumFractionDigits: 0,
    }).format(Math.round(value));

  const formatMonths = (value: number | null) =>
    value !== null && Number.isFinite(value) ? `${value.toFixed(1)} мес.` : 'Не окупается';

  const maxTco = Math.max(metrics.tcoWithoutAI_1Yr, metrics.tcoWithAI_1Yr, 1);
  const heightWithoutAI = `${Math.max(12, Math.round((metrics.tcoWithoutAI_1Yr / maxTco) * 100))}%`;
  const heightWithAI = `${Math.max(12, Math.round((metrics.tcoWithAI_1Yr / maxTco) * 100))}%`;

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div
        ref={calculatorRef}
        className="p-5 sm:p-8 bg-[#0d0f0d] text-white rounded-2xl border border-white/10 shadow-[0_0_60px_rgba(74,100,65,0.12)]"
      >
        {/* PDF Header */}
        {isExporting && (
          <div className="mb-8 pb-6 border-b border-white/15">
            <div className="flex flex-wrap justify-between items-end gap-4">
              <div>
                <p className="font-heading font-bold text-2xl text-white mb-1">
                  BCI | Balandin Cloud Infrastructure
                </p>
                <p className="font-mono text-xs text-warmgray/80">
                  Предварительный расчёт окупаемости (ROI) внедрения RAG-агента
                </p>
              </div>
              <div className="text-right font-mono text-xs text-warmgray/70">
                <p>Дата расчёта: {new Date().toLocaleDateString('ru-RU')}</p>
                <p>Контур: {contour.label}</p>
              </div>
            </div>
          </div>
        )}

        {/* Contour selector */}
        <div className="mb-8">
          <p className="font-mono text-[11px] text-warmgray/70 uppercase tracking-widest mb-3">
            1. Выберите контур развёртывания
          </p>
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-3"
            role="radiogroup"
            aria-label="Выбор контура развёртывания"
          >
            {(Object.values(CONTOURS) as ContourConfig[]).map((item) => {
              const active = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => handleModeChange(item.id)}
                  className={`p-4 rounded-xl border text-left transition-all duration-300 ${
                    active
                      ? 'border-brand-base bg-brand-base/10 text-white shadow-[0_0_24px_rgba(210,216,178,0.08)]'
                      : 'border-white/10 bg-white/[0.02] text-warmgray/75 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <div className="font-heading font-bold text-sm mb-1">{item.label}</div>
                  <div className="font-mono text-[11px] text-warmgray/70">
                    {item.id === 'cloud' && '0 ₽ CapEx • ~35 тыс. ₽/мес API'}
                    {item.id === 'rent' && '0 ₽ CapEx • ~75 тыс. ₽/мес GPU'}
                    {item.id === 'onprem' && 'Свой / новый сервер • ~15 тыс. ₽/мес'}
                  </div>
                </button>
              );
            })}
          </div>
          <p className="mt-2 font-mono text-[11px] text-brand-base/80">{contour.infraNote}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left inputs */}
          <div className="lg:col-span-5 space-y-6 bg-[#070907] p-6 rounded-xl border border-white/10">
            <h3 className="font-heading font-bold text-base text-white border-b border-white/10 pb-3 flex items-center gap-2">
              <Server className="w-4 h-4 text-brand-base" />
              2. Вводные данные
            </h3>

            <div className="space-y-4">
              <p className="font-mono text-[10px] text-warmgray/60 uppercase tracking-widest">
                Текущая поддержка L1 (OpEx)
              </p>

              <div>
                <div className="flex justify-between mb-1.5 font-mono text-xs">
                  <label htmlFor="roi-staff" className="text-warmgray/85">
                    Штат L1 (чел.)
                  </label>
                  <span className="font-bold text-brand-base">{l1Staff}</span>
                </div>
                <input
                  id="roi-staff"
                  type="range"
                  min="2"
                  max="50"
                  step="1"
                  value={l1Staff}
                  onChange={(e) => setL1Staff(Number(e.target.value))}
                  className="w-full accent-[#D2D8B2]"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1.5 font-mono text-xs">
                  <label htmlFor="roi-salary" className="text-warmgray/85">
                    ФОТ 1 оператора + налоги (₽/мес)
                  </label>
                  <span className="font-bold text-brand-base">{formatCurrency(avgSalary)}</span>
                </div>
                <input
                  id="roi-salary"
                  type="range"
                  min="60000"
                  max="250000"
                  step="10000"
                  value={avgSalary}
                  onChange={(e) => setAvgSalary(Number(e.target.value))}
                  className="w-full accent-[#D2D8B2]"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1.5 font-mono text-xs">
                  <label htmlFor="roi-night" className="text-warmgray/85">
                    Ночные / выходные доплаты (₽/мес)
                  </label>
                  <span className="font-bold text-brand-base">{formatCurrency(nightShiftCost)}</span>
                </div>
                <input
                  id="roi-night"
                  type="range"
                  min="0"
                  max="400000"
                  step="10000"
                  value={nightShiftCost}
                  onChange={(e) => setNightShiftCost(Number(e.target.value))}
                  className="w-full accent-[#D2D8B2]"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1.5 font-mono text-xs">
                  <label htmlFor="roi-hr" className="text-warmgray/85">
                    Скрытые HR-расходы и текучка (₽/мес)
                  </label>
                  <span className="font-bold text-brand-base">{formatCurrency(hrCost)}</span>
                </div>
                <input
                  id="roi-hr"
                  type="range"
                  min="0"
                  max="250000"
                  step="10000"
                  value={hrCost}
                  onChange={(e) => setHrCost(Number(e.target.value))}
                  className="w-full accent-[#D2D8B2]"
                />
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10">
              <p className="font-mono text-[10px] text-warmgray/60 uppercase tracking-widest">
                Инвестиции и автоматизация
              </p>

              {mode === 'onprem' && (
                <div>
                  <div className="flex justify-between mb-1.5 font-mono text-xs">
                    <label htmlFor="roi-hardware" className="text-warmgray/85">
                      Покупка GPU-сервера (₽)
                    </label>
                    <span className="font-bold text-brand-base">
                      {formatCurrency(hardwareCost)}
                    </span>
                  </div>
                  <input
                    id="roi-hardware"
                    type="range"
                    min="0"
                    max="5000000"
                    step="100000"
                    value={hardwareCost}
                    onChange={(e) => setHardwareCost(Number(e.target.value))}
                    className="w-full accent-[#D2D8B2]"
                  />
                  <p className="font-mono text-[10px] text-warmgray/60 mt-1">
                    Поставьте 0 ₽, если сервер уже есть в вашей инфраструктуре.
                  </p>
                </div>
              )}

              <div>
                <div className="flex justify-between mb-1.5 font-mono text-xs">
                  <label htmlFor="roi-integration" className="text-warmgray/85">
                    Внедрение BCI (₽)
                  </label>
                  <span className="font-bold text-brand-base">
                    {formatCurrency(integrationCost)}
                  </span>
                </div>
                <input
                  id="roi-integration"
                  type="range"
                  min="250000"
                  max="2000000"
                  step="50000"
                  value={integrationCost}
                  onChange={(e) => setIntegrationCost(Number(e.target.value))}
                  className="w-full accent-[#D2D8B2]"
                />
                <p className="font-mono text-[10px] text-warmgray/60 mt-1">
                  Пилот от 250 000 ₽ • Production от 850 000 ₽
                </p>
              </div>

              <div>
                <div className="flex justify-between mb-1.5 font-mono text-xs">
                  <label htmlFor="roi-auto" className="text-warmgray/85">
                    Доля автоматизации L1 (%)
                  </label>
                  <span className="font-bold text-brand-base">{automationRate}%</span>
                </div>
                <input
                  id="roi-auto"
                  type="range"
                  min="20"
                  max="70"
                  step="5"
                  value={automationRate}
                  onChange={(e) => setAutomationRate(Number(e.target.value))}
                  className="w-full accent-[#D2D8B2]"
                />
                <p className="font-mono text-[10px] text-warmgray/60 mt-1">
                  Реалистичный коридор для L1-поддержки — 40–60%.
                </p>
              </div>

              <label className="flex items-start gap-3 pt-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeSla}
                  onChange={(e) => setIncludeSla(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#D2D8B2]"
                />
                <span className="font-mono text-xs text-warmgray/85 leading-snug">
                  Учитывать SLA-сопровождение BCI (+80 000 ₽/мес)
                </span>
              </label>
            </div>
          </div>

          {/* Right metrics & chart */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {metrics.monthlySavings <= 0 && (
              <div className="flex items-start gap-3 p-4 rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-200 font-mono text-xs leading-relaxed">
                <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-400" />
                <span>
                  При текущих параметрах внедрение не окупается — попробуйте контур «РФ-облако
                  152-ФЗ», отключите опциональный SLA или скорректируйте вводные.
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#070907] p-6 rounded-xl border border-white/10 border-l-4 border-l-brand-base">
                <div className="flex items-center gap-2 text-warmgray/70 mb-2">
                  <Clock className="w-4 h-4 text-brand-base" />
                  <span className="font-mono text-[11px] uppercase tracking-wider">
                    Срок окупаемости
                  </span>
                </div>
                <div className="font-heading font-bold text-3xl sm:text-4xl text-white">
                  {formatMonths(metrics.paybackPeriod)}
                </div>
                <p className="font-mono text-[11px] text-warmgray/65 mt-2">
                  Без учёта периода запуска (2–6 недель).
                </p>
              </div>

              <div className="bg-[#070907] p-6 rounded-xl border border-white/10 border-l-4 border-l-emerald-400">
                <div className="flex items-center gap-2 text-warmgray/70 mb-2">
                  <TrendingDown className="w-4 h-4 text-emerald-400" />
                  <span className="font-mono text-[11px] uppercase tracking-wider">
                    Чистая экономия / мес
                  </span>
                </div>
                <div
                  className={`font-heading font-bold text-3xl sm:text-4xl ${
                    metrics.monthlySavings > 0 ? 'text-emerald-400' : 'text-amber-400'
                  }`}
                >
                  {formatCurrency(metrics.monthlySavings)}
                </div>
                <p className="font-mono text-[11px] text-warmgray/65 mt-2">
                  С учётом OpEx контура{includeSla ? ' и SLA' : ''}.
                </p>
              </div>
            </div>

            <div className="bg-[#111611] p-5 rounded-xl border border-brand-base/20">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
                <div>
                  <span className="text-warmgray/65 block mb-1">Разовые инвестиции (CapEx):</span>
                  <span className="text-lg font-heading font-bold text-white">
                    {formatCurrency(metrics.totalInvestment)}
                  </span>
                  <span className="block text-[10px] text-warmgray/60 mt-0.5">
                    Внедрение {formatCurrency(integrationCost)}
                    {metrics.effectiveHardwareCost > 0
                      ? ` + сервер ${formatCurrency(metrics.effectiveHardwareCost)}`
                      : ' + 0 ₽ на железо'}
                  </span>
                </div>
                <div>
                  <span className="text-warmgray/65 block mb-1">
                    Ежемесячный OpEx после внедрения:
                  </span>
                  <span className="text-lg font-heading font-bold text-brand-base">
                    {formatCurrency(metrics.newMonthlyCost)}
                  </span>
                  <span className="block text-[10px] text-warmgray/60 mt-0.5">
                    Остаток L1 + инфра {formatCurrency(metrics.infraOpex)}
                    {includeSla ? ` + SLA ${formatCurrency(SLA_MONTHLY_COST)}` : ''}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10 font-mono text-[11px] text-warmgray/80">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>
                  Контур: <strong className="text-white">{contour.label}</strong>. Расчёт
                  ориентировочный — точное ТЭО фиксируется после аудита очереди тикетов.
                </span>
              </div>
            </div>

            {/* TCO comparison chart */}
            <div className="bg-[#070907] p-6 rounded-xl border border-white/10 flex-grow flex flex-col min-h-[260px]">
              <h3 className="font-heading font-bold text-base text-white border-b border-white/10 pb-3 flex items-center gap-2 mb-6">
                <BarChart3 className="w-4 h-4 text-brand-base" />
                Сравнение TCO за первый год
              </h3>

              <div className="flex-grow flex items-end justify-center gap-12 sm:gap-20 pt-2 pb-2 h-[180px]">
                <div className="flex flex-col items-center justify-end h-full w-32 sm:w-36">
                  <span className="font-mono text-xs font-bold text-warmgray mb-2 whitespace-nowrap">
                    {formatCurrency(metrics.tcoWithoutAI_1Yr)}
                  </span>
                  <div
                    className="w-full bg-white/15 border border-white/15 rounded-t-lg transition-all duration-500 ease-out flex items-end justify-center pb-2"
                    style={{ height: heightWithoutAI }}
                  >
                    <span className="font-mono text-[10px] text-warmgray/80">100% OpEx</span>
                  </div>
                  <span className="font-heading text-xs font-bold text-warmgray mt-3">
                    Без агента
                  </span>
                </div>

                <div className="flex flex-col items-center justify-end h-full w-32 sm:w-36">
                  <span className="font-mono text-xs font-bold text-brand-base mb-2 whitespace-nowrap">
                    {formatCurrency(metrics.tcoWithAI_1Yr)}
                  </span>
                  <div
                    className="w-full bg-brand-ink border border-brand-base/60 rounded-t-lg transition-all duration-500 ease-out flex items-end justify-center pb-2"
                    style={{ height: heightWithAI }}
                  >
                    <span className="font-mono text-[10px] text-brand-base">
                      {metrics.tcoWithAI_1Yr > 0
                        ? `${Math.round((metrics.totalInvestment / metrics.tcoWithAI_1Yr) * 100)}% разово`
                        : ''}
                    </span>
                  </div>
                  <span className="font-heading text-xs font-bold text-brand-base mt-3">
                    С агентом BCI
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PDF Footer */}
        {isExporting && (
          <div className="mt-8 pt-6 border-t border-white/15 bg-[#070907] p-5 rounded-xl">
            <div className="flex flex-wrap justify-between gap-4 font-mono text-xs text-warmgray/85">
              <div>
                <p className="font-heading font-bold text-white text-sm">Евгений Баландин</p>
                <p>Архитектор решения • BCI | Balandin Cloud Infrastructure</p>
              </div>
              <div className="text-right">
                <p>Telegram: @BalandinEugene</p>
                <p>WhatsApp: +7 902 982-44-36</p>
                <p>LinkedIn: linkedin.com/in/eugene-balandin</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleExportPDF}
          disabled={isExporting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-brand-base/40 bg-[#0d0f0d] text-brand-base font-mono text-xs rounded-lg hover:bg-brand-base hover:text-[#040404] transition-colors disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          {isExporting ? 'Генерация PDF...' : 'Скачать расчёт в PDF'}
        </button>
        <p className="font-mono text-[11px] text-warmgray/60">
          Формула учитывает пропорциональное снижение ФОТ, доплат и HR-издержек плюс OpEx
          выбранного контура.
        </p>
      </div>
    </div>
  );
}
