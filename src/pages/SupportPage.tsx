import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  LifeBuoy,
  Mail,
  MessageSquare,
  ShieldAlert,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import { ProjectInquiryBuilder } from '../components/ProjectInquiryBuilder';
import { useLanguage } from '../i18n/LanguageContext';

const SUPPORT_FAQS = [
  {
    q: {
      en: 'How do I report a bug or request help with a mobile app?',
      vi: 'Làm thế nào để báo lỗi hoặc yêu cầu hỗ trợ cho ứng dụng di động?',
    },
    a: {
      en: `Email ${STUDIO_CONTACT.email} with the app name, device model, OS version (iOS/Android), and steps to reproduce the issue. Screenshots help us resolve reports faster.`,
      vi: `Gửi email về ${STUDIO_CONTACT.email} kèm tên ứng dụng, dòng máy, phiên bản hệ điều hành (iOS/Android) và các bước gặp lỗi để kỹ sư xử lý nhanh nhất.`,
    },
  },
  {
    q: {
      en: 'How do I request deletion of my data or privacy preferences?',
      vi: 'Làm thế nào để yêu cầu xóa dữ liệu hoặc điều chỉnh quyền riêng tư?',
    },
    a: {
      en: `Send a message to ${STUDIO_CONTACT.email} with the subject "Data Deletion Request" and include the app or web service name. You can also manage ad personalization and notification permissions directly in your device settings.`,
      vi: `Gửi email đến ${STUDIO_CONTACT.email} với tiêu đề "Data Deletion Request" kèm tên sản phẩm sử dụng. Bạn cũng có thể tự tắt cá nhân hóa quảng cáo hoặc thông báo trong phần Cài đặt thiết bị.`,
    },
  },
  {
    q: {
      en: 'How can businesses hire Ecosy Studio for Mobile, Web SaaS, or AI projects?',
      vi: 'Doanh nghiệp liên hệ đặt làm Mobile App, Web SaaS hoặc AI Agent như thế nào?',
    },
    a: {
      en: 'Use the Interactive Project Inquiry form below (or on /services) to generate a structured project brief and send it via Email or paste directly into Zalo/Telegram.',
      vi: 'Sử dụng biểu mẫu Khởi tạo Project Brief ngay bên dưới (hoặc tại trang /services) để đóng gói nhanh yêu cầu rồi gửi 1-click qua Email hoặc dán trực tiếp vào Zalo/Telegram.',
    },
  },
  {
    q: {
      en: 'How do I submit a security vulnerability report?',
      vi: 'Quy trình báo cáo lỗ hổng bảo mật là gì?',
    },
    a: {
      en: `Please email ${STUDIO_CONTACT.email} with the subject "Security Disclosure" containing reproduction steps and affected endpoints. Do not publish unpatched vulnerabilities publicly prior to coordination.`,
      vi: `Vui lòng gửi email về ${STUDIO_CONTACT.email} với tiêu đề "Security Disclosure" kèm bằng chứng tái hiện và endpoint liên quan để đội bảo mật phối hợp vá sớm nhất.`,
    },
  },
];

