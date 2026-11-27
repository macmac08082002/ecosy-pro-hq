import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  BellRing,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Expand,
  Globe,
  Lock,
  Radio,
  ShieldCheck,
  Smartphone,
  Wallet,
  WifiOff,
  X,
} from 'lucide-react';
import { EcosySpendMockup } from '../components/EcosySpendMockup';
import { useLanguage } from '../i18n/LanguageContext';

interface HardwareCapture {
  id: string;
  src: string;
  badge: { en: string; vi: string };
  title: { en: string; vi: string };
  caption: { en: string; vi: string };
  alt: { en: string; vi: string };
}

const HARDWARE_CAPTURES: HardwareCapture[] = [
  {
    id: 'warm-paper',
    src: '/apps/ecosy-spend/screen-ledger-light.webp',
    badge: { en: '01 · Warm Paper', vi: '01 · Warm Paper' },
    title: {
      en: 'Warm Paper Ledger & Bill Radar',
      vi: 'Sổ Chi Tiêu Warm Paper & Radar Hóa Đơn',
    },
    caption: {
      en: 'Monthly safe-to-spend balance, daily safe pace, T-2d Netflix renewal banner, and instant local SQLite timeline.',
      vi: 'Hạn mức chi an toàn theo tháng/ngày, thẻ nhắc Netflix gia hạn sau 2 ngày và danh sách giao dịch SQLite tức thì.',
    },
    alt: {
      en: 'Real Android Redmi screenshot of Ecosy Spend Warm Paper light mode home ledger',
      vi: 'Ảnh chụp thật trên điện thoại Android Redmi giao diện Warm Paper chế độ sáng của Ecosy Spend',
    },
  },
  {
    id: 'obsidian-ink',
    src: '/apps/ecosy-spend/screen-ledger-dark.webp',
    badge: { en: '02 · Obsidian Ink', vi: '02 · Obsidian Ink' },
    title: {
      en: 'Obsidian Ink Dark Mode',
      vi: 'Chế Độ Tối Obsidian Ink',
    },
    caption: {
      en: 'OLED-calibrated #0B0D10 surface with #2DD4BF mint accents, WCAG 2.1 AA contrast, and tabular-nums alignment.',
      vi: 'Nền tối #0B0D10 tối ưu màn OLED, điểm nhấn xanh ngọc #2DD4BF, chuẩn tương phản WCAG 2.1 AA và số thẳng cột.',
    },
    alt: {
      en: 'Real Android Redmi screenshot of Ecosy Spend Obsidian Ink dark mode home ledger',
      vi: 'Ảnh chụp thật trên điện thoại Android Redmi giao diện Obsidian Ink chế độ tối của Ecosy Spend',
    },
  },
  {
    id: 'keypad-3s',
    src: '/apps/ecosy-spend/screen-keypad.webp',
    badge: { en: '03 · 3-Second Entry', vi: '03 · Nhập 3 Giây' },
    title: {
      en: '3-Second Tactile Math Keypad',
      vi: 'Bàn Phím Tính Nhanh 3 Giây',
    },
    caption: {
      en: 'Custom calculator sheet with 000 shortcut, inline + - x / operators, 1-tap category pills, and instant save.',
      vi: 'Bàn phím tùy biến có phím 000, phép tính trực tiếp, chọn danh mục 1 chạm và lưu giao dịch tức thì.',
    },
    alt: {
      en: 'Real Android Redmi screenshot of Ecosy Spend 3-second custom calculator keypad modal',
      vi: 'Ảnh chụp thật trên điện thoại Android Redmi bàn phím tính toán 3 giây của Ecosy Spend',
    },
  },
  {
    id: 'live-fx',
    src: '/apps/ecosy-spend/screen-live-fx.webp',
    badge: { en: '04 · Live Edge FX', vi: '04 · Tỷ Giá Live' },
    title: {
      en: 'Settings & Live Edge FX Sync',
      vi: 'Cài Đặt & Đồng Bộ Tỷ Giá Live',
    },
    caption: {
      en: '1-tap anonymous FX refresh from api.ecosy.pro/v1/spend/fx (1 USD ≈ 25.813đ), offline fallback, theme & haptics.',
      vi: 'Đồng bộ tỷ giá trực tuyến 1 chạm từ api.ecosy.pro/v1/spend/fx (1 USD ≈ 25.813đ), lưu ngoại tuyến và rung haptic.',
    },
    alt: {
      en: 'Real Android Redmi screenshot of Ecosy Spend settings screen with live FX sync from api.ecosy.pro',
      vi: 'Ảnh chụp thật trên điện thoại Android Redmi màn hình cài đặt và đồng bộ tỷ giá live từ api.ecosy.pro',
    },
  },
];

