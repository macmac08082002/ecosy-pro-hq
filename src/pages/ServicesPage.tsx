import { useEffect } from 'react';
import {
  ArrowDown,
  Check,
  Code2,
  Cpu,
  Database,
  Layers,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { ENGINEERING_SERVICES, type ServiceOffering } from '../data/studioData';
import { ProjectInquiryBuilder } from '../components/ProjectInquiryBuilder';
import { useLanguage } from '../i18n/LanguageContext';

function ServiceIcon({ type }: { type: ServiceOffering['icon'] }) {
  const cls = 'h-5 w-5 text-[#22D3EE]';
  switch (type) {
    case 'smartphone':
      return <Smartphone className={cls} strokeWidth={1.5} />;
    case 'layers':
      return <Layers className={cls} strokeWidth={1.5} />;
    case 'database':
      return <Database className={cls} strokeWidth={1.5} />;
    case 'cpu':
      return <Cpu className={cls} strokeWidth={1.5} />;
  }
}

export function ServicesPage() {
  const { locale, t } = useLanguage();

  useEffect(() => {
    document.title = 'Engineering Services — Ecosy Studio · VektorZero Labs';
  }, []);

  const processSteps = [
    {
      step: '01',
      title: t({ en: 'First-Principles Scoping', vi: 'Khảo sát & Chốt Kiến trúc' }),
      desc: t({
        en: 'Clear technical blueprint, database schema, UI design tokens, and fixed delivery milestones before line 1 of code.',
        vi: 'Chốt bản thiết kế kiến trúc, lược đồ dữ liệu, Design System và lộ trình bàn giao rõ ràng trước khi lập trình.',
      }),
    },
    {
      step: '02',
      title: t({ en: 'Principal-Led Execution', vi: 'Triển khai Chuẩn Production' }),
      desc: t({
        en: 'Clean Flutter (Dart), TypeScript, and Python architecture built directly by senior engineering specialists with weekly testable builds.',
        vi: 'Kỹ sư Principal trực tiếp phát triển mã nguồn Flutter (Dart), TypeScript & Python sạch, có bản build kiểm thử định kỳ hàng tuần.',
      }),
    },
    {
      step: '03',
      title: t({ en: 'QA, Security & Store Audit', vi: 'Kiểm thử, Bảo mật & Duyệt Store' }),
      desc: t({
        en: 'Real-device mobile testing, security review, responsive layout audit, and Google Play / Apple App Store compliance checks.',
        vi: 'Test trực tiếp trên thiết bị thật, rà soát bảo mật, kiểm tra giao diện đa màn hình và hồ sơ duyệt App Store / CH Play.',
      }),
    },
    {
      step: '04',
      title: t({ en: 'Live Launch & Handover', vi: 'Deploy Live & Bàn giao Toàn quyền' }),
      desc: t({
        en: 'Zero-downtime deployment on Cloudflare, Docker, or app stores with complete repository ownership and operational docs.',
        vi: 'Triển khai live trên Cloudflare, Docker hoặc Store cùng toàn bộ mã nguồn, tài liệu vận hành và hỗ trợ sau ra mắt.',
      }),
    },
  ];

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        <div aria-hidden="true" className="studio-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-24 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/25 bg-[#10B981]/10 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#10B981]">
              <Code2 className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>
                {t({
                  en: 'Engineering Services · Open for Select Projects',
                  vi: 'Dịch vụ Kỹ thuật · Nhận Triển khai Dự án',
                })}
              </span>
            </div>

            <h1 className="mt-6 font-display text-3xl font-semibold tracking-tightest text-[#F8FAFC] sm:text-5xl lg:leading-[1.1]">
              {t({
                en: 'Production Engineering for Founders, Startups & Enterprises.',
                vi: 'Đối tác Kỹ thuật Chuyên sâu cho Doanh nghiệp & Startup.',
              })}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">
              {t({
                en: 'Beyond our in-house products, Ecosy Studio partners with teams to architect and ship revenue-ready mobile apps, high-speed web SaaS platforms, browserless cloud data pipelines, and AI/Web3 security systems.',
                vi: 'Song song với các sản phẩm nội bộ, Ecosy Studio trực tiếp thiết kế và xây dựng trọn gói ứng dụng di động chuẩn Store, hệ thống Web/Micro-SaaS, đường ống trích xuất dữ liệu đám mây và hạ tầng AI Agent / Bảo mật Web3.',
              })}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#inquiry"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F8FAFC] px-5 py-3 text-sm font-semibold text-[#090A0F] transition-all hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
              >
                <span>
                  {t({ en: 'Build Your Project Brief', vi: 'Tạo Yêu cầu Dự án (60s)' })}
                </span>
                <ArrowDown className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <div className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#11131A] px-4 py-3 text-xs text-slate-300">
                <ShieldCheck className="h-4 w-4 text-[#10B981]" strokeWidth={1.5} />
                <span>
                  {t({
                    en: '100% Code Ownership · Direct Principal Execution',
                    vi: 'Bàn giao 100% mã nguồn · Kỹ sư Principal trực tiếp làm',
                  })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Services Grid */}
      <section className="border-b border-white/[0.08] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#22D3EE]">
              {t({ en: '01 / Four Core Engineering Practices', vi: '01 / Bốn Mũi Nhọn Dịch Vụ' })}
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
              {t({
                en: 'Specialized Capabilities Proven in Production',
                vi: 'Năng lực Kỹ thuật Được Kiểm Chứng Thực Tế',
              })}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {ENGINEERING_SERVICES.map((svc) => (
              <article
                key={svc.id}
                className="hairline-card flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-[#090A0F]">
                      <ServiceIcon type={svc.icon} />
                    </div>
                    <span className="rounded-md border border-white/[0.08] bg-[#090A0F] px-2.5 py-1 font-mono text-[11px] text-[#22D3EE]">
                      {svc.code}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-[#F8FAFC]">
                    {locale === 'vi' ? svc.title.vi : svc.title.en}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#22D3EE]/90">
                    {locale === 'vi' ? svc.tagline.vi : svc.tagline.en}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {locale === 'vi' ? svc.description.vi : svc.description.en}
                  </p>

                  {/* Deliverables */}
                  <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-5">
                    {(locale === 'vi' ? svc.deliverables.vi : svc.deliverables.en).map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]"
                          strokeWidth={2}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {svc.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/[0.06] bg-[#090A0F] px-2 py-0.5 font-mono text-[11px] text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-[11px] text-slate-400">
                    <span className="font-semibold text-slate-200">
                      {t({ en: 'Best for: ', vi: 'Phù hợp cho: ' })}
                    </span>
                    {locale === 'vi' ? svc.idealFor.vi : svc.idealFor.en}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="border-b border-white/[0.08] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#22D3EE]">
              {t({ en: '02 / Delivery Standard', vi: '02 / Quy trình Triển khai' })}
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
              {t({
                en: 'How We Take Projects from Brief to Production',
                vi: 'Từ Ý tưởng đến Hệ thống Vận hành Thực tế',
              })}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-xl border border-white/[0.08] bg-[#11131A] p-5"
              >
                <span className="font-mono text-xs font-semibold text-[#22D3EE]">{s.step}</span>
                <h3 className="mt-3 font-display text-sm font-semibold text-[#F8FAFC]">
                  {s.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Project Inquiry */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ProjectInquiryBuilder />
        </div>
      </section>
    </div>
  );
}
