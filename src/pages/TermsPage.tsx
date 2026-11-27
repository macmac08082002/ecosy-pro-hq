import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';

export function TermsPage() {
  useEffect(() => {
    document.title = 'Terms of Service — Ecosy Studio · VektorZero Labs';
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-[#F8FAFC]"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
        <span>Back to Ecosy Studio</span>
      </Link>

      <header className="mt-8 border-b border-white/[0.08] pb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#11131A] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
          <FileText className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Legal Terms</span>
        </div>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-3 font-mono text-xs text-slate-400">
          Effective Date: November 28, 2026 &middot; Entity: Ecosy Studio / VektorZero Labs (ecosy.pro)
        </p>
      </header>

      <div className="mt-10 space-y-10 text-sm leading-7 text-slate-300">
        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            1. Acceptance of Terms
          </h2>
          <p className="mt-3 text-slate-400">
            By accessing or using <span className="font-mono text-slate-200">https://ecosy.pro</span>, our APIs (<span className="font-mono text-slate-200">api.ecosy.pro</span>), web utilities (<span className="font-mono text-slate-200">labs.ecosy.pro</span>, <span className="font-mono text-slate-200">biz.ecosy.pro</span>), cloud extraction actors, or mobile applications published by Ecosy Studio and VektorZero Labs (collectively, the &ldquo;Services&rdquo;), you agree to be bound by these Terms of Service and our{' '}
            <Link to="/privacy" className="text-[#22D3EE] hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            2. License and Acceptable Use
          </h2>
          <p className="mt-3 text-slate-400">
            We grant you a limited, non-exclusive, non-transferable, revocable license to access and use our Services for lawful personal or commercial purposes in accordance with their published documentation. You agree not to:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-400">
            <li>Attempt to bypass rate limits, payment gates, authentication, or security mechanisms.</li>
            <li>Disrupt, overload, or launch automated denial-of-service traffic against our edge infrastructure.</li>
            <li>Use our APIs, data actors, or mobile applications in violation of applicable laws, intellectual property rights, or third-party platform terms.</li>
            <li>Redistribute or misrepresent our proprietary brand assets or services as your own.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            3. API Metering, x402 Payments &amp; App Store Billing
          </h2>
          <p className="mt-3 text-slate-400">
            Paid capabilities across our ecosystem operate under transparent, platform-native settlement mechanisms:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-400">
            <li>
              <strong className="text-slate-200">Metered Edge APIs (HTTP 402 / x402):</strong> Usage fees for paid endpoints on <span className="font-mono text-slate-200">api.ecosy.pro</span> are settled per request according to the published OpenAPI specification. On-chain protocol settlements are final upon confirmation.
            </li>
            <li>
              <strong className="text-slate-200">Mobile In-App Purchases &amp; Subscriptions:</strong> Purchases made within mobile applications distributed on Google Play or the Apple App Store are billed, managed, and refunded strictly in accordance with Google Play&apos;s or Apple&apos;s respective store policies.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            4. Informational Purpose &amp; No Financial Advice
          </h2>
          <p className="mt-3 text-slate-400">
            Security scores, smart contract risk signals, token telemetry, and enterprise tax lookups provided by VektorScan, VektorZero Labs, or VektorBiz VN are supplied strictly for informational and technical analysis purposes. Nothing returned by our Services constitutes financial, investment, legal, or tax advice. You remain solely responsible for verifying data before executing financial transactions or legal filings.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            5. Intellectual Property
          </h2>
          <p className="mt-3 text-slate-400">
            All software, user interface designs, documentation, trademarks, and brand assets associated with Ecosy Studio and VektorZero Labs are the property of Ecosy Studio unless expressly released under an open-source license on our official GitHub organization.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            6. Disclaimer of Warranties &amp; Limitation of Liability
          </h2>
          <p className="mt-3 text-slate-400">
            The Services are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without warranties of any kind, whether express or implied, including merchantability, fitness for a particular purpose, or uninterrupted availability. To the maximum extent permitted by applicable law, Ecosy Studio shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits, tokens, or data arising out of your use of the Services.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            7. Modifications &amp; Termination
          </h2>
          <p className="mt-3 text-slate-400">
            We reserve the right to modify, suspend, or discontinue any part of the Services or update these Terms at any time. Continued use of the Services after changes are published constitutes acceptance of the revised Terms.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            8. Contact
          </h2>
          <p className="mt-3 text-slate-400">
            Questions regarding these Terms of Service may be sent to{' '}
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              className="font-mono text-[#22D3EE] hover:underline"
            >
              {STUDIO_CONTACT.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
