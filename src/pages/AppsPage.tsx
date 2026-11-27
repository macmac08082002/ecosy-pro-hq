import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  CheckCircle2,
  FileCheck2,
  FileScan,
  Layers,
  Lock,
  ShieldCheck,
  Smartphone,
  WifiOff,
  Zap,
} from 'lucide-react';
import { EcosySpendMockup } from '../components/EcosySpendMockup';
import { useLanguage } from '../i18n/LanguageContext';

export function AppsPage() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = 'Mobile App Studio — Ecosy Studio · VektorZero Labs';
  }, []);

  return (
    <div className="relative">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        <div aria-hidden="true" className="studio-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-24 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/25 bg-[#22D3EE]/10 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#22D3EE]">
              <Smartphone className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>{t({ en: 'Mobile App Studio', vi: 'Mobile App Studio · iOS & Android' })}</span>
            </div>

            <h1 className="mt-6 font-display text-3xl font-semibold tracking-tightest text-[#F8FAFC] sm:text-5xl lg:leading-[1.1]">
              {t({
                en: 'Native-Grade Consumer Utilities for iOS & Android.',
                vi: 'Ứng dụng Di động Chuẩn Native cho Google Play & App Store.',
              })}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">
              {t({
                en: 'We craft calm, fast, privacy-first mobile software built on Flutter (Dart · Native ARM64 120fps) with offline-first SQLite, Firebase FCM/Analytics, and respectful AdMob & IAP. Zero WebView wrappers, zero intrusive interstitial ads, and full Apple HIG & Material 3 compliance.',
                vi: 'Chúng tôi thiết kế những ứng dụng di động nhanh, tinh giản và tôn trọng quyền riêng tư trên nền Flutter (Dart · Native ARM64 120fps) kết hợp SQLite offline-first, Firebase FCM/Analytics và AdMob/IAP văn minh. Tuyệt đối không bọc WebView sơ sài, không quảng cáo chen ngang gây ức chế.',
              })}
            </p>
          </div>

          {/* Mobile Craft Pillars */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/[0.08] bg-[#11131A] p-5">
              <Zap className="h-5 w-5 text-[#22D3EE]" strokeWidth={1.5} />
              <h2 className="mt-3 font-display text-sm font-semibold text-[#F8FAFC]">
                {t({ en: 'Native ARM64 120fps Tactile Feel', vi: 'Cảm giác Native ARM64 120fps' })}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {t({
                  en: 'Flutter (Dart) AOT ARM64 compilation, Impeller 120fps rendering, haptic feedback, and offline-first SQLite storage.',
                  vi: 'Biên dịch Native ARM64 với Flutter (Dart) & engine Impeller 120fps, phản hồi rung haptic và lưu trữ SQLite offline-first.',
                })}
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#11131A] p-5">
              <Lock className="h-5 w-5 text-[#10B981]" strokeWidth={1.5} />
              <h2 className="mt-3 font-display text-sm font-semibold text-[#F8FAFC]">
                {t({ en: 'Privacy & Store Compliance First', vi: 'Chuẩn Duyệt Store & Quyền Riêng Tư' })}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {t({
                  en: 'Target Android API 36, iOS PrivacyInfo.xcprivacy, Google UMP consent, Apple ATT, and transparent Data Safety.',
                  vi: 'Tuân thủ Android API 36, Apple Privacy Manifest, Google UMP Consent, iOS ATT và công bố Data Safety minh bạch.',
                })}
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#11131A] p-5">
              <ShieldCheck className="h-5 w-5 text-[#22D3EE]" strokeWidth={1.5} />
              <h2 className="mt-3 font-display text-sm font-semibold text-[#F8FAFC]">
                {t({ en: 'Respectful Hybrid Monetization', vi: 'Mô hình Kiếm tiền Văn minh' })}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {t({
                  en: 'Unlimited core utility free forever, calm non-intrusive ad placement, voluntary Rewarded unlocks, and fair Lifetime Pro.',
                  vi: 'Miễn phí lõi ghi chép không giới hạn, không dùng Interstitial cắt ngang, Rewarded tự nguyện và có gói mua đứt Lifetime.',
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship #1: Ecosy Spend Showcase */}
      <section className="border-b border-white/[0.08] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#10B981]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                <span>
                  {t({
                    en: 'Flagship App #1 · Verified on Android Hardware — Store Submission Prep',
                    vi: 'Flagship App #1 · Đã Kiểm Chứng Phần Cứng Android — Chuẩn Bị Lên Store',
                  })}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <img
                  src="/apps/ecosy-spend/icon.webp"
                  alt="Ecosy Spend official app icon"
                  width={64}
                  height={64}
                  decoding="async"
                  className="h-14 w-14 shrink-0 rounded-2xl border border-white/[0.14] shadow-lg shadow-black/50 sm:h-16 sm:w-16"
                />
                <div className="min-w-0">
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
                    Ecosy Spend
                  </h2>
                  <p className="mt-1 font-mono text-xs text-slate-400">
                    pro.ecosy.spend &middot;{' '}
                    {t({
                      en: 'Ecosy: Budget & Bill Tracker',
                      vi: 'Ecosy: Sổ Thu Chi & Hóa Đơn',
                    })}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {t({
                  en: 'Log daily expenses in under 3 seconds, catch forgotten free trials and recurring bills before they charge, and keep 100% of your financial ledger offline on your device — with zero bank login required.',
                  vi: 'Ghi chi tiêu trong chưa đầy 3 giây, chặn đứng hóa đơn và gói dùng thử quên hủy trước ngày trừ tiền, giữ 100% sổ sách tài chính offline ngay trên điện thoại — tuyệt đối không đòi liên kết ngân hàng.',
                })}
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#11131A] p-4">
                  <Zap className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" strokeWidth={1.5} />
                  <div>
                    <p className="text-sm font-semibold text-[#F8FAFC]">
                      {t({ en: '3-Second Offline Expense Ledger', vi: 'Sổ Thu Chi Offline Siêu Tốc 3 Giây' })}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {t({
                        en: 'Custom tactile calculator keypad with instant math (+), 1-tap category pills, tabular-nums typography, and local SQLite persistence.',
                        vi: 'Bàn phím tính toán tích hợp phép cộng nhanh (+), chọn danh mục 1 chạm, chữ số tabular-nums và lưu SQLite cục bộ tức thì.',
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#11131A] p-4">
                  <BellRing className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" strokeWidth={1.5} />
                  <div>
                    <p className="text-sm font-semibold text-[#F8FAFC]">
                      {t({ en: 'Trial-Trap & Bill Radar', vi: 'Radar Hóa Đơn & Bẫy Gói Dùng Thử' })}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {t({
                        en: 'Smart T-3 day and T-1 day reminders for recurring bills and free trials with annualized cost visibility.',
                        vi: 'Nhắc lịch thông minh trước 3 ngày và 1 ngày cho các gói thuê bao, hóa đơn điện nước và gói dùng thử sắp tự gia hạn.',
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#11131A] p-4">
                  <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" strokeWidth={1.5} />
                  <div>
                    <p className="text-sm font-semibold text-[#F8FAFC]">
                      {t({ en: 'Zero Bank Login · Warm Paper & Obsidian Ink', vi: 'Không Liên Kết Ngân Hàng · Warm Paper & Obsidian Ink' })}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {t({
                        en: 'Editorial Warm Paper (#F8F7F4) & Deep Forest Teal (#0F766E) light mode paired with Obsidian Ink dark mode.',
                        vi: 'Ngôn ngữ thẩm mỹ Editorial Warm Paper (#F8F7F4) kết hợp Deep Forest Teal (#0F766E) và chế độ tối Obsidian Ink.',
                      })}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/apps/ecosy-spend"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F8FAFC] px-5 py-3 text-sm font-semibold text-[#090A0F] transition-all hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                >
                  <span>
                    {t({ en: 'Explore Ecosy Spend Details', vi: 'Xem Chi Tiết Ecosy Spend' })}
                  </span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
                <Link
                  to="/privacy"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#11131A] px-4 py-3 text-xs font-medium text-slate-200 transition-colors hover:border-white/[0.24]"
                >
                  <FileCheck2 className="h-4 w-4 text-[#22D3EE]" strokeWidth={1.5} />
                  <span>{t({ en: 'Store Privacy Policy', vi: 'Chính sách Quyền riêng tư' })}</span>
                </Link>
              </div>
            </div>

            {/* Right: Live Interactive Phone Mockup */}
            <div className="lg:col-span-6">
              <EcosySpendMockup defaultScreen="ledger" />
            </div>
          </div>

          {/* Official Store Feature Graphic & Hardware Verification Strip */}
          <div className="mt-14 grid grid-cols-1 items-center gap-6 rounded-2xl border border-white/[0.08] bg-[#11131A] p-5 sm:p-6 lg:grid-cols-12">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#090A0F] lg:col-span-7">
              <img
                src="/apps/ecosy-spend/feature.webp"
                alt={t({
                  en: 'Ecosy Spend official Google Play feature graphic showing offline ledger and bill radar',
                  vi: 'Ảnh Feature Graphic chính thức của Ecosy Spend trên Google Play hiển thị sổ thu chi và radar hóa đơn',
                })}
                width={1024}
                height={500}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full object-cover"
              />
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/25 bg-[#22D3EE]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#22D3EE]">
                <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>
                  {t({
                    en: 'Real Android Hardware Evidence',
                    vi: 'Bằng Chứng Phần Cứng Android Thật',
                  })}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
                {t({
                  en: 'Verified on Physical Redmi Hardware — Zero Mockup-Only Claims',
                  vi: 'Chạy Thật Trên Phần Cứng Redmi — Không Chỉ Là Bản Vẽ',
                })}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {t({
                  en: 'Built with Flutter 3.47.6 (ARM64), verified on Android 14 API 34 with 28/28 automated tests passing, 0 crashes, Warm Paper & Obsidian Ink themes, and live FX sync via api.ecosy.pro.',
                  vi: 'Biên dịch bằng Flutter 3.47.6 (ARM64), kiểm thử trực tiếp trên Android 14 API 34 với 28/28 bài test tự động đạt chuẩn, 0 crash, hai giao diện Warm Paper & Obsidian Ink và đồng bộ tỷ giá thật qua api.ecosy.pro.',
                })}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  to="/apps/ecosy-spend#hardware-gallery"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.14] bg-[#090A0F] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-all hover:border-[#22D3EE]/50 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                >
                  <span>
                    {t({
                      en: 'View 4 Real Device Captures',
                      vi: 'Xem 4 Ảnh Chụp Thiết Bị Thật',
                    })}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#22D3EE]" strokeWidth={1.75} />
                </Link>
                <a
                  href="https://api.ecosy.pro/v1/spend/fx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] px-3.5 py-2.5 font-mono text-[11px] text-[#22D3EE] transition-colors hover:border-[#22D3EE]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                >
                  <span>api.ecosy.pro/v1/spend/fx</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Honest Studio Pipeline + Compliance */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Pipeline Candidate #2 */}
            <div className="rounded-xl border border-white/[0.08] bg-[#11131A] p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#090A0F]">
                  <FileScan className="h-5 w-5 text-slate-300" strokeWidth={1.5} />
                </div>
                <span className="rounded-full border border-white/[0.1] bg-[#090A0F] px-2.5 py-1 font-mono text-[11px] text-slate-400">
                  {t({ en: 'Pipeline Candidate #2 · Research', vi: 'Dự kiến App #2 · Nghiên cứu' })}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[#F8FAFC]">
                {t({
                  en: 'Offline Document, Receipt & Warranty Vault',
                  vi: 'Kho Lưu Trữ Tài Liệu, Hóa Đơn & Bảo Hành Offline',
                })}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {t({
                  en: 'Scheduled after Ecosy Spend ships to production: on-device VisionKit / ML Kit scanner with zero watermarks, zero mandatory cloud login, and automatic warranty expiry reminders.',
                  vi: 'Lộ trình triển khai sau khi Ecosy Spend lên sóng: quét tài liệu hoàn toàn trên thiết bị bằng VisionKit / ML Kit, không đóng dấu watermark, không ép đăng nhập và nhắc hạn bảo hành.',
                })}
              </p>
            </div>

            {/* Need a Custom Mobile App? */}
            <div className="rounded-xl border border-white/[0.08] bg-[#11131A] p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#090A0F]">
                  <Layers className="h-5 w-5 text-[#22D3EE]" strokeWidth={1.5} />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/25 bg-[#10B981]/10 px-2.5 py-1 font-mono text-[11px] text-[#10B981]">
                  <CheckCircle2 className="h-3 w-3" strokeWidth={1.75} />
                  <span>{t({ en: 'Available for Clients', vi: 'Nhận xây dựng theo yêu cầu' })}</span>
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[#F8FAFC]">
                {t({
                  en: 'Build Your iOS & Android App with Our Studio',
                  vi: 'Hợp tác Xây dựng App iOS & Android cùng Ecosy Studio',
                })}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {t({
                  en: 'We bring the same Flutter (Dart · Native ARM64 120fps) discipline, offline-first SQLite, Firebase FCM/Analytics, AdMob & IAP, and App Store / Google Play approval expertise directly to client projects.',
                  vi: 'Áp dụng trọn vẹn quy chuẩn Flutter (Dart · Native ARM64 120fps), SQLite offline-first, Firebase FCM/Analytics, AdMob & IAP và kinh nghiệm duyệt App Store / Google Play vào dự án của doanh nghiệp bạn.',
                })}
              </p>
              <div className="mt-5">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] hover:underline"
                >
                  <span>
                    {t({ en: 'Explore Engineering Services', vi: 'Xem Dịch vụ Kỹ thuật & Gửi Brief' })}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
