import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, FileText, Shield, LifeBuoy } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import { useLanguage } from '../i18n/LanguageContext';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/[0.08] bg-[#090A0F]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Studio Identity */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border border-white/[0.12] bg-[#11131A]">
                <img
                  src="/brand/vektorzero_avatar.png"
                  alt="Ecosy Studio logo"
                  width={32}
                  height={32}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-display text-sm font-semibold tracking-tight text-[#F8FAFC]">
                  Ecosy Studio · VektorZero Labs
                </p>
                <p className="font-mono text-[11px] text-slate-400">ecosy.pro</p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {t({
                en: 'Independent Technology Company & Mobile App Studio building native-grade iOS/Android utilities, full-stack SaaS systems, browserless data pipelines, and Web3 security infrastructure.',
                vi: 'Công ty Công nghệ & Mobile App Studio phát triển ứng dụng iOS/Android chuẩn native, hệ thống Web/Micro-SaaS, đường ống dữ liệu đám mây và hạ tầng bảo mật Web3.',
              })}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F8FAFC]"
              >
                <Mail className="h-3.5 w-3.5 text-[#22D3EE]" strokeWidth={1.5} />
                <span className="break-all font-mono">{STUDIO_CONTACT.email}</span>
              </a>
            </div>
          </div>

          {/* Studio & Services */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-400">
              {t({ en: 'Studio', vi: 'Công ty' })}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/apps" className="text-slate-300 transition-colors hover:text-white">
                  {t({ en: 'Mobile App Studio', vi: 'Mobile App Studio' })}
                </Link>
              </li>
              <li>
                <Link
                  to="/apps/ecosy-spend"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Ecosy Spend
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-300 transition-colors hover:text-white">
                  {t({ en: 'Engineering Services', vi: 'Dịch vụ Kỹ thuật' })}
                </Link>
              </li>
              <li>
                <Link
                  to="/services#inquiry"
                  className="text-[#22D3EE] transition-colors hover:underline"
                >
                  {t({ en: 'Start a Project', vi: 'Gửi yêu cầu dự án' })}
                </Link>
              </li>
            </ul>
          </div>

          {/* Live Ecosystem */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-400">
              {t({ en: 'Live Systems', vi: 'Hệ thống Live' })}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://api.ecosy.pro/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
                >
                  <span>VektorScan API</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" strokeWidth={1.5} />
                </a>
              </li>
              <li>
                <a
                  href="https://labs.ecosy.pro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
                >
                  <span>VektorZero Labs</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" strokeWidth={1.5} />
                </a>
              </li>
              <li>
                <a
                  href="https://biz.ecosy.pro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
                >
                  <span>VektorBiz VN</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" strokeWidth={1.5} />
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_CONTACT.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
                >
                  <span>Apify Actors</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" strokeWidth={1.5} />
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Store Compliance */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-400">
              {t({ en: 'Legal & Store', vi: 'Pháp lý & Store' })}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/privacy"
                  className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Shield className="h-3.5 w-3.5 shrink-0 text-slate-500" strokeWidth={1.5} />
                  <span>Privacy Policy</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
                >
                  <FileText className="h-3.5 w-3.5 shrink-0 text-slate-500" strokeWidth={1.5} />
                  <span>Terms of Service</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/support"
                  className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
                >
                  <LifeBuoy className="h-3.5 w-3.5 shrink-0 text-slate-500" strokeWidth={1.5} />
                  <span>{t({ en: 'App Support', vi: 'Hỗ trợ App' })}</span>
                </Link>
              </li>
              <li>
                <a
                  href="/app-ads.txt"
                  className="font-mono text-xs text-slate-400 transition-colors hover:text-[#22D3EE]"
                >
                  app-ads.txt
                </a>
              </li>
            </ul>
          </div>

          {/* Channels */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-slate-400">
              {t({ en: 'Channels', vi: 'Kênh chính thức' })}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={STUDIO_CONTACT.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" strokeWidth={1.5} />
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_CONTACT.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
                >
                  <span>X ({STUDIO_CONTACT.xHandle})</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-500" strokeWidth={1.5} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.08] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} Ecosy Studio · VektorZero Labs. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            Edge Hosted · Google Play &amp; App Store Governance Ready
          </p>
        </div>
      </div>
    </footer>
  );
}
