import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LanguageProvider } from './i18n/LanguageContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AppsPage } from './pages/AppsPage';
import { EcosySpendPage } from './pages/EcosySpendPage';
import { ServicesPage } from './pages/ServicesPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { SupportPage } from './pages/SupportPage';

function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-28 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE]">
        404 / Route Not Found
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC]">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-slate-400">
        The requested route does not exist on ecosy.pro. Return to the main studio headquarters or visit our support portal.
      </p>
      <div className="mt-8 flex items-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#090A0F] transition-colors hover:bg-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Return Home</span>
        </Link>
        <Link
          to="/support"
          className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#11131A] px-4 py-2.5 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-white/[0.24]"
        >
          <span>Support Center</span>
        </Link>
      </div>
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/apps" element={<AppsPage />} />
            <Route path="/apps/ecosy-spend" element={<EcosySpendPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
