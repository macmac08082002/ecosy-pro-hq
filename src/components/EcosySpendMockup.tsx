import { useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  BellRing,
  Calculator,
  CalendarClock,
  Car,
  Check,
  Coffee,
  Delete,
  Home,
  Moon,
  Plus,
  Receipt,
  Repeat,
  ShieldCheck,
  ShoppingBag,
  Sun,
  Utensils,
  Wallet,
  WifiOff,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export type MockupScreen = 'ledger' | 'keypad' | 'radar';
type PhoneTheme = 'paper' | 'obsidian';
type CategoryKey = 'coffee' | 'dining' | 'transport' | 'shopping' | 'housing' | 'income';

interface DemoTx {
  id: string;
  category: CategoryKey;
  titleEn: string;
  titleVi: string;
  time: string;
  amountVnd: number;
  type: 'expense' | 'income';
}

interface DemoBill {
  id: string;
  name: string;
  cycleEn: string;
  cycleVi: string;
  amountVnd: number;
  daysLeft: number;
  isFreeTrial: boolean;
  reviewed: boolean;
}

const INITIAL_TXS: DemoTx[] = [
  {
    id: 'tx-1',
    category: 'coffee',
    titleEn: 'Morning Cold Brew',
    titleVi: 'Cà phê sáng',
    time: '08:15',
    amountVnd: 55000,
    type: 'expense',
  },
  {
    id: 'tx-2',
    category: 'dining',
    titleEn: 'Team Lunch Bowl',
    titleVi: 'Cơm trưa văn phòng',
    time: '12:20',
    amountVnd: 85000,
    type: 'expense',
  },
  {
    id: 'tx-3',
    category: 'transport',
    titleEn: 'Airport Metro & Ride',
    titleVi: 'Di chuyển nội thành',
    time: '17:45',
    amountVnd: 120000,
    type: 'expense',
  },
  {
    id: 'tx-4',
    category: 'income',
    titleEn: 'Design Retainer Transfer',
    titleVi: 'Thu nhập dự án',
    time: 'Yesterday',
    amountVnd: 4500000,
    type: 'income',
  },
];

const INITIAL_BILLS: DemoBill[] = [
  {
    id: 'bill-1',
    name: 'Cloud Storage Pro',
    cycleEn: 'Free Trial · Auto-renews',
    cycleVi: 'Dùng thử · Tự gia hạn',
    amountVnd: 249000,
    daysLeft: 1,
    isFreeTrial: true,
    reviewed: false,
  },
  {
    id: 'bill-2',
    name: 'iCloud+ 200GB',
    cycleEn: 'Monthly · Apple ID',
    cycleVi: 'Hàng tháng · Apple ID',
    amountVnd: 79000,
    daysLeft: 2,
    isFreeTrial: false,
    reviewed: false,
  },
  {
    id: 'bill-3',
    name: 'Spotify Premium',
    cycleEn: 'Monthly · Recurring',
    cycleVi: 'Hàng tháng · Định kỳ',
    amountVnd: 59000,
    daysLeft: 6,
    isFreeTrial: false,
    reviewed: false,
  },
  {
    id: 'bill-4',
    name: 'Fiber Internet',
    cycleEn: 'Monthly · Utility',
    cycleVi: 'Hàng tháng · Tiện ích',
    amountVnd: 265000,
    daysLeft: 11,
    isFreeTrial: false,
    reviewed: false,
  },
];

const CATEGORIES: {
  key: CategoryKey;
  labelEn: string;
  labelVi: string;
  type: 'expense' | 'income';
}[] = [
  { key: 'coffee', labelEn: 'Coffee', labelVi: 'Cà phê', type: 'expense' },
  { key: 'dining', labelEn: 'Dining', labelVi: 'Ăn uống', type: 'expense' },
  { key: 'transport', labelEn: 'Transit', labelVi: 'Di chuyển', type: 'expense' },
  { key: 'shopping', labelEn: 'Shop', labelVi: 'Mua sắm', type: 'expense' },
  { key: 'housing', labelEn: 'Home', labelVi: 'Nhà ở', type: 'expense' },
  { key: 'income', labelEn: 'Income', labelVi: 'Thu nhập', type: 'income' },
];

function CategoryIcon({ category, className }: { category: CategoryKey; className: string }) {
  switch (category) {
    case 'coffee':
      return <Coffee className={className} strokeWidth={1.75} />;
    case 'dining':
      return <Utensils className={className} strokeWidth={1.75} />;
    case 'transport':
      return <Car className={className} strokeWidth={1.75} />;
    case 'shopping':
      return <ShoppingBag className={className} strokeWidth={1.75} />;
    case 'housing':
      return <Home className={className} strokeWidth={1.75} />;
    case 'income':
      return <ArrowDownLeft className={className} strokeWidth={1.75} />;
  }
}

function formatMoney(vnd: number, locale: 'en' | 'vi'): string {
  if (locale === 'vi') {
    return `${vnd.toLocaleString('vi-VN')}đ`;
  }
  const usd = vnd / 25000;
  return `$${usd.toFixed(2)}`;
}

function evaluateSimpleExpression(expr: string): number {
  const cleaned = expr.replace(/[^0-9+]/g, '');
  if (!cleaned) return 0;
  return cleaned
    .split('+')
    .map((part) => parseInt(part, 10) || 0)
    .reduce((acc, n) => acc + n, 0);
}

interface EcosySpendMockupProps {
  defaultScreen?: MockupScreen;
  compact?: boolean;
}

export function EcosySpendMockup({
  defaultScreen = 'ledger',
  compact = false,
}: EcosySpendMockupProps) {
  const { locale, t } = useLanguage();
  const [screen, setScreen] = useState<MockupScreen>(defaultScreen);
  const [phoneTheme, setPhoneTheme] = useState<PhoneTheme>('paper');
  const [txs, setTxs] = useState<DemoTx[]>(INITIAL_TXS);
  const [bills, setBills] = useState<DemoBill[]>(INITIAL_BILLS);
  const [selectedCat, setSelectedCat] = useState<CategoryKey>('coffee');
  const [inputExpr, setInputExpr] = useState<string>('45000');
  const [justLogged, setJustLogged] = useState<boolean>(false);

  const isPaper = phoneTheme === 'paper';

  const palette = useMemo(
    () =>
      isPaper
        ? {
            canvas: 'bg-[#F8F7F4] text-[#111418]',
            surface: 'bg-[#FFFFFF] border-[#E6E3DC]',
            subtle: 'bg-[#F1EFEA]',
            border: 'border-[#E6E3DC]',
            textPrimary: 'text-[#111418]',
            textSecondary: 'text-[#525866]',
            textTertiary: 'text-[#646B78]',
            accentBg: 'bg-[#0F766E] text-white',
            accentSoft: 'bg-[#E6F4F1] text-[#0F766E]',
            accentText: 'text-[#0F766E]',
            expenseText: 'text-[#C2410C]',
            incomeText: 'text-[#15803D]',
            warningBox: 'bg-[#FEF3C7]/70 border-[#F59E0B]/30 text-[#92400E]',
            dangerPill: 'bg-[#FEE2E2] text-[#B91C1C]',
            warnPill: 'bg-[#FEF3C7] text-[#B45309]',
            progressTrack: 'bg-[#E6E3DC]',
            progressFill: 'bg-[#0F766E]',
          }
        : {
            canvas: 'bg-[#0B0D10] text-[#F4F5F7]',
            surface: 'bg-[#14171D] border-[#262B36]',
            subtle: 'bg-[#1C2029]',
            border: 'border-[#262B36]',
            textPrimary: 'text-[#F4F5F7]',
            textSecondary: 'text-[#9AA3B2]',
            textTertiary: 'text-[#818A9A]',
            accentBg: 'bg-[#2DD4BF] text-[#0B0D10]',
            accentSoft: 'bg-[#112A28] text-[#2DD4BF]',
            accentText: 'text-[#2DD4BF]',
            expenseText: 'text-[#FB923C]',
            incomeText: 'text-[#4ADE80]',
            warningBox: 'bg-[#FBBF24]/10 border-[#FBBF24]/25 text-[#FBBF24]',
            dangerPill: 'bg-[#F87171]/15 text-[#F87171]',
            warnPill: 'bg-[#FBBF24]/15 text-[#FBBF24]',
            progressTrack: 'bg-[#262B36]',
            progressFill: 'bg-[#2DD4BF]',
          },
    [isPaper]
  );

  const monthlyBudgetVnd = 8500000;
  const totalSpentVnd = useMemo(
    () => txs.filter((tx) => tx.type === 'expense').reduce((s, tx) => s + tx.amountVnd, 0) + 2840000,
    [txs]
  );
  const remainingVnd = Math.max(0, monthlyBudgetVnd - totalSpentVnd);
  const safeDailyVnd = Math.round(remainingVnd / 14);
  const spendPct = Math.min(100, Math.round((totalSpentVnd / monthlyBudgetVnd) * 100));

  const annualFixedVnd = useMemo(
    () => bills.reduce((sum, b) => sum + b.amountVnd * 12, 0),
    [bills]
  );

  const handleKeyPress = (key: string) => {
    if (key === 'C') {
      setInputExpr('0');
      return;
    }
    if (key === 'DEL') {
      setInputExpr((prev) => (prev.length <= 1 ? '0' : prev.slice(0, -1)));
      return;
    }
    if (key === '+') {
      setInputExpr((prev) => (prev.endsWith('+') || prev === '0' ? prev : `${prev}+`));
      return;
    }
    setInputExpr((prev) => {
      if (prev.length >= 14) return prev;
      if (prev === '0') return key === '000' ? '0' : key;
      return `${prev}${key}`;
    });
  };

  const handleLogTransaction = () => {
    const val = evaluateSimpleExpression(inputExpr);
    if (val <= 0) return;
    const catMeta = CATEGORIES.find((c) => c.key === selectedCat) ?? CATEGORIES[0];
    const newTx: DemoTx = {
      id: `tx-${Date.now()}`,
      category: selectedCat,
      titleEn: catMeta.labelEn,
      titleVi: catMeta.labelVi,
      time: t({ en: 'Just now', vi: 'Vừa xong' }),
      amountVnd: val,
      type: catMeta.type,
    };
    setTxs((prev) => [newTx, ...prev.slice(0, 5)]);
    setInputExpr('0');
    setJustLogged(true);
    setScreen('ledger');
    window.setTimeout(() => setJustLogged(false), 2400);
  };

  const toggleBillReviewed = (id: string) => {
    setBills((prev) =>
      prev.map((b) => (b.id === id ? { ...b, reviewed: !b.reviewed } : b))
    );
  };

  const screenTabs: { key: MockupScreen; label: string }[] = [
    { key: 'ledger', label: t({ en: 'Today Ledger', vi: 'Sổ Hôm Nay' }) },
    { key: 'keypad', label: t({ en: '3s Keypad', vi: 'Bàn Phím 3s' }) },
    { key: 'radar', label: t({ en: 'Bill & Trial Radar', vi: 'Radar Hóa Đơn' }) },
  ];

  const evaluatedAmount = evaluateSimpleExpression(inputExpr);

  return (
    <div className="flex flex-col items-center">
      {/* Interactive Controls Bar */}
      <div className="mb-5 flex w-full max-w-[360px] flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Ecosy Spend preview screens"
          className="flex flex-1 items-center rounded-lg border border-white/[0.08] bg-[#11131A] p-1"
        >
          {screenTabs.map((tab) => {
            const active = screen === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setScreen(tab.key)}
                className={`flex-1 rounded-md px-2 py-1.5 text-[11px] font-medium transition-all active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                  active
                    ? 'bg-[#F8FAFC] text-[#090A0F]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Theme Switch: Warm Paper vs Obsidian Ink */}
        <button
          type="button"
          onClick={() => setPhoneTheme((prev) => (prev === 'paper' ? 'obsidian' : 'paper'))}
          aria-label="Toggle Ecosy Spend Warm Paper or Obsidian Ink theme"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#11131A] px-2.5 text-[11px] font-medium text-slate-300 transition-all hover:border-white/[0.18] hover:text-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
        >
          {isPaper ? (
            <>
              <Sun className="h-3.5 w-3.5 text-[#22D3EE]" strokeWidth={1.5} />
              <span>Paper</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5 text-[#22D3EE]" strokeWidth={1.5} />
              <span>Ink</span>
            </>
          )}
        </button>
      </div>

      {/* Realistic Minimalist Device Frame */}
      <div
        className={`relative w-full ${
          compact ? 'max-w-[330px]' : 'max-w-[360px]'
        } rounded-[38px] border border-white/[0.16] bg-[#0F1117] p-2.5 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)]`}
      >
        {/* Inner Viewport */}
        <div
          className={`flex ${
            compact ? 'h-[580px]' : 'h-[620px]'
          } flex-col overflow-hidden rounded-[30px] border ${palette.border} ${palette.canvas} transition-colors duration-200`}
        >
          {/* iOS-style Status Bar + Dynamic Island */}
          <div className="flex items-center justify-between px-5 pb-2 pt-3">
            <span className={`tabular-nums text-[11px] font-semibold ${palette.textPrimary}`}>
              09:41
            </span>
            <div className="h-5 w-20 rounded-full bg-[#090A0F]" aria-hidden="true" />
            <div className={`flex items-center gap-1 text-[11px] font-medium ${palette.textSecondary}`}>
              <WifiOff className="h-3 w-3" strokeWidth={1.75} />
              <span className="font-mono">LOCAL</span>
            </div>
          </div>

          {/* SCREEN 1: TODAY LEDGER */}
          {screen === 'ledger' && (
            <div className="flex flex-1 flex-col overflow-y-auto px-4 pb-3 pt-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-[11px] font-medium uppercase tracking-wider ${palette.textTertiary}`}>
                    {t({ en: 'November · Personal Wallet', vi: 'Tháng 11 · Ví Cá Nhân' })}
                  </p>
                  <h3 className={`text-lg font-bold tracking-tight ${palette.textPrimary}`}>
                    Ecosy Spend
                  </h3>
                </div>
                <div className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${palette.accentSoft}`}>
                  <ShieldCheck className="h-3 w-3" strokeWidth={1.75} />
                  <span>{t({ en: 'Offline', vi: 'Offline' })}</span>
                </div>
              </div>

              {justLogged && (
                <div className={`mt-2.5 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium ${palette.accentSoft}`}>
                  <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                  <span>
                    {t({
                      en: 'Entry logged locally in < 3s',
                      vi: 'Đã ghi giao dịch cục bộ trong < 3 giây',
                    })}
                  </span>
                </div>
              )}

              {/* Hero Balance Card */}
              <div className={`mt-3 rounded-2xl border p-4 ${palette.surface}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-medium ${palette.textSecondary}`}>
                    {t({ en: 'Remaining Monthly Budget', vi: 'Ngân sách còn lại tháng này' })}
                  </span>
                  <span className={`tabular-nums text-[11px] font-semibold ${palette.accentText}`}>
                    {100 - spendPct}%
                  </span>
                </div>
                <p className={`mt-1 tabular-nums text-2xl font-bold tracking-tight ${palette.textPrimary}`}>
                  {formatMoney(remainingVnd, locale)}
                </p>

                <div className={`mt-3 h-1.5 w-full overflow-hidden rounded-full ${palette.progressTrack}`}>
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${palette.progressFill}`}
                    style={{ width: `${spendPct}%` }}
                  />
                </div>

                <div className="mt-2.5 flex items-center justify-between text-[11px]">
                  <span className={palette.textSecondary}>
                    {t({ en: 'Safe daily spend', vi: 'An toàn chi mỗi ngày' })}
                  </span>
                  <span className={`tabular-nums font-semibold ${palette.textPrimary}`}>
                    {formatMoney(safeDailyVnd, locale)}/{t({ en: 'day', vi: 'ngày' })}
                  </span>
                </div>
              </div>

              {/* Trial-Trap Alert Strip */}
              <button
                type="button"
                onClick={() => setScreen('radar')}
                className={`mt-3 flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition-opacity hover:opacity-90 ${palette.warningBox}`}
              >
                <div className="flex items-center gap-2">
                  <BellRing className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  <span className="text-[11px] font-medium leading-tight">
                    {t({
                      en: 'Free Trial ends in 24h · Cloud Storage Pro',
                      vi: 'Gói dùng thử hết hạn sau 24h · Cloud Pro',
                    })}
                  </span>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
              </button>

              {/* Recent Entries */}
              <div className="mt-4 flex items-center justify-between">
                <span className={`text-[11px] font-semibold uppercase tracking-wider ${palette.textTertiary}`}>
                  {t({ en: 'Today Ledger', vi: 'Giao dịch hôm nay' })}
                </span>
                <button
                  type="button"
                  onClick={() => setScreen('keypad')}
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold ${palette.accentText}`}
                >
                  <Plus className="h-3 w-3" strokeWidth={2} />
                  <span>{t({ en: 'Quick Add', vi: 'Ghi nhanh' })}</span>
                </button>
              </div>

              <div className={`mt-2 divide-y rounded-2xl border ${palette.surface} ${palette.border}`}>
                {txs.slice(0, 4).map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between px-3 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-xl ${palette.subtle}`}>
                        <CategoryIcon
                          category={tx.category}
                          className={`h-4 w-4 ${
                            tx.type === 'income' ? palette.incomeText : palette.accentText
                          }`}
                        />
                      </div>
                      <div>
                        <p className={`text-xs font-semibold leading-tight ${palette.textPrimary}`}>
                          {locale === 'vi' ? tx.titleVi : tx.titleEn}
                        </p>
                        <p className={`mt-0.5 text-[11px] ${palette.textTertiary}`}>{tx.time}</p>
                      </div>
                    </div>
                    <span
                      className={`tabular-nums text-xs font-semibold ${
                        tx.type === 'income' ? palette.incomeText : palette.expenseText
                      }`}
                    >
                      {tx.type === 'income' ? '+' : '-'}
                      {formatMoney(tx.amountVnd, locale)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SCREEN 2: 3-SECOND TACTILE KEYPAD */}
          {screen === 'keypad' && (
            <div className="flex flex-1 flex-col justify-between px-4 pb-3 pt-1">
              <div>
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-semibold uppercase tracking-wider ${palette.textTertiary}`}>
                    {t({ en: '3-Second Tactile Entry', vi: 'Ghi siêu tốc 3 giây' })}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${palette.accentSoft}`}>
                    {locale === 'vi' ? 'VND' : 'USD / FX'}
                  </span>
                </div>

                {/* Amount Readout */}
                <div className={`mt-2.5 rounded-2xl border p-4 text-right ${palette.surface}`}>
                  <p className={`font-mono text-[11px] ${palette.textTertiary}`}>
                    {inputExpr.includes('+') ? inputExpr : t({ en: 'Tap numbers or + to add', vi: 'Bấm số hoặc dấu + để cộng nhanh' })}
                  </p>
                  <p className={`mt-1 tabular-nums text-3xl font-bold tracking-tight ${palette.textPrimary}`}>
                    {formatMoney(evaluatedAmount, locale)}
                  </p>
                </div>

                {/* 1-Tap Categories */}
                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  {CATEGORIES.map((cat) => {
                    const active = selectedCat === cat.key;
                    return (
                      <button
                        key={cat.key}
                        type="button"
                        onClick={() => setSelectedCat(cat.key)}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-[11px] font-medium transition-colors ${
                          active
                            ? `${palette.accentSoft} border-transparent`
                            : `${palette.surface} ${palette.textSecondary}`
                        }`}
                      >
                        <CategoryIcon category={cat.key} className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{locale === 'vi' ? cat.labelVi : cat.labelEn}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tactile Numeric Keypad */}
              <div className="mt-3">
                <div className="grid grid-cols-4 gap-1.5">
                  {['7', '8', '9', 'DEL', '4', '5', '6', '+', '1', '2', '3', 'C', '0', '000'].map(
                    (key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleKeyPress(key)}
                        className={`flex h-10 items-center justify-center rounded-xl border text-sm font-semibold transition-transform active:scale-95 ${
                          key === '000' ? 'col-span-2' : ''
                        } ${
                          key === '+' || key === 'C' || key === 'DEL'
                            ? `${palette.subtle} ${palette.border} ${palette.accentText}`
                            : `${palette.surface} ${palette.textPrimary}`
                        }`}
                      >
                        {key === 'DEL' ? (
                          <Delete className="h-4 w-4" strokeWidth={1.75} />
                        ) : (
                          <span className="tabular-nums">{key}</span>
                        )}
                      </button>
                    )
                  )}
                  <button
                    type="button"
                    onClick={handleLogTransaction}
                    className={`col-span-1 flex h-10 items-center justify-center rounded-xl font-semibold transition-transform active:scale-95 ${palette.accentBg}`}
                    aria-label="Save transaction"
                  >
                    <Check className="h-4 w-4" strokeWidth={2.25} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleLogTransaction}
                  className={`mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold transition-all hover:opacity-95 active:scale-[0.97] ${palette.accentBg}`}
                >
                  <Plus className="h-4 w-4" strokeWidth={2} />
                  <span>
                    {t({ en: 'Log to Offline Ledger', vi: 'Lưu ngay vào Sổ Offline' })}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* SCREEN 3: BILL & TRIAL RADAR */}
          {screen === 'radar' && (
            <div className="flex flex-1 flex-col overflow-y-auto px-4 pb-3 pt-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-[11px] font-medium uppercase tracking-wider ${palette.textTertiary}`}>
                    {t({ en: 'Trial-Trap & Bill Radar', vi: 'Radar Hóa Đơn & Dùng Thử' })}
                  </p>
                  <h3 className={`text-lg font-bold tracking-tight ${palette.textPrimary}`}>
                    {t({ en: 'Recurring Guard', vi: 'Chặn trừ tiền quên hủy' })}
                  </h3>
                </div>
                <CalendarClock className={`h-5 w-5 ${palette.accentText}`} strokeWidth={1.75} />
              </div>

              {/* Annual Commitment Summary */}
              <div className={`mt-3 rounded-2xl border p-4 ${palette.surface}`}>
                <p className={`text-[11px] font-medium ${palette.textSecondary}`}>
                  {t({ en: 'Annualized Recurring Spend', vi: 'Tổng chi cố định ước tính / năm' })}
                </p>
                <p className={`mt-1 tabular-nums text-2xl font-bold tracking-tight ${palette.textPrimary}`}>
                  {formatMoney(annualFixedVnd, locale)}
                </p>
                <p className={`mt-1.5 text-[11px] ${palette.textTertiary}`}>
                  {t({
                    en: 'Local alerts scheduled at T-3 days & T-1 day',
                    vi: 'Báo động tự động trước 3 ngày & 1 ngày',
                  })}
                </p>
              </div>

              {/* Bills List */}
              <div className="mt-3 space-y-2">
                {bills.map((bill) => (
                  <div
                    key={bill.id}
                    className={`rounded-2xl border p-3 ${palette.surface}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${palette.subtle}`}>
                          {bill.isFreeTrial ? (
                            <BellRing className={`h-4 w-4 ${palette.expenseText}`} strokeWidth={1.75} />
                          ) : (
                            <Repeat className={`h-4 w-4 ${palette.accentText}`} strokeWidth={1.75} />
                          )}
                        </div>
                        <div>
                          <p className={`text-xs font-semibold leading-tight ${palette.textPrimary}`}>
                            {bill.name}
                          </p>
                          <p className={`mt-0.5 text-[11px] ${palette.textSecondary}`}>
                            {locale === 'vi' ? bill.cycleVi : bill.cycleEn}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className={`tabular-nums text-xs font-bold ${palette.textPrimary}`}>
                          {formatMoney(bill.amountVnd, locale)}
                        </p>
                        <span
                          className={`mt-1 inline-block rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${
                            bill.daysLeft <= 1
                              ? palette.dangerPill
                              : bill.daysLeft <= 3
                                ? palette.warnPill
                                : palette.accentSoft
                          }`}
                        >
                          {bill.daysLeft}d {t({ en: 'left', vi: 'nữa' })}
                        </span>
                      </div>
                    </div>

                    <div className={`mt-2.5 flex items-center justify-between border-t pt-2 ${palette.border}`}>
                      <span className={`text-[11px] ${palette.textTertiary}`}>
                        {bill.reviewed
                          ? t({ en: 'Alert acknowledged', vi: 'Đã xác nhận xử lý' })
                          : t({ en: 'Reminder active', vi: 'Đang bật cảnh báo' })}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleBillReviewed(bill.id)}
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold transition-all active:scale-[0.97] ${
                          bill.reviewed ? palette.subtle : palette.accentSoft
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={2} />
                        <span>
                          {bill.reviewed
                            ? t({ en: 'Checked', vi: 'Đã xử lý' })
                            : t({ en: 'Mark Safe', vi: 'Đánh dấu an toàn' })}
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Native-Style Bottom Tab Bar */}
          <div className={`grid grid-cols-3 border-t px-2 py-2 ${palette.surface} ${palette.border}`}>
            <button
              type="button"
              onClick={() => setScreen('ledger')}
              className={`flex flex-col items-center gap-0.5 rounded-lg py-1 text-[11px] font-medium transition-transform active:scale-[0.97] ${
                screen === 'ledger' ? palette.accentText : palette.textTertiary
              }`}
            >
              <Wallet className="h-4 w-4" strokeWidth={1.75} />
              <span>{t({ en: 'Ledger', vi: 'Sổ Chi' })}</span>
            </button>
            <button
              type="button"
              onClick={() => setScreen('keypad')}
              className={`flex flex-col items-center gap-0.5 rounded-lg py-1 text-[11px] font-medium transition-transform active:scale-[0.97] ${
                screen === 'keypad' ? palette.accentText : palette.textTertiary
              }`}
            >
              <Calculator className="h-4 w-4" strokeWidth={1.75} />
              <span>{t({ en: '3s Add', vi: 'Ghi 3s' })}</span>
            </button>
            <button
              type="button"
              onClick={() => setScreen('radar')}
              className={`flex flex-col items-center gap-0.5 rounded-lg py-1 text-[11px] font-medium transition-transform active:scale-[0.97] ${
                screen === 'radar' ? palette.accentText : palette.textTertiary
              }`}
            >
              <Receipt className="h-4 w-4" strokeWidth={1.75} />
              <span>{t({ en: 'Bills', vi: 'Hóa Đơn' })}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Caption */}
      <p className="mt-3 text-center font-mono text-[11px] text-slate-400">
        {t({
          en: 'Interactive UI Prototype · Try logging an expense on 3s Keypad',
          vi: 'Mô phỏng tương tác thật · Thử ghi 1 khoản chi trên Bàn Phím 3s',
        })}
      </p>
    </div>
  );
}
