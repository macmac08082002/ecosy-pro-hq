import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';

export function PrivacyPage() {
  useEffect(() => {
    document.title = 'Privacy Policy — Ecosy Studio · VektorZero Labs';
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
          <Shield className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Legal &amp; Store Compliance</span>
        </div>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 font-mono text-xs text-slate-400">
          Effective Date: November 28, 2026 &middot; Entity: Ecosy Studio / VektorZero Labs (ecosy.pro)
        </p>
      </header>

      <div className="mt-10 space-y-10 text-sm leading-7 text-slate-300">
        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            1. Scope and Overview
          </h2>
          <p className="mt-3 text-slate-400">
            This Privacy Policy explains how Ecosy Studio and VektorZero Labs (&ldquo;Ecosy Studio,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) collect, use, store, and protect information when you visit <span className="font-mono text-slate-200">https://ecosy.pro</span>, use our web applications and APIs (including <span className="font-mono text-slate-200">api.ecosy.pro</span>, <span className="font-mono text-slate-200">labs.ecosy.pro</span>, and <span className="font-mono text-slate-200">biz.ecosy.pro</span>), or install and use mobile applications published by us on Google Play and the Apple App Store (collectively, the &ldquo;Services&rdquo;).
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            2. Information We Collect
          </h2>
          <p className="mt-3 text-slate-400">
            We follow data minimization principles and only collect information necessary to operate, secure, and improve our Services:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-400">
            <li>
              <strong className="text-slate-200">Support and Direct Communications:</strong> When you contact us via email or support channels, we receive your email address, message contents, and any diagnostic details you voluntarily attach.
            </li>
            <li>
              <strong className="text-slate-200">Device and Diagnostic Telemetry:</strong> Mobile applications may automatically collect anonymized crash logs, stack traces, operating system version, device model, app version, and performance metrics to maintain stability.
            </li>
            <li>
              <strong className="text-slate-200">Usage and Network Metadata:</strong> Edge web requests may log standard technical metadata such as IP address, user-agent, request timestamps, and HTTP status codes for abuse prevention, rate limiting, and infrastructure reliability.
            </li>
            <li>
              <strong className="text-slate-200">Blockchain and Public Query Inputs:</strong> Public smart contract addresses, transaction hashes, or tax identifiers submitted to our analytical APIs or web tools are processed to generate requested responses and are not linked to private personal identities unless you provide them.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            3. Google Firebase Services (Analytics, Crashlytics &amp; FCM)
          </h2>
          <p className="mt-3 text-slate-400">
            Our mobile applications may integrate Google Firebase SDKs provided by Google LLC to measure reliability, diagnose crashes, and deliver user-requested notifications:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-400">
            <li>
              <strong className="text-slate-200">Firebase Analytics:</strong> Collects aggregated app interaction events, session duration, app-instance identifiers, and coarse region/language settings to understand feature performance.
            </li>
            <li>
              <strong className="text-slate-200">Firebase Crashlytics:</strong> Collects crash traces, Crashlytics installation UUIDs, device state at crash time, and OS/hardware metadata strictly for debugging and reliability fixes.
            </li>
            <li>
              <strong className="text-slate-200">Firebase Cloud Messaging (FCM):</strong> Uses device push registration tokens to deliver transactional alerts or opt-in app notifications. You may revoke push notification permissions at any time in your iOS or Android system settings.
            </li>
          </ul>
          <p className="mt-3 text-slate-400">
            Information processed by Google Firebase is governed by Google&apos;s Privacy Policy at{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#22D3EE] underline decoration-[#22D3EE]/40 underline-offset-4 hover:decoration-[#22D3EE]"
            >
              https://policies.google.com/privacy
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            4. Google AdMob &amp; Advertising Disclosures
          </h2>
          <p className="mt-3 text-slate-400">
            Certain free mobile applications published by Ecosy Studio may display advertisements powered by <strong className="text-slate-200">Google AdMob</strong> (Google LLC) to support ongoing development.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-400">
            <li>
              <strong className="text-slate-200">Advertising Identifiers:</strong> AdMob and its certified mediation partners may access your device&apos;s Advertising ID (Google Advertising ID on Android; IDFA on iOS only where permitted via Apple App Tracking Transparency), coarse IP-derived location, and ad interaction metrics for ad delivery, frequency capping, and fraud prevention.
            </li>
            <li>
              <strong className="text-slate-200">Consent &amp; Opt-Out Controls:</strong> For users in the European Economic Area (EEA), the United Kingdom, Switzerland, and applicable U.S. states, we present compliant consent dialogs (Google UMP) allowing you to select personalized or non-personalized ads. On iOS, we honor Apple&apos;s App Tracking Transparency (ATT) prompt. You may also reset or limit ad tracking in your device settings at any time.
            </li>
            <li>
              <strong className="text-slate-200">Authorized Sellers:</strong> Publisher verification is maintained at{' '}
              <a href="/app-ads.txt" className="font-mono text-[#22D3EE] hover:underline">
                https://ecosy.pro/app-ads.txt
              </a>
              .
            </li>
          </ul>
          <p className="mt-3 text-slate-400">
            Learn how Google uses data from apps that use its advertising services at{' '}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#22D3EE] underline decoration-[#22D3EE]/40 underline-offset-4 hover:decoration-[#22D3EE]"
            >
              https://policies.google.com/technologies/partner-sites
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            5. Infrastructure Providers
          </h2>
          <p className="mt-3 text-slate-400">
            Our web properties and APIs are delivered through Cloudflare&apos;s global edge network for HTTPS encryption, DDoS mitigation, and low-latency routing. In-app purchases or subscriptions, when offered in mobile applications, are processed solely by Apple (App Store) or Google (Google Play Billing); Ecosy Studio never receives or stores your payment card numbers.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            6. Data Retention and Security
          </h2>
          <p className="mt-3 text-slate-400">
            All traffic to our web services and APIs is encrypted in transit via TLS/HTTPS. Diagnostic logs and support emails are retained only as long as required to resolve issues, maintain service integrity, or comply with applicable legal obligations.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            7. Children&apos;s Privacy
          </h2>
          <p className="mt-3 text-slate-400">
            Our Services are not directed to children under the age of 13 (or the minimum digital consent age in your jurisdiction). We do not knowingly collect personal data from children. If you believe a child has provided personal data to us, contact us immediately and we will delete it promptly.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            8. Your Privacy Rights &amp; Data Deletion Requests
          </h2>
          <p className="mt-3 text-slate-400">
            Depending on your jurisdiction (including GDPR in the EU/UK and CCPA/CPRA in California), you have the right to request access to, correction of, or deletion of personal data associated with your use of our Services, as well as the right to withdraw consent for analytics or personalized advertising.
          </p>
          <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#11131A] p-5">
            <p className="font-medium text-[#F8FAFC]">How to Request Data Deletion</p>
            <p className="mt-1.5 text-slate-400">
              Send an email to{' '}
              <a
                href={`mailto:${STUDIO_CONTACT.email}?subject=Data%20Deletion%20Request%20-%20Ecosy%20Studio`}
                className="font-mono text-[#22D3EE] hover:underline"
              >
                {STUDIO_CONTACT.email}
              </a>{' '}
              with the subject line <span className="font-mono text-slate-200">Data Deletion Request</span> and specify the app or web service used. We process verified deletion requests within 30 days.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
            9. Changes &amp; Contact Information
          </h2>
          <p className="mt-3 text-slate-400">
            We may update this Privacy Policy to reflect product additions or regulatory requirements. Material updates will be reflected by revising the Effective Date at the top of this page. For any privacy inquiry, contact Ecosy Studio at{' '}
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              className="font-mono text-[#22D3EE] hover:underline"
            >
              {STUDIO_CONTACT.email}
            </a>{' '}
            or visit our{' '}
            <Link to="/support" className="text-[#22D3EE] hover:underline">
              Support Center
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
