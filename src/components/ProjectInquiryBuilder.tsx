import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  RotateCcw,
  Send,
  SlidersHorizontal,
} from 'lucide-react';
import { ENGINEERING_SERVICES, STUDIO_CONTACT } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

const INTAKE_LEAD_ENDPOINT = 'https://api.ecosy.pro/v1/intake/lead';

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

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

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
  const [websiteTrap, setWebsiteTrap] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [copiedTicket, setCopiedTicket] = useState<boolean>(false);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [ticketId, setTicketId] = useState<string>('');
  const [receivedAt, setReceivedAt] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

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

  const handleCopyTicket = async () => {
    if (!ticketId) return;
    try {
      await navigator.clipboard.writeText(ticketId);
      setCopiedTicket(true);
      window.setTimeout(() => setCopiedTicket(false), 2200);
    } catch {
      setCopiedTicket(false);
    }
  };

  const handleDirectSubmit = async () => {
    const cleanName = clientName.trim();
    const cleanContact = contactHandle.trim();

    if (cleanName.length < 2) {
      setSubmitState('error');
      setErrorMessage(
        locale === 'vi'
          ? 'Vui lòng nhập Họ tên hoặc tên Công ty (tối thiểu 2 ký tự) trước khi gửi.'
          : 'Please enter your name or company (at least 2 characters) before submitting.'
      );
      document.getElementById('inquiry-name')?.focus();
      return;
    }

    if (cleanContact.length < 3) {
      setSubmitState('error');
      setErrorMessage(
        locale === 'vi'
          ? 'Vui lòng nhập số Zalo, Telegram hoặc Email để đội ngũ liên hệ phản hồi.'
          : 'Please enter your Email, Telegram, or Zalo handle so our engineers can reply.'
      );
      document.getElementById('inquiry-contact')?.focus();
      return;
    }

    setSubmitState('submitting');
    setErrorMessage('');

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(INTAKE_LEAD_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          clientName: cleanName,
          contactHandle: cleanContact,
          services: selectedServices,
          budget,
          timeline,
          summary: summary.trim(),
          locale,
          website: websiteTrap,
        }),
        signal: controller.signal,
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        ticketId?: string;
        receivedAt?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok || !payload.ticketId) {
        throw new Error(
          payload.error ||
            (locale === 'vi'
              ? `Máy chủ tiếp nhận trả lỗi HTTP ${response.status}. Vui lòng thử lại.`
              : `Intake server returned HTTP ${response.status}. Please retry.`)
        );
      }

      setTicketId(payload.ticketId);
      setReceivedAt(payload.receivedAt || new Date().toISOString());
      setSubmitState('success');
    } catch (err) {
      const fallbackMsg =
        locale === 'vi'
          ? 'Không thể kết nối cổng tiếp nhận trực tuyến. Vui lòng thử lại hoặc dùng nút Sao chép Brief bên dưới.'
          : 'Unable to reach the live intake gateway. Please retry or use Copy Brief below.';
      const msg =
        err instanceof Error && err.name === 'AbortError'
          ? locale === 'vi'
            ? 'Kết nối quá thời gian chờ (15s). Vui lòng bấm Thử lại.'
            : 'Request timed out (15s). Please click Retry.'
          : err instanceof Error && err.message
            ? err.message
            : fallbackMsg;
      setErrorMessage(msg);
      setSubmitState('error');
    } finally {
      window.clearTimeout(timer);
    }
  };

  const handleResetSubmission = () => {
    setSubmitState('idle');
    setTicketId('');
    setReceivedAt('');
    setErrorMessage('');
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
                vi: 'Gửi Yêu Cầu Dự Án Trực Tiếp',
              })}
            </span>
          </div>
          <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#F8FAFC] sm:text-2xl">
            {t({
              en: 'Scope & Submit Your Project in 60 Seconds',
              vi: 'Khởi tạo & Gửi Project Brief trong 60 giây',
            })}
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            {t({
              en: 'Select your engineering scope and submit directly on this page to receive an instant tracking ticket — no mail app required.',
              vi: 'Chọn mảng dịch vụ, ngân sách và gửi thẳng trên trình duyệt để nhận mã tiếp nhận ngay lập tức — không cần mở ứng dụng Email.',
            })}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Form Inputs */}
        <div className="space-y-6 lg:col-span-7">
          {/* Honeypot field hidden from human users */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="inquiry-website">Website</label>
            <input
              id="inquiry-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={websiteTrap}
              onChange={(e) => setWebsiteTrap(e.target.value)}
              className="text-base"
            />
          </div>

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
                {t({ en: '4. Your Name / Company *', vi: '4. Họ tên / Công ty *' })}
              </label>
              <input
                id="inquiry-name"
                type="text"
                required
                value={clientName}
                onChange={(e) => {
                  setClientName(e.target.value);
                  if (submitState === 'error') setSubmitState('idle');
                }}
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
                {t({ en: '5. Email / Telegram / Zalo *', vi: '5. Số Zalo / Telegram / Email *' })}
              </label>
              <input
                id="inquiry-contact"
                type="text"
                required
                value={contactHandle}
                onChange={(e) => {
                  setContactHandle(e.target.value);
                  if (submitState === 'error') setSubmitState('idle');
                }}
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

        {/* Right: Auto-generated Brief Preview + Live 1-Click Submit */}
        <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#090A0F] p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                {t({ en: 'Generated Project Brief', vi: 'Bản Brief Đã Đóng Gói' })}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#10B981]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                <span>
                  {submitState === 'success'
                    ? t({ en: 'Submitted', vi: 'Đã tiếp nhận' })
                    : t({ en: 'Live Intake Ready', vi: 'Sẵn sàng gửi trực tiếp' })}
                </span>
              </span>
            </div>

            {submitState === 'success' ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 rounded-xl border border-[#10B981]/40 bg-[#10B981]/[0.08] p-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]"
                    strokeWidth={1.9}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#F8FAFC]">
                      {t({
                        en: 'Inquiry Received by Ecosy Studio',
                        vi: 'Đã tiếp nhận yêu cầu dự án thành công',
                      })}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {t({
                        en: 'Your project brief is logged directly in our engineering queue. We will respond via your provided contact handle.',
                        vi: 'Hồ sơ dự án đã được lưu trực tiếp vào hệ thống điều phối. Kỹ sư phụ trách sẽ liên hệ qua thông tin bạn đã cung cấp.',
                      })}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#10B981]/30 bg-[#090A0F] px-3 py-2">
                      <div>
                        <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          {t({ en: 'Tracking Ticket', vi: 'Mã hồ sơ theo dõi' })}
                        </span>
                        <span className="font-mono text-sm font-bold tabular-nums text-[#10B981]">
                          {ticketId}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyTicket}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/[0.12] bg-[#11131A] px-2.5 py-1 text-xs font-medium text-[#F8FAFC] transition-all hover:border-[#10B981]/50 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                      >
                        {copiedTicket ? (
                          <Check className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={2} />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-[#22D3EE]" strokeWidth={1.6} />
                        )}
                        <span>
                          {copiedTicket
                            ? t({ en: 'Copied', vi: 'Đã chép' })
                            : t({ en: 'Copy ID', vi: 'Chép mã' })}
                        </span>
                      </button>
                    </div>

                    {receivedAt && (
                      <p className="mt-2 font-mono text-[11px] tabular-nums text-slate-400">
                        {t({ en: 'Logged at', vi: 'Thời gian ghi nhận' })}:{' '}
                        {new Date(receivedAt).toLocaleString(locale === 'vi' ? 'vi-VN' : 'en-US')}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={handleResetSubmission}
                      className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#22D3EE] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                    >
                      <RotateCcw className="h-3 w-3" strokeWidth={1.75} />
                      <span>
                        {t({ en: 'Edit or submit another brief', vi: 'Chỉnh sửa hoặc gửi thêm yêu cầu' })}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <pre className="mt-4 max-h-60 overflow-y-auto whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-slate-300">
                {compiledBrief}
              </pre>
            )}
          </div>

          <div className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-4">
            {submitState === 'error' && errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-400/40 bg-red-500/10 p-3 text-xs text-[#FCA5A5]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FCA5A5]" strokeWidth={1.8} />
                <div className="min-w-0 flex-1">
                  <p className="leading-relaxed">{errorMessage}</p>
                </div>
              </div>
            )}

            <button
              type="button"
              disabled={submitState === 'submitting'}
              onClick={handleDirectSubmit}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#090A0F] transition-all hover:bg-white active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            >
              {submitState === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                  <span>
                    {t({
                      en: 'Submitting Inquiry...',
                      vi: 'Đang gửi yêu cầu trực tiếp...',
                    })}
                  </span>
                </>
              ) : submitState === 'error' ? (
                <>
                  <RotateCcw className="h-4 w-4" strokeWidth={1.85} />
                  <span>
                    {t({
                      en: 'Retry Direct Submission',
                      vi: 'Thử gửi yêu cầu trực tiếp lại',
                    })}
                  </span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" strokeWidth={1.85} />
                  <span>
                    {t({
                      en: 'Submit Inquiry Now (1-Click)',
                      vi: 'Gửi Yêu Cầu Trực Tiếp (1-Chạm)',
                    })}
                  </span>
                </>
              )}
            </button>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleCopyBrief}
                className="flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#11131A] px-3 py-2 text-xs font-medium text-[#F8FAFC] transition-all hover:border-[#22D3EE]/50 hover:bg-[#161922] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={2} />
                    <span className="text-[#10B981]">
                      {t({ en: 'Brief Copied', vi: 'Đã chép Brief' })}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#22D3EE]" strokeWidth={1.5} />
                    <span>{t({ en: 'Copy Brief', vi: 'Sao chép Brief' })}</span>
                  </>
                )}
              </button>

              <a
                href={mailtoHref}
                className="flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#11131A] px-3 py-2 text-xs font-medium text-slate-300 transition-all hover:border-white/[0.24] hover:text-[#F8FAFC] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
              >
                <Mail className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.6} />
                <span>{t({ en: 'Email Fallback', vi: 'Gửi qua Email' })}</span>
              </a>
            </div>

            <p className="flex items-center justify-center gap-1.5 pt-1 text-center font-mono text-[11px] text-[#818A9A]">
              <span>{STUDIO_CONTACT.email}</span>
              <span>&middot;</span>
              <span>api.ecosy.pro</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
