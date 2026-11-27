import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BellRing,
  Calculator,
  CheckCircle2,
  Cpu,
  Globe,
  Lock,
  ShieldCheck,
  Smartphone,
  Wallet,
  WifiOff,
} from 'lucide-react';
import { EcosySpendMockup } from '../components/EcosySpendMockup';
import { useLanguage } from '../i18n/LanguageContext';

export function EcosySpendPage() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = 'Ecosy Spend — Offline Expense Ledger & Bill Radar · Ecosy Studio';
  }, []);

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
        en: 'Track wallets across USD, EUR, GBP, JPY, VND, and 150+ currencies powered by anonymous daily FX rates from api.ecosy.pro — seamlessly cached for airplane mode.',
        vi: 'Quản lý đa ví VND, USD, EUR, JPY, SGD... tự động quy đổi theo tỷ giá cập nhật từ api.ecosy.pro và lưu đệm ngoại tuyến mượt mà khi đi du lịch.',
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

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        <div aria-hidden="true" className="studio-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8">
          <Link
            to="/apps"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{t({ en: 'Back to Mobile App Studio', vi: 'Quay lại Mobile App Studio' })}</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Details */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-3.5 py-1 font-mono text-[11px] font-medium text-[#22D3EE]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                <span>
                  {t({
                    en: 'In Active Development — Coming to iOS & Android',
                    vi: 'Đang phát triển tích cực — Sắp ra mắt trên iOS & Android',
                  })}
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-semibold tracking-tightest text-[#F8FAFC] sm:text-5xl">
                Ecosy Spend
              </h1>

              <p className="mt-2 font-mono text-xs text-slate-400">
                Bundle ID: pro.ecosy.spend &middot;{' '}
                {t({
                  en: 'App Store: Ecosy: Budget & Bill Tracker',
                  vi: 'Store VN: Ecosy: Sổ Thu Chi & Hóa Đơn',
                })}
              </p>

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
                    <p className="font-mono text-[10px] text-slate-400">#F8F7F4</p>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#090A0F] p-2.5">
                    <div className="h-7 w-full rounded bg-[#0F766E]" />
                    <p className="mt-2 text-[11px] font-medium text-[#F8FAFC]">Forest Teal</p>
                    <p className="font-mono text-[10px] text-slate-400">#0F766E</p>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#090A0F] p-2.5">
                    <div className="h-7 w-full rounded border border-white/15 bg-[#0B0D10]" />
                    <p className="mt-2 text-[11px] font-medium text-[#F8FAFC]">Obsidian Ink</p>
                    <p className="font-mono text-[10px] text-slate-400">#0B0D10</p>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-[#090A0F] p-2.5">
                    <div className="h-7 w-full rounded bg-[#C2410C]" />
                    <p className="mt-2 text-[11px] font-medium text-[#F8FAFC]">Terracotta</p>
                    <p className="font-mono text-[10px] text-slate-400">#C2410C</p>
                  </div>
                </div>
              </div>

              {/* Technical Specs */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#11131A] px-4 py-3">
                  <Smartphone className="h-4 w-4 shrink-0 text-[#22D3EE]" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs font-semibold text-[#F8FAFC]">iOS &amp; Android Native</p>
                    <p className="font-mono text-[10px] text-slate-400">
                      React Native + Expo Fabric · API 36
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#11131A] px-4 py-3">
                  <Lock className="h-4 w-4 shrink-0 text-[#10B981]" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs font-semibold text-[#F8FAFC]">Zero-Account Local-First</p>
                    <p className="font-mono text-[10px] text-slate-400">
                      expo-sqlite WAL · Anonymous FX API
                    </p>
                  </div>
                </div>
              </div>

              {/* Store Compliance Links */}
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/privacy"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#11131A] px-4 py-2.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-white/[0.24]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.75} />
                  <span>{t({ en: 'Privacy & AdMob Policy', vi: 'Chính sách Bảo mật & AdMob' })}</span>
                </Link>
                <Link
                  to="/support"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#11131A] px-4 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/[0.24] hover:text-white"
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

      {/* Core Capabilities Grid */}
      <section className="border-b border-white/[0.08] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#22D3EE]">
              {t({ en: 'Product Architecture', vi: 'Kiến trúc Sản phẩm' })}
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
                  en: 'Ecosy Spend is currently in active engineering development for Apple App Store and Google Play release. Official domain verification, privacy disclosures, support channels, and app-ads.txt are live on ecosy.pro ahead of store submission.',
                  vi: 'Ecosy Spend đang được phát triển tích cực cho lịch phát hành trên Apple App Store và Google Play. Toàn bộ tên miền xác thực, chính sách quyền riêng tư, trang hỗ trợ và app-ads.txt đã sẵn sàng trực tuyến trên ecosy.pro.',
                })}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href="/app-ads.txt"
                className="inline-flex items-center rounded-lg border border-white/[0.12] bg-[#090A0F] px-4 py-2.5 font-mono text-xs text-[#22D3EE] transition-colors hover:border-white/[0.24]"
              >
                /app-ads.txt
              </a>
              <Link
                to="/services"
                className="inline-flex items-center rounded-lg bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#090A0F] transition-colors hover:bg-white"
              >
                {t({ en: 'Build a Similar App', vi: 'Đặt làm App tương tự' })}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