export function EcosySpendPage() {
  const { t } = useLanguage();
  const location = useLocation();
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'Ecosy Spend — Offline Expense Ledger & Bill Radar · Ecosy Studio';
  }, []);

  useEffect(() => {
    if (location.hash === '#hardware-gallery') {
      const target = document.getElementById('hardware-gallery');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location.hash]);

  useEffect(() => {
    if (activeLightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % HARDWARE_CAPTURES.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + HARDWARE_CAPTURES.length) % HARDWARE_CAPTURES.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxIndex]);

  const featureCards = [
    {
      icon: Calculator,
      title: t({ en: '3-Second Tactile Keypad', vi: 'Bàn Phím Tính Toán 3 Giây' }),
      desc: t({
        en: 'Open the app, enter an amount with built-in quick math (+), tap one category pill with crisp haptic feedback, and save in under 3 seconds — zero cluttered forms.',
        vi: 'Mở app, nhập số tiền kèm phép cộng nhanh (+), chạm chọn danh mục 1 lần có rung haptic tinh tế và lưu trong dưới 3 giây — không form rườm rà.',
      }),
    },
    {
      icon: BellRing,
      title: t({ en: 'Trial-Trap & Bill Radar', vi: 'Radar Hóa Đơn & Gói Dùng Thử' }),
      desc: t({
        en: 'Tracks recurring subscriptions, utilities, and free trials with local scheduled alerts at T-3 days and T-1 day — preventing unwanted auto-renewals.',
        vi: 'Theo dõi mọi gói thuê bao, hóa đơn định kỳ và gói dùng thử với lịch nhắc tự động trước 3 ngày và 1 ngày — ngăn chặn bị trừ tiền oan.',
      }),
    },
    {
      icon: WifiOff,
      title: t({ en: 'Zero Bank Login · Local SQLite', vi: 'Không Liên Kết Ngân Hàng · SQLite Cục Bộ' }),
      desc: t({
        en: '100% offline-first storage on your device using integer minor-unit precision. Zero Plaid disconnects, zero credential sharing, and zero forced day-0 account walls.',
        vi: 'Lưu trữ 100% cục bộ bằng SQLite với độ chính xác số nguyên tuyệt đối. Không đòi mật khẩu ngân hàng, không lỗi đồng bộ, không ép đăng ký tài khoản.',
      }),
    },
    {
      icon: Globe,
      title: t({ en: 'Multi-Currency with Live FX Cache', vi: 'Đa Tiền Tệ Kèm Cache Tỷ Giá Live' }),
      desc: t({
        en: 'Track wallets across USD, VND, EUR, GBP, JPY, KRW, SGD, AUD, and CAD using anonymous integer-micro FX rates from api.ecosy.pro/v1/spend/fx — cached locally for airplane mode.',
        vi: 'Quản lý đa ví USD, VND, EUR, GBP, JPY, KRW, SGD, AUD và CAD với tỷ giá độ chính xác micro từ api.ecosy.pro/v1/spend/fx — lưu đệm cục bộ dùng mượt khi ngoại tuyến.',
      }),
    },
    {
      icon: Wallet,
      title: t({ en: 'Fair Lifetime Option & Calm Ads', vi: 'Gói Trọn Đời Văn Minh & Không Popup' }),
      desc: t({
        en: 'Unlimited manual logging stays free forever. Zero surprise interstitial ads during entry, voluntary Rewarded unlocks for exports, and an optional one-time Lifetime Pro unlock.',
        vi: 'Ghi chép thu chi lõi miễn phí không giới hạn. Không bao giờ bật quảng cáo chắn màn hình khi nhập số; hỗ trợ gói mua 1 lần dùng trọn đời.',
      }),
    },
    {
      icon: ShieldCheck,
      title: t({ en: 'Apple HIG & Material 3 Design System', vi: 'Thiết Kế Chuẩn Apple HIG & Material 3' }),
      desc: t({
        en: 'Editorial Warm Paper (#F8F7F4) & Deep Forest Teal (#0F766E) light theme paired with Obsidian Ink (#0B0D10) dark mode, tabular-nums alignment, and uniform Lucide vector iconography.',
        vi: 'Ngôn ngữ thiết kế Warm Paper (#F8F7F4) phối Deep Forest Teal (#0F766E) dịu mắt cùng chế độ tối Obsidian Ink (#0B0D10) và bộ icon vector đồng bộ.',
      }),
    },
  ];

  const activeCapture =
    activeLightboxIndex !== null ? HARDWARE_CAPTURES[activeLightboxIndex] : null;

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        <div aria-hidden="true" className="studio-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8">
          <Link
            to="/apps"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{t({ en: 'Back to Mobile App Studio', vi: 'Quay lại Mobile App Studio' })}</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Details */}
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3.5 py-1 font-mono text-[11px] font-medium text-[#10B981]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                <span>
                  {t({
                    en: 'Verified on Android Hardware · Store Submission Prep',
                    vi: 'Đã Kiểm Chứng Phần Cứng Android · Chuẩn Bị Lên Store',
                  })}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <img
                  src="/apps/ecosy-spend/icon.webp"
                  alt="Ecosy Spend official app icon"
                  width={72}
                  height={72}
                  decoding="async"
                  className="h-16 w-16 shrink-0 rounded-2xl border border-white/[0.14] shadow-xl shadow-black/50 sm:h-[72px] sm:w-[72px]"
                />
                <div className="min-w-0">
                  <h1 className="font-display text-4xl font-semibold tracking-tightest text-[#F8FAFC] sm:text-5xl">
                    Ecosy Spend
                  </h1>
                  <p className="mt-1.5 font-mono text-xs text-slate-400">
                    Bundle ID: pro.ecosy.spend &middot;{' '}
                    {t({
                      en: 'App Store: Ecosy: Budget & Bill Tracker',
                      vi: 'Store VN: Ecosy: Sổ Thu Chi & Hóa Đơn',
                    })}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-base leading-relaxed text-slate-300">
                {t({
                  en: 'A 3-second offline expense ledger and recurring bill / free-trial radar designed for people who want calm financial clarity without linking bank accounts or battling invasive pop-up ads.',
                  vi: 'Ứng dụng sổ thu chi offline 3 giây kết hợp radar nhắc hạn hóa đơn & gói dùng thử — dành cho người cần sự minh bạch tài chính nhẹ nhàng mà không phải liên kết ngân hàng hay chịu đựng quảng cáo chen ngang.',
                })}
              </p>

              {/* Design Token Swatch Preview (Exact Blueprint Tokens) */}
              <div className="mt-7 rounded-xl border border-white/[0.08] bg-[#11131A] p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {t({
                    en: 'Official Design System Palette (Editorial Minimalism)',
                    vi: 'Bảng màu Thiết kế Chính thức (Editorial Minimalism)',
                  })}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-lg border border-white/[0.08] bg-[#090A0F] p-2.5">
                    <div className="h-7 w-full rounded border border-white/10 bg-[#F8F7F4]" />
                    <p className="mt-2 text-[11px] font-medium text-[#F8FAFC]">Warm Paper</p>
                    <p className="font-mono text-[11px] text-slate-400">#F8F7F4</p>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#090A0F] p-2.5">
                    <div className="h-7 w-full rounded bg-[#0F766E]" />
                    <p className="mt-2 text-[11px] font-medium text-[#F8FAFC]">Forest Teal</p>
                    <p className="font-mono text-[11px] text-slate-400">#0F766E</p>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#090A0F] p-2.5">
                    <div className="h-7 w-full rounded border border-white/15 bg-[#0B0D10]" />
                    <p className="mt-2 text-[11px] font-medium text-[#F8FAFC]">Obsidian Ink</p>
                    <p className="font-mono text-[11px] text-slate-400">#0B0D10</p>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#090A0F] p-2.5">
                    <div className="h-7 w-full rounded bg-[#C2410C]" />
                    <p className="mt-2 text-[11px] font-medium text-[#F8FAFC]">Terracotta</p>
                    <p className="font-mono text-[11px] text-slate-400">#C2410C</p>
                  </div>
                </div>
              </div>

              {/* Technical Specs */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#11131A] px-4 py-3">
                  <Smartphone className="h-4 w-4 shrink-0 text-[#22D3EE]" strokeWidth={1.5} />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#F8FAFC]">iOS &amp; Android Native</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      Flutter 3.47.6 · ARM64 120fps · API 34/36
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#11131A] px-4 py-3">
                  <Lock className="h-4 w-4 shrink-0 text-[#10B981]" strokeWidth={1.5} />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#F8FAFC]">Zero-Account Local-First</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      SQLite Offline-First · Live Edge FX · IAP
                    </p>
                  </div>
                </div>
              </div>

              {/* Store Compliance Links */}
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#hardware-gallery"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#090A0F] transition-all hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                >
                  <Smartphone className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>
                    {t({ en: 'Real Hardware Gallery', vi: 'Ảnh Phần Cứng Thật' })}
                  </span>
                </a>
                <Link
                  to="/privacy"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#11131A] px-4 py-2.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-white/[0.24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.75} />
                  <span>{t({ en: 'Privacy & AdMob Policy', vi: 'Chính sách Bảo mật & AdMob' })}</span>
                </Link>
                <Link
                  to="/support"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#11131A] px-4 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/[0.24] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                >
                  <span>{t({ en: 'Official App Support URL', vi: 'Trang Hỗ trợ Chính thức' })}</span>
                </Link>
              </div>
            </div>

            {/* Right: Interactive Mockup */}
            <div className="lg:col-span-6">
              <EcosySpendMockup defaultScreen="ledger" />
            </div>
          </div>
        </div>
      </section>

      {/* Verified on Real Android Hardware · Live Build Gallery */}
      <section
        id="hardware-gallery"
        className="scroll-mt-20 border-b border-white/[0.08] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/25 bg-[#22D3EE]/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#22D3EE]">
                <Smartphone className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>
                  {t({
                    en: 'Verified on Real Android Hardware · Live Build Gallery',
                    vi: 'Kiểm chứng trên Phần cứng Android Thật',
                  })}
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
                {t({
                  en: 'Direct Captures from Physical Android Hardware — Zero Render Fakes',
                  vi: 'Ảnh Chụp Trực Tiếp Từ Điện Thoại Android Thật — Không Đồ Họa Ảo',
                })}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {t({
                  en: 'Every screen below was captured directly via ADB from a physical Redmi Android 14 device running our native Flutter 3.47.6 ARM64 build with live SQLite persistence and real api.ecosy.pro FX sync. Select any capture to inspect full resolution.',
                  vi: 'Toàn bộ 4 màn hình dưới đây được chụp trực tiếp từ thiết bị Android 14 vật lý (Redmi) chạy bản build Flutter 3.47.6 ARM64 thật kèm SQLite cục bộ và đồng bộ tỷ giá trực tiếp từ api.ecosy.pro. Nhấn vào từng ảnh để phóng to kiểm chứng.',
                })}
              </p>
            </div>

            {/* Honest Technical Provenance Strip */}
            <div className="flex flex-wrap gap-2 lg:max-w-md lg:justify-end">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#11131A] px-3 py-1.5 font-mono text-[11px] text-slate-300">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.75} />
                <span>Flutter 3.47.6</span>
              </span>
              <span className="inline-flex items-center rounded-lg border border-white/[0.08] bg-[#11131A] px-3 py-1.5 font-mono text-[11px] text-slate-300">
                Android 14 API 34 &middot; Redmi
              </span>
              <span className="inline-flex items-center rounded-lg border border-white/[0.08] bg-[#11131A] px-3 py-1.5 font-mono text-[11px] text-slate-300 tabular-nums">
                28/28 Tests PASS &middot; 0 Crash
              </span>
              <span className="inline-flex items-center rounded-lg border border-[#22D3EE]/25 bg-[#11131A] px-3 py-1.5 font-mono text-[11px] text-[#22D3EE]">
                Live Edge FX api.ecosy.pro/v1/spend/fx
              </span>
            </div>
          </div>

          {/* 4-Screen Responsive Hardware Frame Grid (2 cols mobile, 4 cols desktop) */}
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {HARDWARE_CAPTURES.map((item, idx) => (
              <figure key={item.id} className="group flex min-w-0 flex-col">
                <button
                  type="button"
                  onClick={() => setActiveLightboxIndex(idx)}
                  aria-label={t({
                    en: `Inspect full screenshot: ${item.title.en}`,
                    vi: `Phóng to ảnh chụp màn hình: ${item.title.vi}`,
                  })}
                  className="relative block w-full overflow-hidden rounded-[22px] border border-white/10 bg-[#0B0D10] p-1.5 text-left shadow-2xl shadow-black/60 transition-all hover:border-[#22D3EE]/40 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                >
                  <div className="relative overflow-hidden rounded-[16px] bg-[#090A0F]">
                    <img
                      src={item.src}
                      alt={t(item.alt)}
                      width={540}
                      height={1200}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#090A0F]/80 text-slate-200 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                    >
                      <Expand className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </span>
                  </div>
                </button>

                <figcaption className="mt-3.5 min-w-0 px-0.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                    {t(item.badge)}
                  </p>
                  <h3 className="mt-1 font-display text-sm font-semibold text-[#F8FAFC]">
                    {t(item.title)}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {t(item.caption)}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Official Google Play Feature Graphic (1024x500) */}
          <div className="mt-12 grid grid-cols-1 items-center gap-6 rounded-2xl border border-white/[0.08] bg-[#11131A] p-5 sm:p-6 lg:grid-cols-12">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#090A0F] lg:col-span-7">
              <img
                src="/apps/ecosy-spend/feature.webp"
                alt={t({
                  en: 'Ecosy Spend official 1024x500 Google Play feature graphic',
                  vi: 'Ảnh Feature Graphic 1024x500 chính thức của Ecosy Spend cho Google Play',
                })}
                width={1024}
                height={500}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full object-cover"
              />
            </div>

            <div className="min-w-0 lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#22D3EE]">
                {t({
                  en: 'Official Store Brand Kit · 1024 x 500',
                  vi: 'Bộ Nhận Diện Store Chính Chủ · 1024 x 500',
                })}
              </p>
              <h3 className="mt-2.5 font-display text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                {t({
                  en: 'Google Play Feature Graphic & Adaptive Icon Ready',
                  vi: 'Sẵn Sàng Ảnh Feature Graphic & App Icon Chuẩn Store',
                })}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                {t({
                  en: 'Consistent visual identity across our 1024x1024 adaptive app icon, 1024x500 Google Play feature banner, and native Flutter screens — zero AI-slop templates, zero emoji clutter, and full bilingual EN/VI support.',
                  vi: 'Đồng bộ nhận diện từ App Icon 1024x1024, Feature Graphic 1024x500 trên Google Play tới từng màn hình Flutter thực tế — không dùng mẫu AI đại trà, không emoji rác và hỗ trợ đầy đủ song ngữ Anh - Việt.',
                })}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-slate-300">
                <span className="rounded-md border border-white/[0.08] bg-[#090A0F] px-2.5 py-1">
                  Icon: 1024x1024 / WebP
                </span>
                <span className="rounded-md border border-white/[0.08] bg-[#090A0F] px-2.5 py-1">
                  Banner: 1024x500 / WebP
                </span>
                <span className="rounded-md border border-white/[0.08] bg-[#090A0F] px-2.5 py-1">
                  EN &amp; VI Localized
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities Grid + Hybrid Offline-First Live FX Card */}
      <section className="border-b border-white/[0.08] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#22D3EE]">
              {t({
                en: 'Hybrid Offline-First Architecture',
                vi: 'Kiến trúc Hybrid Offline-First',
              })}
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
              {t({
                en: 'Engineered to Solve Daily Friction, Not Add Noise',
                vi: 'Giải quyết dứt điểm ma sát ghi chép hàng ngày',
              })}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featureCards.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="hairline-card rounded-xl p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#090A0F]">
                    <Icon className="h-5 w-5 text-[#22D3EE]" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Direct Live Edge FX Endpoint Verification Card */}
          <div className="mt-8 flex flex-col justify-between gap-6 rounded-2xl border border-[#22D3EE]/25 bg-[#11131A] p-6 sm:p-7 lg:flex-row lg:items-center">
            <div className="min-w-0 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#10B981]">
                <Radio className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>
                  {t({
                    en: 'Live Multi-Currency Edge FX Endpoint · Public JSON',
                    vi: 'Cổng Tỷ Giá Đa Tiền Tệ Edge Live · JSON Công Khai',
                  })}
                </span>
              </div>
              <h3 className="mt-2.5 font-display text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                {t({
                  en: 'Verify Hybrid Offline-First FX Sync Live in Your Browser',
                  vi: 'Kiểm Chứng Trực Tiếp Dữ Liệu Tỷ Giá Hybrid Offline-First',
                })}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                {t({
                  en: 'Your personal ledger never leaves SQLite on your phone. When online, Ecosy Spend anonymously fetches cached integer-micro FX rates (USD, VND, EUR, GBP, JPY, KRW, SGD, AUD, CAD) from Cloudflare Edge with zero account tokens and zero PII.',
                  vi: 'Sổ thu chi cá nhân không bao giờ rời khỏi SQLite trên máy bạn. Khi có mạng, Ecosy Spend chỉ tải ẩn danh bảng tỷ giá số nguyên micro (USD, VND, EUR, GBP, JPY, KRW, SGD, AUD, CAD) từ Cloudflare Edge — không cần đăng nhập, không thu thập dữ liệu cá nhân.',
                })}
              </p>
              <div className="mt-3.5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-300">
                <span className="rounded-md border border-white/[0.08] bg-[#090A0F] px-2.5 py-1 text-[#22D3EE]">
                  GET https://api.ecosy.pro/v1/spend/fx
                </span>
                <span className="rounded-md border border-white/[0.08] bg-[#090A0F] px-2.5 py-1">
                  ratesMicrosPerUsd
                </span>
                <span className="rounded-md border border-white/[0.08] bg-[#090A0F] px-2.5 py-1">
                  Edge Cache 3600s &middot; Zero PII
                </span>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href="https://api.ecosy.pro/v1/spend/fx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#090A0F] transition-all hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
              >
                <span>
                  {t({
                    en: 'Inspect Live FX JSON',
                    vi: 'Mở JSON Tỷ Giá Live',
                  })}
                </span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Honest Release Readiness Box */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#11131A] p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#22D3EE]">
                <Cpu className="h-4 w-4" strokeWidth={1.5} />
                <span>{t({ en: 'Store Verification Ready', vi: 'Sẵn sàng hạ tầng duyệt Store' })}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#F8FAFC]">
                {t({
                  en: 'Transparent Status — Zero Inflated Claims',
                  vi: 'Trạng thái minh bạch — Không số liệu ảo',
                })}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {t({
                  en: 'Ecosy Spend has completed physical Android hardware verification (Flutter 3.47.6, Android 14 API 34, 28/28 tests passing, live api.ecosy.pro FX sync) and is preparing for Google Play and Apple App Store submission. Official domain verification, privacy disclosures, support channels, and app-ads.txt are live on ecosy.pro.',
                  vi: 'Ecosy Spend đã hoàn tất kiểm thử trên phần cứng Android thật (Flutter 3.47.6, Android 14 API 34, 28/28 bài test đạt chuẩn, đồng bộ tỷ giá live api.ecosy.pro) và đang hoàn thiện hồ sơ phát hành Google Play & Apple App Store. Toàn bộ tên miền xác thực, chính sách quyền riêng tư, trang hỗ trợ và app-ads.txt đã hoạt động trực tuyến trên ecosy.pro.',
                })}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href="/app-ads.txt"
                className="inline-flex items-center rounded-lg border border-white/[0.12] bg-[#090A0F] px-4 py-2.5 font-mono text-xs text-[#22D3EE] transition-colors hover:border-white/[0.24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
              >
                /app-ads.txt
              </a>
              <Link
                to="/services"
                className="inline-flex items-center rounded-lg bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#090A0F] transition-all hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
              >
                {t({ en: 'Build a Similar App', vi: 'Đặt làm App tương tự' })}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Accessible Full-Resolution Hardware Capture Lightbox */}
      {activeCapture && activeLightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(activeCapture.title)}
          onClick={() => setActiveLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#11131A] p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 pb-3">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                  {t(activeCapture.badge)}
                </p>
                <p className="truncate font-display text-sm font-semibold text-[#F8FAFC]">
                  {t(activeCapture.title)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveLightboxIndex(null)}
                aria-label={t({ en: 'Close preview', vi: 'Đóng xem phóng to' })}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.12] bg-[#090A0F] text-slate-200 transition-colors hover:border-white/[0.24] hover:text-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#090A0F] p-2">
              <img
                src={activeCapture.src}
                alt={t(activeCapture.alt)}
                width={540}
                height={1200}
                className="max-h-[68vh] w-auto rounded-lg object-contain"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 pt-1">
              <p className="text-xs leading-relaxed text-slate-300">{t(activeCapture.caption)}</p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveLightboxIndex(
                      (activeLightboxIndex - 1 + HARDWARE_CAPTURES.length) %
                        HARDWARE_CAPTURES.length
                    )
                  }
                  aria-label={t({ en: 'Previous screenshot', vi: 'Ảnh trước' })}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.12] bg-[#090A0F] text-slate-200 transition-colors hover:border-[#22D3EE]/50 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveLightboxIndex((activeLightboxIndex + 1) % HARDWARE_CAPTURES.length)
                  }
                  aria-label={t({ en: 'Next screenshot', vi: 'Ảnh tiếp theo' })}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.12] bg-[#090A0F] text-slate-200 transition-colors hover:border-[#22D3EE]/50 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
