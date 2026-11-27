import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Lock,
  Radar,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  WifiOff,
  Zap,
} from 'lucide-react';
import {
  COMPANY_DIVISIONS,
  ECOSYSTEM_PRODUCTS,
  ENGINEERING_SERVICES,
  LEADERSHIP_TEAM,
  type DivisionItem,
  type ProductItem,
} from '../data/studioData';
import { EcosySpendMockup } from '../components/EcosySpendMockup';
import { useLanguage } from '../i18n/LanguageContext';

function ProductIcon({ type }: { type: ProductItem['icon'] }) {
  const common = 'h-5 w-5 text-[#22D3EE]';
  switch (type) {
    case 'shield':
      return <ShieldCheck className={common} strokeWidth={1.5} />;
    case 'radar':
      return <Radar className={common} strokeWidth={1.5} />;
    case 'receipt':
      return <ReceiptText className={common} strokeWidth={1.5} />;
    case 'database':
      return <Database className={common} strokeWidth={1.5} />;
    case 'smartphone':
      return <Smartphone className={common} strokeWidth={1.5} />;
  }
}

function DivisionIcon({ type }: { type: DivisionItem['icon'] }) {
  const common = 'h-5 w-5 text-[#22D3EE]';
  switch (type) {
    case 'smartphone':
      return <Smartphone className={common} strokeWidth={1.5} />;
    case 'code':
      return <Code2 className={common} strokeWidth={1.5} />;
    case 'globe':
      return <Globe className={common} strokeWidth={1.5} />;
    case 'shield':
      return <ShieldCheck className={common} strokeWidth={1.5} />;
  }
}

