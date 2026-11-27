import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface NavLinkItem {
  label: { en: string; vi: string };
  to: string;
  sectionId?: string;
}

const NAV_ITEMS: NavLinkItem[] = [
  { label: { en: 'Apps', vi: 'Mobile Apps' }, to: '/apps' },
  { label: { en: 'Services', vi: 'Dịch vụ' }, to: '/services' },
  { label: { en: 'Ecosystem', vi: 'Hệ sinh thái' }, to: '/#ecosystem', sectionId: 'ecosystem' },
  { label: { en: 'Team', vi: 'Đội ngũ' }, to: '/#team', sectionId: 'team' },
  { label: { en: 'Support', vi: 'Hỗ trợ' }, to: '/support' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { locale, setLocale, t } = useLanguage();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (item: NavLinkItem) => {
    setMobileOpen(false);
    if (item.sectionId) {
      if (location.pathname === '/') {
        const el = document.getElementById(item.sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      navigate(`/#${item.sectionId}`);
    } else {
      navigate(item.to);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#090A0F]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
          aria-label="Ecosy Studio Home"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/[0.12] bg-[#11131A]">
            <img
              src="/brand/vektorzero_avatar.png"
              alt="Ecosy Studio emblem"
              width={32}
              height={32}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm font-semibold tracking-tight text-[#F8FAFC] transition-colors group-hover:text-white">
              Ecosy Studio
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              VektorZero Labs
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              !item.sectionId &&
              (location.pathname === item.to ||
                (item.to === '/apps' && location.pathname.startsWith('/apps')));
            return (
              <button
                key={item.to}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-white/[0.06] text-[#F8FAFC]'
                    : 'text-slate-400 hover:bg-white/[0.04] hover:text-[#F8FAFC]'
                }`}
              >
                {t(item.label)}
              </button>
            );
          })}
        </nav>

        {/* Desktop Right: EN/VI Switcher + Start Project CTA */}
        <div className="hidden items-center gap-2.5 md:flex">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-lg border border-white/[0.1] bg-[#11131A] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLocale('en')}
              aria-pressed={locale === 'en'}
              className={`rounded-md px-2 py-1 font-mono text-[11px] font-medium transition-colors ${
                locale === 'en'
                  ? 'bg-[#F8FAFC] text-[#090A0F]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale('vi')}
              aria-pressed={locale === 'vi'}
              className={`rounded-md px-2 py-1 font-mono text-[11px] font-medium transition-colors ${
                locale === 'vi'
                  ? 'bg-[#F8FAFC] text-[#090A0F]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              VI
            </button>
          </div>

          <Link
            to="/services#inquiry"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#11131A] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-all hover:border-[#22D3EE]/50 hover:bg-[#161922] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
          >
            <span>{t({ en: 'Start a Project', vi: 'Gửi Yêu cầu' })}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#22D3EE]" strokeWidth={1.5} />
          </Link>
        </div>

        {/* Mobile Right: Compact EN/VI + Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setLocale(locale === 'en' ? 'vi' : 'en')}
            aria-label="Switch language between English and Vietnamese"
            className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#11131A] px-3 font-mono text-xs font-medium text-slate-200 transition-all hover:border-white/[0.18] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
          >
            <Globe className="h-3.5 w-3.5 text-[#22D3EE]" strokeWidth={1.5} />
            <span>{locale.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 min-w-[44px] w-11 items-center justify-center rounded-lg border border-white/[0.08] bg-[#11131A] text-slate-300 transition-all hover:border-white/[0.18] hover:text-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#090A0F] md:hidden">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                !item.sectionId &&
                (location.pathname === item.to ||
                  (item.to === '/apps' && location.pathname.startsWith('/apps')));
              return (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`flex w-full items-center justify-between rounded-lg px-3.5 py-3 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/[0.06] text-[#F8FAFC]'
                      : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  <span>{t(item.label)}</span>
                </button>
              );
            })}

            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/[0.08] pt-3">
              <Link
                to="/apps/ecosy-spend"
                className="flex items-center justify-center rounded-lg border border-white/[0.12] bg-[#11131A] px-3 py-2.5 text-xs font-medium text-[#F8FAFC]"
              >
                Ecosy Spend
              </Link>
              <Link
                to="/services#inquiry"
                className="flex items-center justify-center rounded-lg bg-[#F8FAFC] px-3 py-2.5 text-xs font-semibold text-[#090A0F]"
              >
                {t({ en: 'Start a Project', vi: 'Gửi Yêu cầu' })}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
