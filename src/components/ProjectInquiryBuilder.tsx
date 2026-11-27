import { useMemo, useState } from 'react';
import { Check, Copy, Mail, Send, SlidersHorizontal } from 'lucide-react';
import { ENGINEERING_SERVICES, STUDIO_CONTACT } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

const BUDGET_OPTIONS = [
  { id: 'mvp', en: '$1,500 – $5,000 (MVP / Focused Module)', vi: '35 – 120 triệu VNĐ (MVP / Module)' },
  { id: 'product', en: '$5,000 – $15,000 (Full Product Build)', vi: '120 – 350 triệu VNĐ (Sản phẩm hoàn chỉnh)' },
  { id: 'enterprise', en: '$15,000+ (Multi-Platform / Retainer)', vi: 'Trên 350 triệu VNĐ (Đa nền tảng / Dài hạn)' },
  { id: 'discuss', en: 'Flexible — Let us scope together', vi: 'Linh hoạt — Cần tư vấn báo giá chi tiết' },
];

const TIMELINE_OPTIONS = [
  { id: 'urgent', en: '2 – 4 Weeks (Rapid Sprint)', vi: '2 – 4 tuần (Triển khai gấp)' },
  { id: 'standard', en: '1 – 2 Months (Standard Launch)', vi: '1 – 2 tháng (Ra mắt chuẩn)' },
  { id: 'quarter', en: '3+ Months (Roadmap Partner)', vi: '3+ tháng (Đồng hành dài hạn)' },
];

interface ProjectInquiryBuilderProps {
  compact?: boolean;
}