export function SupportPage() {
  const [copied, setCopied] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    document.title = 'App & Product Support — Ecosy Studio · VektorZero Labs';
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-[#F8FAFC]"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
        <span>{t({ en: 'Back to Ecosy Studio', vi: 'Quay lại Ecosy Studio' })}</span>
      </Link>

      <header className="mt-8 border-b border-white/[0.08] pb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#11131A] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
          <LifeBuoy className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>{t({ en: 'Official Support Center', vi: 'Trung tâm Hỗ trợ Chính thức' })}</span>
        </div>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
          {t({ en: 'App & Product Support', vi: 'Hỗ trợ Ứng dụng & Tiếp nhận Dự án' })}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          {t({
            en: 'Direct engineering support for Ecosy Studio mobile applications (Google Play & Apple App Store), VektorScan x402 API, VektorZero Labs, VektorBiz VN, and custom client engagements. Typical response window: 1–2 business days.',
            vi: 'Kênh hỗ trợ kỹ thuật trực tiếp cho ứng dụng di động của Ecosy Studio (Google Play & Apple App Store), hệ sinh thái API/SaaS và yêu cầu hợp tác dự án doanh nghiệp. Thời gian phản hồi: 1–2 ngày làm việc.',
          })}
        </p>
      </header>

      {/* Primary Contact Channels */}
      <section className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="hairline-card flex flex-col justify-between rounded-xl p-6 md:col-span-1">
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#090A0F]">
              <Mail className="h-5 w-5 text-[#22D3EE]" strokeWidth={1.5} />
            </div>
            <h2 className="mt-4 font-display text-base font-semibold text-[#F8FAFC]">
              {t({ en: 'Direct Email', vi: 'Email Trực tiếp' })}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              {t({
                en: 'Primary channel for mobile app users, billing questions, privacy/deletion requests, and store reviewers.',
                vi: 'Kênh chính thức cho người dùng app, yêu cầu xóa dữ liệu, dự án mới và đội ngũ xét duyệt Store.',
              })}
            </p>
            <p className="mt-3 break-all font-mono text-xs text-slate-200">
              {STUDIO_CONTACT.email}
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={`mailto:${STUDIO_CONTACT.email}?subject=Ecosy%20Studio%20Support`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#090A0F] transition-colors hover:bg-white"
            >
              <span>{t({ en: 'Send Email', vi: 'Gửi Email' })}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#090A0F] px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-white/[0.24] hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#10B981]" strokeWidth={1.75} />
                  <span>{t({ en: 'Copied', vi: 'Đã chép' })}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>{t({ en: 'Copy', vi: 'Sao chép' })}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <a
          href={STUDIO_CONTACT.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hairline-card flex flex-col justify-between rounded-xl p-6"
        >
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#090A0F]">
              <Terminal className="h-5 w-5 text-[#22D3EE]" strokeWidth={1.5} />
            </div>
            <h2 className="mt-4 font-display text-base font-semibold text-[#F8FAFC]">
              GitHub Repositories
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              {t({
                en: 'Issue tracking, actor source releases, and developer feedback for open tooling and Apify cloud actors.',
                vi: 'Theo dõi mã nguồn, báo lỗi kỹ thuật và phản hồi phát triển cho bộ Apify Actors & công cụ mở.',
              })}
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between font-mono text-xs text-[#22D3EE]">
            <span>github.com/{STUDIO_CONTACT.githubHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </div>
        </a>

        <a
          href={STUDIO_CONTACT.xUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hairline-card flex flex-col justify-between rounded-xl p-6"
        >
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#090A0F]">
              <MessageSquare className="h-5 w-5 text-[#22D3EE]" strokeWidth={1.5} />
            </div>
            <h2 className="mt-4 font-display text-base font-semibold text-[#F8FAFC]">
              Official X (Twitter)
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              {t({
                en: 'Release announcements, maintenance notices, and public engineering updates from the studio.',
                vi: 'Thông báo phát hành sản phẩm mới, cập nhật kỹ thuật và tin tức chính thức từ Ecosy Studio.',
              })}
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between font-mono text-xs text-[#22D3EE]">
            <span>x.com/K_mac_mac</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </div>
        </a>
      </section>

      {/* Product Support Scopes */}
      <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-white/[0.08] bg-[#11131A] p-5">
          <div className="flex items-center gap-2.5">
            <Smartphone className="h-4 w-4 text-[#22D3EE]" strokeWidth={1.5} />
            <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
              {t({
                en: 'Mobile App Review & User Assistance',
                vi: 'Hỗ trợ Người dùng & Xét duyệt Mobile App',
              })}
            </h3>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            {t({
              en: 'Covers apps published under Ecosy Studio (including Ecosy Spend) on Google Play and Apple App Store, including troubleshooting, subscription restoration, and Firebase/AdMob privacy inquiries.',
              vi: 'Hỗ trợ toàn bộ ứng dụng di động thuộc Ecosy Studio (bao gồm Ecosy Spend) trên Google Play & App Store, khôi phục gói mua IAP và giải đáp quyền riêng tư Firebase/AdMob.',
            })}
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#11131A] p-5">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="h-4 w-4 text-[#10B981]" strokeWidth={1.5} />
            <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
              {t({ en: 'API & Security Operations', vi: 'Vận hành API & Bảo mật' })}
            </h3>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            {t({
              en: 'Covers integration help for VektorScan x402 API, VektorZero Security Portal, VektorBiz VN, and coordinated vulnerability disclosures.',
              vi: 'Hỗ trợ tích hợp VektorScan x402 API, VektorZero Security Portal, VektorBiz VN và tiếp nhận báo cáo lỗ hổng bảo mật có trách nhiệm.',
            })}
          </p>
        </div>
      </section>

      {/* Interactive Project Inquiry right on /support */}
      <section className="mt-12">
        <ProjectInquiryBuilder compact />
      </section>

      {/* FAQ */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
          {t({ en: 'Frequently Asked Questions', vi: 'Câu hỏi Thường gặp' })}
        </h2>
        <div className="mt-5 divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#11131A]">
          {SUPPORT_FAQS.map((item) => (
            <div key={item.q.en} className="p-5 sm:p-6">
              <h3 className="font-display text-sm font-semibold text-[#F8FAFC]">
                {t(item.q)}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                {t(item.a)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Cross-links */}
      <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6 text-xs text-slate-400">
        <span>{t({ en: 'Related compliance documents:', vi: 'Tài liệu pháp lý liên quan:' })}</span>
        <Link to="/privacy" className="font-mono text-[#22D3EE] hover:underline">
          Privacy Policy
        </Link>
        <Link to="/terms" className="font-mono text-[#22D3EE] hover:underline">
          Terms of Service
        </Link>
        <a href="/app-ads.txt" className="font-mono text-[#22D3EE] hover:underline">
          app-ads.txt
        </a>
      </div>
    </div>
  );
}