export function HomePage() {
  const { locale, t } = useLanguage();

  useEffect(() => {
    document.title =
      'Ecosy Studio · VektorZero Labs — Technology Company & Mobile App Studio';
  }, []);

  return (
    <div className="relative">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        <div
          aria-hidden="true"
          className="studio-grid-bg pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-[#22D3EE]/[0.05] blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#11131A]/90 px-3.5 py-1.5">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-slate-300">
                Ecosy Studio · VektorZero Labs
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="mt-7 font-display text-4xl font-semibold tracking-tightest text-[#F8FAFC] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {t({
                en: 'Mobile App Studio, Cloud Engineering & Web3 Security.',
                vi: 'Công ty Công nghệ, Mobile App Studio & Hạ tầng Đám mây.',
              })}
            </h1>

            {/* Studio Thesis */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              {t({
                en: 'We build native-grade iOS & Android applications for Google Play and the App Store, operate live edge APIs and Micro-SaaS products, and deliver high-precision software engineering for startups and enterprises.',
                vi: 'Chúng tôi phát triển ứng dụng di động chuẩn native trên Google Play & Apple App Store, vận hành hệ sinh thái Edge API & Micro-SaaS thực tế, đồng thời nhận triển khai phần mềm chuyên sâu cho doanh nghiệp & startup.',
              })}
            </p>

            {/* Primary Actions */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/apps/ecosy-spend"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F8FAFC] px-5 py-3 text-sm font-semibold text-[#090A0F] transition-all hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
              >
                <span>
                  {t({ en: 'Preview Ecosy Spend App', vi: 'Trải nghiệm App Ecosy Spend' })}
                </span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-[#11131A] px-5 py-3 text-sm font-medium text-[#F8FAFC] transition-all hover:border-[#22D3EE]/50 hover:bg-[#161922] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
              >
                <span>
                  {t({ en: 'Engineering Services', vi: 'Dịch vụ Kỹ thuật & Báo giá' })}
                </span>
                <ArrowRight className="h-4 w-4 text-[#22D3EE]" strokeWidth={1.5} />
              </Link>
              <a
                href="https://api.ecosy.pro/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.08] bg-transparent px-4 py-3 text-xs font-medium text-slate-300 transition-colors hover:border-white/[0.2] hover:text-white"
              >
                <span>API Docs</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Architectural Spec Bar (100% Factual — Zero Vanity Metrics) */}
          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-[#11131A] p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <Smartphone className="h-4 w-4 text-[#22D3EE]" strokeWidth={1.5} />
                <span className="font-mono uppercase tracking-wider">
                  {t({ en: 'Mobile Studio', vi: 'Mobile Studio' })}
                </span>
              </div>
              <p className="mt-2 font-display text-sm font-semibold text-[#F8FAFC]">
                Flutter (Dart · Native ARM64 120fps)
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {t({
                  en: 'Flagship Ecosy Spend in active development',
                  vi: 'Flagship Ecosy Spend đang phát triển tích cực',
                })}
              </p>
            </div>

            <div className="bg-[#11131A] p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <Code2 className="h-4 w-4 text-[#22D3EE]" strokeWidth={1.5} />
                <span className="font-mono uppercase tracking-wider">
                  {t({ en: 'Client Services', vi: 'Dịch vụ Dự án' })}
                </span>
              </div>
              <p className="mt-2 font-display text-sm font-semibold text-[#F8FAFC]">
                {t({ en: '4 Engineering Practices', vi: '4 Mũi nhọn Công nghệ' })}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {t({
                  en: 'Mobile, Web SaaS, Data Pipelines & AI/Web3',
                  vi: 'Mobile, Web SaaS, Data Pipelines & AI/Web3',
                })}
              </p>
            </div>

            <div className="bg-[#11131A] p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <Cpu className="h-4 w-4 text-[#22D3EE]" strokeWidth={1.5} />
                <span className="font-mono uppercase tracking-wider">
                  {t({ en: 'Live Cloud', vi: 'Hạ tầng Live' })}
                </span>
              </div>
              <p className="mt-2 font-display text-sm font-semibold text-[#F8FAFC]">
                Cloudflare Edge &amp; x402 API
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {t({
                  en: '4 live services running under ecosy.pro',
                  vi: '4 sản phẩm đang vận hành thật trên ecosy.pro',
                })}
              </p>
            </div>

            <div className="bg-[#11131A] p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <Lock className="h-4 w-4 text-[#10B981]" strokeWidth={1.5} />
                <span className="font-mono uppercase tracking-wider">
                  {t({ en: 'Governance', vi: 'Pháp lý Store' })}
                </span>
              </div>
              <p className="mt-2 font-display text-sm font-semibold text-[#F8FAFC]">
                Google Play &amp; App Store HQ
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {t({
                  en: 'Verified /privacy, /terms, /support & app-ads.txt',
                  vi: 'Đầy đủ /privacy, /terms, /support & app-ads.txt',
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01: 4 COMPANY DIVISIONS */}
      <section className="border-b border-white/[0.08] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#22D3EE]">
              {t({ en: '01 / Company Architecture', vi: '01 / Bốn Khối Hoạt Động Cốt Lõi' })}
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
              {t({
                en: 'Four Focused Divisions Under One Engineering Roof',
                vi: 'Bốn Khối Chuyên Biệt Cùng Một Tiêu Chuẩn Kỹ Thuật',
              })}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              {t({
                en: 'Structured like a modern technology company — uniting consumer mobile apps, bespoke client engineering, live SaaS infrastructure, and transparent store governance.',
                vi: 'Vận hành như một công ty công nghệ hoàn chỉnh — kết hợp Mobile App Studio, dịch vụ kỹ thuật doanh nghiệp, hệ sinh thái SaaS live và pháp lý chuẩn quốc tế.',
              })}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {COMPANY_DIVISIONS.map((div) => (
              <Link
                key={div.id}
                to={div.route}
                className="hairline-card group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#090A0F]">
                        <DivisionIcon type={div.icon} />
                      </div>
                      <span className="font-mono text-xs text-[#818A9A]">DIV {div.index}</span>
                    </div>
                    <span className="rounded-full border border-white/[0.1] bg-[#090A0F] px-2.5 py-1 font-mono text-[11px] text-[#22D3EE]">
                      {t(div.badge)}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
                    {t(div.title)}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-slate-400">
                    {t(div.subtitle)}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {t(div.description)}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-4">
                    {(locale === 'vi' ? div.highlights.vi : div.highlights.en).map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 font-mono text-[11px] text-slate-300"
                      >
                        <span className="h-1 w-1 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs font-semibold text-[#22D3EE]">
                  <span>{t(div.ctaLabel)}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 02: FLAGSHIP MOBILE APP SPOTLIGHT (ECOSY SPEND INTERACTIVE DEMO) */}
      <section className="border-b border-white/[0.08] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#22D3EE]">
                {t({ en: '02 / Flagship Mobile Studio', vi: '02 / Sản phẩm Mobile Chủ lực' })}
              </p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/25 bg-[#22D3EE]/10 px-3 py-1 font-mono text-[11px] text-[#22D3EE]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                <span>
                  {t({
                    en: 'In Active Development — Coming to iOS & Android',
                    vi: 'Đang phát triển tích cực — Sắp ra mắt iOS & Android',
                  })}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-3.5">
                <img
                  src="/apps/ecosy-spend/icon.webp"
                  alt="Ecosy Spend official app icon"
                  width={56}
                  height={56}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 shrink-0 rounded-2xl border border-white/[0.14] shadow-lg shadow-black/40 sm:h-14 sm:w-14"
                />
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
                  Ecosy Spend
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                {t({
                  en: '3-Second Offline Expense Ledger & Trial-Trap Bill Radar crafted in Warm Paper (#F8F7F4) and Deep Forest Teal (#0F766E). Built for Google Play & Apple App Store with zero bank login and zero invasive ads.',
                  vi: 'Sổ thu chi offline siêu tốc 3 giây & Radar nhắc hạn hóa đơn / gói dùng thử thiết kế theo bảng màu Warm Paper (#F8F7F4) và Deep Forest Teal (#0F766E). Không liên kết ngân hàng, không quảng cáo chắn màn hình.',
                })}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/[0.08] bg-[#11131A] p-4">
                  <Zap className="h-4 w-4 text-[#22D3EE]" strokeWidth={1.5} />
                  <p className="mt-2.5 text-xs font-semibold text-[#F8FAFC]">
                    {t({ en: '< 3s Entry', vi: 'Ghi < 3 giây' })}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {t({ en: 'Math keypad + 1-tap category', vi: 'Bàn phím cộng nhanh 1 chạm' })}
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#11131A] p-4">
                  <BellRing className="h-4 w-4 text-[#22D3EE]" strokeWidth={1.5} />
                  <p className="mt-2.5 text-xs font-semibold text-[#F8FAFC]">
                    {t({ en: 'Trial Radar', vi: 'Radar Dùng thử' })}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {t({ en: 'T-3d & T-1d renewal alerts', vi: 'Nhắc trước 3 ngày & 1 ngày' })}
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#11131A] p-4">
                  <WifiOff className="h-4 w-4 text-[#10B981]" strokeWidth={1.5} />
                  <p className="mt-2.5 text-xs font-semibold text-[#F8FAFC]">
                    {t({ en: 'Zero Bank Login', vi: '100% Offline' })}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {t({ en: 'Private local SQLite vault', vi: 'Dữ liệu nằm gọn trên máy' })}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/apps/ecosy-spend"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F8FAFC] px-5 py-3 text-sm font-semibold text-[#090A0F] transition-all hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                >
                  <span>
                    {t({ en: 'Open Ecosy Spend Showcase', vi: 'Xem Chi Tiết Ecosy Spend' })}
                  </span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
                <Link
                  to="/apps"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#11131A] px-4 py-3 text-xs font-medium text-slate-200 transition-colors hover:border-white/[0.24]"
                >
                  <span>{t({ en: 'All Mobile Studio Plans', vi: 'Toàn bộ Mobile Studio' })}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EcosySpendMockup defaultScreen="ledger" compact />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: ENGINEERING SERVICES OVERVIEW */}
      <section className="border-b border-white/[0.08] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#22D3EE]">
                {t({ en: '03 / Engineering Services', vi: '03 / Dịch vụ Kỹ thuật Cao cấp' })}
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
                {t({
                  en: 'Four High-Impact Services for Businesses & Startups',
                  vi: 'Bốn Dịch vụ Công nghệ Triển khai cho Doanh nghiệp',
                })}
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 self-start rounded-lg border border-white/[0.12] bg-[#11131A] px-4 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/50 md:self-auto"
            >
              <span>{t({ en: 'Full Scope & Inquiry Form', vi: 'Xem chi tiết & Tạo Brief' })}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#22D3EE]" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ENGINEERING_SERVICES.map((svc) => (
              <Link
                key={svc.id}
                to="/services"
                className="hairline-card flex flex-col justify-between rounded-xl p-5"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                    {svc.code}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold tracking-tight text-[#F8FAFC]">
                    {t(svc.title)}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {t(svc.tagline)}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                  {svc.stack.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/[0.06] bg-[#090A0F] px-2 py-0.5 font-mono text-[11px] text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04: LIVE ECOSYSTEM SHOWCASE */}
      <section id="ecosystem" className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#22D3EE]">
                {t({ en: '04 / Live Ecosystem', vi: '04 / Hệ sinh thái Đang Chạy Thật' })}
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
                {t({
                  en: 'Production Systems & Active Divisions',
                  vi: 'Các Hệ thống Sản phẩm Trực tuyến',
                })}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                {t({
                  en: 'Every link below points to real, inspectable infrastructure operated by Ecosy Studio and VektorZero Labs.',
                  vi: 'Mọi đường dẫn bên dưới đều là hạ tầng và sản phẩm thực tế đang hoạt động do Ecosy Studio & VektorZero Labs vận hành.',
                })}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-lg border border-white/[0.08] bg-[#11131A] px-3 py-1.5 md:self-auto">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
              <span className="font-mono text-xs text-slate-300">
                4 Live Services · 1 Mobile Studio
              </span>
            </div>
          </div>

          {/* Balanced 6-Col Bento Grid (4+2, 3+3, 6) */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
            {ECOSYSTEM_PRODUCTS.map((product) => {
              const isFeatured = product.featured;
              const isMobile = product.id === 'mobile-division';
              const isCompactRow1 = product.id === 'vektorzero-labs';
              const colSpanClass = isFeatured
                ? 'md:col-span-2 lg:col-span-4'
                : isCompactRow1
                  ? 'md:col-span-2 lg:col-span-2'
                  : isMobile
                    ? 'md:col-span-2 lg:col-span-6'
                    : 'md:col-span-1 lg:col-span-3';

              if (product.href) {
                return (
                  <a
                    key={product.id}
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`hairline-card group block rounded-xl ${colSpanClass}`}
                  >
                    <div className="flex h-full flex-col justify-between p-6">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#090A0F]">
                            <ProductIcon type={product.icon} />
                          </div>
                          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/25 bg-[#10B981]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#10B981]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                            <span>{t(product.statusLabel)}</span>
                          </div>
                        </div>

                        <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          {t(product.category)}
                        </p>
                        <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-[#F8FAFC] sm:text-xl">
                          {product.name}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                          {t(product.description)}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-white/[0.06] pt-4">
                        <div className="flex flex-wrap gap-2">
                          {product.stack.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-white/[0.06] bg-[#090A0F] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-2 text-xs">
                          <span className="truncate font-mono text-slate-400">
                            {product.endpointLabel}
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-1 font-medium text-[#22D3EE]">
                            <span>{t({ en: 'Open', vi: 'Truy cập' })}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </a>
                );
              }

              return (
                <div
                  key={product.id}
                  id="mobile"
                  className={`hairline-card scroll-mt-24 rounded-xl ${colSpanClass}`}
                >
                  <div className="flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#090A0F]">
                          <ProductIcon type={product.icon} />
                        </div>
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/25 bg-[#22D3EE]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#22D3EE]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                          <span>{t(product.statusLabel)}</span>
                        </div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          {t(product.category)}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {t(product.description)}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {product.stack.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/[0.06] bg-[#090A0F] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2.5 lg:flex-col lg:items-stretch">
                      <Link
                        to="/apps/ecosy-spend"
                        className="inline-flex items-center justify-between gap-3 rounded-lg bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#090A0F] transition-colors hover:bg-white"
                      >
                        <span>{t({ en: 'Try Interactive Demo', vi: 'Thử Mockup Ecosy Spend' })}</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </Link>
                      <Link
                        to="/privacy"
                        className="inline-flex items-center justify-between gap-3 rounded-lg border border-white/[0.08] bg-[#090A0F]/60 px-4 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/[0.2] hover:text-white"
                      >
                        <span>{t({ en: 'Privacy & AdMob Policy', vi: 'Chính sách Privacy & AdMob' })}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.5} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 05: LEADERSHIP & ENGINEERING TEAM */}
      <section id="team" className="scroll-mt-20 border-b border-white/[0.08] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#22D3EE]">
              {t({ en: '05 / Leadership & Engineering Team', vi: '05 / Ban Lãnh Đạo & Đội Ngũ Kỹ Sư' })}
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
              {t({
                en: 'Principal Builders Behind Ecosy Studio',
                vi: 'Đội ngũ Sáng lập & Chuyên gia Cốt lõi',
              })}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              {t({
                en: 'A focused leadership unit spanning product strategy, native mobile architecture, craft-driven interface design, and cloud security infrastructure.',
                vi: 'Đội ngũ chuyên gia tinh gọn phụ trách chiến lược sản phẩm, kiến trúc di động native, thiết kế trải nghiệm chuẩn Apple HIG / Material 3 và bảo mật hạ tầng đám mây.',
              })}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP_TEAM.map((member) => (
              <article
                key={member.id}
                className="hairline-card flex flex-col overflow-hidden rounded-xl"
              >
                <div className="relative aspect-square w-full overflow-hidden border-b border-white/[0.06] bg-[#0D1016]">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role.en}`}
                    width={512}
                    height={512}
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#11131A] via-[#11131A]/40 to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#22D3EE]">
                      {t(member.division)}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-[#F8FAFC]">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-300">
                      {t(member.role)}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      {t(member.bio)}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                    {member.focus.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-white/[0.06] bg-[#090A0F] px-2 py-0.5 font-mono text-[11px] text-slate-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06: ENGINEERING & STORE COMPLIANCE STANDARDS */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-xl border border-white/[0.08] bg-[#11131A] p-6">
              <Layers className="h-5 w-5 text-[#22D3EE]" strokeWidth={1.5} />
              <h3 className="mt-4 font-display text-base font-semibold text-[#F8FAFC]">
                {t({ en: 'First-Principles Architecture', vi: 'Kiến trúc Nguyên lý Gốc' })}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {t({
                  en: 'Every product ships with strict Flutter (Dart) and TypeScript contracts, deterministic edge behavior, minimal runtime dependencies, and responsive cross-device craft.',
                  vi: 'Mọi sản phẩm được xây dựng với mã nguồn Flutter (Dart) & TypeScript chuẩn xác, vận hành ổn định trên Edge, không phình thư viện rác và mượt trên mọi màn hình.',
                })}
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#11131A] p-6">
              <CheckCircle2 className="h-5 w-5 text-[#10B981]" strokeWidth={1.5} />
              <h3 className="mt-4 font-display text-base font-semibold text-[#F8FAFC]">
                {t({ en: 'Store & Publisher Compliance', vi: 'Tuân thủ Chuẩn Google Play & App Store' })}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {t({
                  en: 'Built to satisfy Google Play Console, Apple App Store Connect, and Google AdMob verification requirements with transparent privacy disclosures and verifiable ownership.',
                  vi: 'Đáp ứng đầy đủ tiêu chuẩn xác minh Google Play Console, Apple App Store Connect và Google AdMob với chính sách quyền riêng tư minh bạch.',
                })}
              </p>
              <div className="mt-4 flex flex-wrap gap-3 font-mono text-xs">
                <Link to="/privacy" className="text-[#22D3EE] hover:underline">
                  /privacy
                </Link>
                <Link to="/terms" className="text-[#22D3EE] hover:underline">
                  /terms
                </Link>
                <Link to="/support" className="text-[#22D3EE] hover:underline">
                  /support
                </Link>
                <a href="/app-ads.txt" className="text-[#22D3EE] hover:underline">
                  /app-ads.txt
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#11131A] p-6">
              <ShieldCheck className="h-5 w-5 text-[#22D3EE]" strokeWidth={1.5} />
              <h3 className="mt-4 font-display text-base font-semibold text-[#F8FAFC]">
                {t({ en: 'Direct Engineering Support', vi: 'Hỗ trợ & Tư vấn Trực tiếp' })}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {t({
                  en: 'App users, enterprise clients, and store review teams can reach our leadership directly for project inquiries, technical issues, or privacy requests.',
                  vi: 'Người dùng app, khách hàng doanh nghiệp và đội ngũ xét duyệt Store có thể liên hệ trực tiếp để gửi yêu cầu dự án hoặc hỗ trợ kỹ thuật.',
                })}
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                <Link
                  to="/services#inquiry"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] hover:underline"
                >
                  <span>{t({ en: 'Start a Project', vi: 'Gửi yêu cầu dự án' })}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
                <Link
                  to="/support"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white"
                >
                  <span>{t({ en: 'Support Center', vi: 'Trung tâm Hỗ trợ' })}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