export function ProjectInquiryBuilder({ compact = false }: ProjectInquiryBuilderProps) {
  const { locale, t } = useLanguage();
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'mobile-app-engineering',
  ]);
  const [budget, setBudget] = useState<string>('product');
  const [timeline, setTimeline] = useState<string>('standard');
  const [clientName, setClientName] = useState<string>('');
  const [contactHandle, setContactHandle] = useState<string>('');
  const [summary, setSummary] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const compiledBrief = useMemo(() => {
    const serviceNames = ENGINEERING_SERVICES.filter((s) =>
      selectedServices.includes(s.id)
    ).map((s) => (locale === 'vi' ? s.title.vi : s.title.en));

    const budgetObj = BUDGET_OPTIONS.find((b) => b.id === budget) ?? BUDGET_OPTIONS[0];
    const timeObj = TIMELINE_OPTIONS.find((tl) => tl.id === timeline) ?? TIMELINE_OPTIONS[1];

    if (locale === 'vi') {
      return [
        '=== YÊU CẦU DỰ ÁN — ECOSY STUDIO (ecosy.pro) ===',
        `Khách hàng / Công ty: ${clientName.trim() || '[Chưa nhập tên]'}`,
        `Liên hệ (Zalo / Telegram / Email): ${contactHandle.trim() || '[Chưa nhập liên hệ]'}`,
        `Mảng dịch vụ: ${serviceNames.join(' | ')}`,
        `Ngân sách dự kiến: ${budgetObj.vi}`,
        `Tiến độ mong muốn: ${timeObj.vi}`,
        '',
        'Mô tả yêu cầu & mục tiêu:',
        summary.trim() || '[Nhập ngắn gọn bài toán, tính năng cốt lõi hoặc mục tiêu sản phẩm của bạn]',
      ].join('\n');
    }

    return [
      '=== PROJECT INQUIRY BRIEF — ECOSY STUDIO (ecosy.pro) ===',
      `Client / Company: ${clientName.trim() || '[Not specified]'}`,
      `Direct Contact (Email / Telegram / Zalo): ${contactHandle.trim() || '[Not specified]'}`,
      `Service Scope: ${serviceNames.join(' | ')}`,
      `Estimated Budget: ${budgetObj.en}`,
      `Target Timeline: ${timeObj.en}`,
      '',
      'Project Goals & Requirements:',
      summary.trim() || '[Briefly describe your product scope, target users, or technical objectives]',
    ].join('\n');
  }, [budget, clientName, contactHandle, locale, selectedServices, summary, timeline]);

  const mailtoHref = useMemo(() => {
    const subject =
      locale === 'vi'
        ? `[Ecosy Studio] Yêu cầu dự án từ ${clientName.trim() || 'Khách hàng mới'}`
        : `[Ecosy Studio] Project Inquiry — ${clientName.trim() || 'New Client'}`;
    return `mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(compiledBrief)}`;
  }, [clientName, compiledBrief, locale]);

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(compiledBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      id="inquiry"
      className={`scroll-mt-24 rounded-2xl border border-white/[0.1] bg-[#11131A] ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#22D3EE]">
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>
              {t({
                en: 'Interactive Project Inquiry',
                vi: 'Tạo Bản Tóm Tắt Yêu Cầu Dự Án',
              })}
            </span>
          </div>
          <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#F8FAFC] sm:text-2xl">
            {t({
              en: 'Scope Your Project in 60 Seconds',
              vi: 'Khởi tạo Project Brief trong 60 giây',
            })}
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            {t({
              en: 'Select your engineering scope below to auto-generate a clean project brief for Email, Zalo, or Telegram.',
              vi: 'Chọn mảng dịch vụ, ngân sách và tiến độ để tự động đóng gói Brief chuẩn gửi qua Email, Zalo hoặc Telegram.',
            })}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Form Inputs */}
        <div className="space-y-6 lg:col-span-7">
          {/* Services Multi-Select */}
          <div>
            <label className="block font-mono text-xs uppercase tracking-wider text-slate-300">
              {t({ en: '1. Select Service Tracks', vi: '1. Chọn mảng dịch vụ cần triển khai' })}
            </label>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {ENGINEERING_SERVICES.map((svc) => {
                const active = selectedServices.includes(svc.id);
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => toggleService(svc.id)}
                    className={`flex items-start justify-between gap-2 rounded-xl border p-3 text-left text-xs transition-all active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                      active
                        ? 'border-[#22D3EE]/50 bg-[#22D3EE]/[0.08] text-[#F8FAFC]'
                        : 'border-white/[0.08] bg-[#090A0F] text-slate-400 hover:border-white/[0.16] hover:text-slate-200'
                    }`}
                  >
                    <div>
                      <p className="font-mono text-[11px] text-[#22D3EE]">{svc.code}</p>
                      <p className="mt-0.5 font-medium leading-snug">
                        {locale === 'vi' ? svc.title.vi : svc.title.en}
                      </p>
                    </div>
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        active
                          ? 'border-[#22D3EE] bg-[#22D3EE] text-[#090A0F]'
                          : 'border-white/[0.18]'
                      }`}
                    >
                      {active && <Check className="h-3 w-3" strokeWidth={2.5} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Budget & Timeline */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="inquiry-budget"
                className="block font-mono text-xs uppercase tracking-wider text-slate-300"
              >
                {t({ en: '2. Budget Range', vi: '2. Ngân sách dự kiến' })}
              </label>
              <select
                id="inquiry-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="mt-2 w-full rounded-lg border border-white/[0.1] bg-[#090A0F] px-3 py-2.5 text-base text-[#F8FAFC] focus:border-[#22D3EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 sm:text-sm"
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {locale === 'vi' ? opt.vi : opt.en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="inquiry-timeline"
                className="block font-mono text-xs uppercase tracking-wider text-slate-300"
              >
                {t({ en: '3. Target Timeline', vi: '3. Tiến độ mục tiêu' })}
              </label>
              <select
                id="inquiry-timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="mt-2 w-full rounded-lg border border-white/[0.1] bg-[#090A0F] px-3 py-2.5 text-base text-[#F8FAFC] focus:border-[#22D3EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 sm:text-sm"
              >
                {TIMELINE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {locale === 'vi' ? opt.vi : opt.en}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Client Name & Contact */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="inquiry-name"
                className="block font-mono text-xs uppercase tracking-wider text-slate-300"
              >
                {t({ en: '4. Your Name / Company', vi: '4. Họ tên / Công ty' })}
              </label>
              <input
                id="inquiry-name"
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder={t({
                  en: 'e.g. Alex Nguyen · Acme Labs',
                  vi: 'VD: Nguyễn Minh · Công ty ABC',
                })}
                className="mt-2 w-full rounded-lg border border-white/[0.1] bg-[#090A0F] px-3 py-2.5 text-base text-[#F8FAFC] placeholder:text-[#818A9A] focus:border-[#22D3EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 sm:text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="inquiry-contact"
                className="block font-mono text-xs uppercase tracking-wider text-slate-300"
              >
                {t({ en: '5. Email / Telegram / Zalo', vi: '5. Số Zalo / Telegram / Email' })}
              </label>
              <input
                id="inquiry-contact"
                type="text"
                value={contactHandle}
                onChange={(e) => setContactHandle(e.target.value)}
                placeholder={t({
                  en: 'e.g. alex@company.com or @handle',
                  vi: 'VD: 09xx... hoặc @telegram',
                })}
                className="mt-2 w-full rounded-lg border border-white/[0.1] bg-[#090A0F] px-3 py-2.5 text-base text-[#F8FAFC] placeholder:text-[#818A9A] focus:border-[#22D3EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 sm:text-sm"
              />
            </div>
          </div>

          {/* Project Description */}
          <div>
            <label
              htmlFor="inquiry-summary"
              className="block font-mono text-xs uppercase tracking-wider text-slate-300"
            >
              {t({ en: '6. Project Summary & Goals', vi: '6. Mô tả bài toán & Mục tiêu' })}
            </label>
            <textarea
              id="inquiry-summary"
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder={t({
                en: 'Share core features, target platform (iOS/Android/Web), or integration needs...',
                vi: 'Mô tả nhanh tính năng mong muốn, nền tảng (iOS/Android/Web) hoặc hệ thống cần kết nối...',
              })}
              className="mt-2 w-full rounded-lg border border-white/[0.1] bg-[#090A0F] px-3 py-2.5 text-base leading-relaxed text-[#F8FAFC] placeholder:text-[#818A9A] focus:border-[#22D3EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 sm:text-sm"
            />
          </div>
        </div>

        {/* Right: Auto-generated Brief Preview + 1-Click Actions */}
        <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#090A0F] p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                {t({ en: 'Generated Project Brief', vi: 'Bản Brief Đã Đóng Gói' })}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#10B981]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                <span>{t({ en: 'Ready', vi: 'Sẵn sàng' })}</span>
              </span>
            </div>

            <pre className="mt-4 max-h-64 overflow-y-auto whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-slate-300">
              {compiledBrief}
            </pre>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-4">
            <a
              href={mailtoHref}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#090A0F] transition-all hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              <span>
                {t({
                  en: 'Send Brief via Email (1-Click)',
                  vi: 'Gửi Brief qua Email (1-Click)',
                })}
              </span>
            </a>

            <button
              type="button"
              onClick={handleCopyBrief}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-[#11131A] px-4 py-2.5 text-xs font-medium text-[#F8FAFC] transition-all hover:border-[#22D3EE]/50 hover:bg-[#161922] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#10B981]" strokeWidth={2} />
                  <span className="text-[#10B981]">
                    {t({
                      en: 'Brief Copied — Paste into Zalo or Telegram',
                      vi: 'Đã sao chép Brief — Dán ngay vào Zalo / Telegram',
                    })}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#22D3EE]" strokeWidth={1.5} />
                  <span>
                    {t({
                      en: 'Copy Brief for Zalo / Telegram',
                      vi: 'Sao chép Brief gửi Zalo / Telegram',
                    })}
                  </span>
                </>
              )}
            </button>

            <p className="flex items-center justify-center gap-1.5 pt-1 text-center font-mono text-[11px] text-[#818A9A]">
              <Send className="h-3 w-3" strokeWidth={1.5} />
              <span>{STUDIO_CONTACT.email}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
