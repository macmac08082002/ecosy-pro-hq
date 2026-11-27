export interface LocalizedText {
  en: string;
  vi: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: LocalizedText;
  status: 'live' | 'development';
  statusLabel: LocalizedText;
  description: LocalizedText;
  endpointLabel: string;
  href?: string;
  internalRoute?: string;
  stack: string[];
  icon: 'shield' | 'radar' | 'receipt' | 'database' | 'smartphone';
  featured?: boolean;
}

export interface DivisionItem {
  id: string;
  index: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  highlights: { en: string[]; vi: string[] };
  route: string;
  ctaLabel: LocalizedText;
  icon: 'smartphone' | 'code' | 'globe' | 'shield';
  badge: LocalizedText;
}

export interface ServiceOffering {
  id: string;
  code: string;
  title: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  deliverables: { en: string[]; vi: string[] };
  stack: string[];
  idealFor: LocalizedText;
  icon: 'smartphone' | 'layers' | 'database' | 'cpu';
}

export interface TeamMember {
  id: string;
  name: string;
  role: LocalizedText;
  division: LocalizedText;
  image: string;
  bio: LocalizedText;
  focus: string[];
}

export const STUDIO_CONTACT = {
  email: 'lehongduc.08082002@gmail.com',
  githubUrl: 'https://github.com/macmac08082002',
  githubHandle: 'macmac08082002',
  xUrl: 'https://x.com/K_mac_mac',
  xHandle: '@K_mac_mac',
  domain: 'https://ecosy.pro',
} as const;

export const COMPANY_DIVISIONS: DivisionItem[] = [
  {
    id: 'mobile-studio',
    index: '01',
    title: {
      en: 'Mobile App Studio',
      vi: 'Mobile App Studio (iOS & Android)',
    },
    subtitle: {
      en: 'Google Play & Apple App Store Flagships',
      vi: 'Sản phẩm ứng dụng di động chuẩn Store',
    },
    description: {
      en: 'Native-grade consumer utilities engineered with Flutter (Dart · Native ARM64 120fps), offline-first SQLite, Firebase FCM/Analytics, and respectful AdMob & IAP monetization. Flagship #1: Ecosy Spend.',
      vi: 'Xây dựng ứng dụng tiêu dùng chuẩn native bằng Flutter (Dart · Native ARM64 120fps), SQLite offline-first, Firebase FCM/Analytics và mô hình AdMob & IAP văn minh. Flagship #1: Ecosy Spend.',
    },
    highlights: {
      en: ['Flagship: Ecosy Spend (In Active Development)', 'Apple HIG & Material 3 Craft', 'Android API 36 & iOS StoreKit 2'],
      vi: ['Flagship: Ecosy Spend (Đang phát triển tích cực)', 'Thiết kế chuẩn Apple HIG & Material 3', 'Tương thích Android API 36 & iOS StoreKit 2'],
    },
    route: '/apps',
    ctaLabel: {
      en: 'Explore Mobile Studio',
      vi: 'Xem Mobile Studio',
    },
    icon: 'smartphone',
    badge: {
      en: 'Core Focus',
      vi: 'Trọng tâm',
    },
  },
  {
    id: 'engineering-services',
    index: '02',
    title: {
      en: 'Engineering Services',
      vi: 'Dịch vụ Kỹ thuật & Gia công Cấp cao',
    },
    subtitle: {
      en: 'Custom Delivery for Startups & Enterprises',
      vi: 'Triển khai hệ thống cho Doanh nghiệp & Startup',
    },
    description: {
      en: 'End-to-end engineering delivery across cross-platform Mobile Apps, Full-Stack Web & Micro-SaaS, Browserless Data Extraction Pipelines, and Autonomous AI Agents / Web3 Security.',
      vi: 'Trực tiếp thiết kế & triển khai trọn gói 4 mũi nhọn: Mobile App (iOS/Android), Web Full-Stack & Micro-SaaS, Hệ thống cào dữ liệu tự động và AI Agent / Bảo mật Web3.',
    },
    highlights: {
      en: ['4 Specialized Delivery Practices', 'Direct Principal Engineer Execution', 'Production Deployment & Handover'],
      vi: ['4 mảng dịch vụ chuyên sâu', 'Kỹ sư Principal trực tiếp thiết kế & code', 'Bàn giao vận hành thực tế chuẩn Production'],
    },
    route: '/services',
    ctaLabel: {
      en: 'View Services & Inquiry',
      vi: 'Xem Dịch vụ & Gửi yêu cầu',
    },
    icon: 'code',
    badge: {
      en: 'Open for Projects',
      vi: 'Nhận dự án',
    },
  },
  {
    id: 'cloud-ecosystem',
    index: '03',
    title: {
      en: 'Edge APIs & SaaS Products',
      vi: 'Hệ sinh thái Edge API & Micro-SaaS',
    },
    subtitle: {
      en: '4 Verified Production Systems',
      vi: '4 Hệ thống đang vận hành thực tế',
    },
    description: {
      en: 'In-house products running live on Cloudflare Global Edge and dedicated cloud infrastructure: VektorScan x402 API, VektorZero Security Portal, VektorBiz VN, and 4 Apify Cloud Data Actors.',
      vi: 'Các sản phẩm nội bộ đang chạy live trên Cloudflare Edge và hạ tầng đám mây: VektorScan x402 API, VektorZero Security Portal, VektorBiz VN và 4 Apify Cloud Actors.',
    },
    highlights: {
      en: ['api.ecosy.pro · labs.ecosy.pro · biz.ecosy.pro', 'HTTP 402 (x402) Metered Endpoints', '4 Live Browserless Extraction Actors'],
      vi: ['api.ecosy.pro · labs.ecosy.pro · biz.ecosy.pro', 'Cổng API thu phí tự động HTTP 402 (x402)', '4 Actor trích xuất dữ liệu không trình duyệt'],
    },
    route: '/#ecosystem',
    ctaLabel: {
      en: 'Inspect Live Systems',
      vi: 'Xem Hệ thống Live',
    },
    icon: 'globe',
    badge: {
      en: '4 Live Services',
      vi: '4 Sản phẩm Live',
    },
  },
  {
    id: 'security-governance',
    index: '04',
    title: {
      en: 'Security & Store Governance',
      vi: 'Bảo mật & Pháp lý Chuẩn Quốc tế',
    },
    subtitle: {
      en: 'Zero-Trust Ops, Privacy & Compliance HQ',
      vi: 'Hạ tầng duyệt Google Play, App Store & AdMob',
    },
    description: {
      en: 'Dedicated compliance root for Google Play Console, Apple App Store Connect, and Google AdMob verification, backed by deterministic smart contract security tooling and direct engineering support.',
      vi: 'Tên miền gốc tuân thủ đầy đủ chính sách Google Play, Apple App Store và Google AdMob với Privacy Policy, Terms of Service, app-ads.txt và kênh hỗ trợ trực tiếp.',
    },
    highlights: {
      en: ['/privacy · /terms · /support · /app-ads.txt', 'Firebase & AdMob UMP/ATT Disclosures', 'Direct Engineering Support Channel'],
      vi: ['/privacy · /terms · /support · /app-ads.txt', 'Công bố minh bạch Firebase & AdMob UMP/ATT', 'Kênh hỗ trợ kỹ thuật trực tiếp'],
    },
    route: '/support',
    ctaLabel: {
      en: 'Compliance & Support',
      vi: 'Hỗ trợ & Pháp lý',
    },
    icon: 'shield',
    badge: {
      en: 'Verified HQ',
      vi: 'Đã xác thực',
    },
  },
];

export const ENGINEERING_SERVICES: ServiceOffering[] = [
  {
    id: 'mobile-app-engineering',
    code: 'SVC-01',
    title: {
      en: 'Mobile App Engineering (iOS & Android)',
      vi: 'Phát triển Mobile App (iOS & Android)',
    },
    tagline: {
      en: 'Flutter (Dart · Native ARM64 120fps), SQLite Offline-First, Firebase FCM/Analytics, AdMob & IAP',
      vi: 'Flutter (Dart · Native ARM64 120fps), SQLite Offline-First, Firebase FCM/Analytics, AdMob & IAP',
    },
    description: {
      en: 'We architect and ship native-grade iOS and Android apps built on Flutter (Dart · Native ARM64 120fps) with the Impeller rendering engine. Engineered for deterministic 120fps responsiveness, offline-first SQLite reliability, Firebase FCM/Analytics, and clean approval through Apple App Store & Google Play Console reviews.',
      vi: 'Thiết kế và lập trình ứng dụng iOS & Android chất lượng native bằng Flutter (Dart · Native ARM64 120fps) cùng engine đồ họa Impeller. Tối ưu độ mượt 120fps, lưu trữ SQLite offline-first, tích hợp Firebase FCM/Analytics, thanh toán IAP/AdMob văn minh và xử lý trọn gói hồ sơ duyệt Store.',
    },
    deliverables: {
      en: [
        'Flutter (Dart · Native ARM64 120fps) + Impeller cross-platform codebase for iOS & Android',
        'Offline-first SQLite (WAL) / Secure Storage architecture & native 120fps motion craft',
        'Firebase Analytics, Crashlytics, FCM Push & Remote Config integration',
        'Google AdMob (UMP Consent / ATT) & StoreKit 2 / Google Play Billing IAP',
        'Store readiness: PrivacyInfo.xcprivacy, Android API 36, TestFlight & Play Console',
      ],
      vi: [
        'Mã nguồn Flutter (Dart · Native ARM64 120fps) + Impeller chuẩn cho cả iOS & Android',
        'Kiến trúc SQLite offline-first (WAL) / Secure Storage & chuyển động native 120fps',
        'Tích hợp trọn bộ Firebase Analytics, Crashlytics, FCM Push & Remote Config',
        'Triển khai Google AdMob (UMP / iOS ATT) & thanh toán IAP qua StoreKit 2 / Play Billing',
        'Hoàn thiện hồ sơ Store: Privacy Manifest, Android API 36, TestFlight & Google Play',
      ],
    },
    stack: ['Flutter (Dart)', 'Native ARM64 120fps', 'SQLite Offline', 'Firebase', 'AdMob & IAP', 'StoreKit 2'],
    idealFor: {
      en: 'Founders, consumer studios & businesses launching revenue-ready iOS/Android products.',
      vi: 'Startup, doanh nghiệp & chủ sản phẩm cần ra mắt app iOS/Android bài bản, vượt duyệt Store nhanh.',
    },
    icon: 'smartphone',
  },
  {
    id: 'fullstack-web-saas',
    code: 'SVC-02',
    title: {
      en: 'Full-Stack Web & Micro-SaaS Systems',
      vi: 'Hệ thống Web Full-Stack & Micro-SaaS',
    },
    tagline: {
      en: 'React, TypeScript, Cloudflare Edge & VietQR / Payment Gateways',
      vi: 'React, TypeScript, Cloudflare Edge & Tích hợp VietQR / Cổng thanh toán',
    },
    description: {
      en: 'High-conversion web applications, internal operations dashboards, and commercial Micro-SaaS products built with React 18, TypeScript, and global Cloudflare Edge Workers — integrated with VietQR banking automation or Stripe/crypto billing.',
      vi: 'Xây dựng ứng dụng web tốc độ cao, phần mềm quản trị nội bộ và sản phẩm Micro-SaaS thương mại bằng React 18, TypeScript và Cloudflare Edge — tích hợp tự động hóa thanh toán VietQR cho thị trường Việt Nam hoặc cổng quốc tế.',
    },
    deliverables: {
      en: [
        'Studio-grade responsive React 18 + TypeScript + Tailwind Design Systems',
        'Cloudflare Workers Edge & containerized Node/Fastify/Hono APIs',
        'VietQR invoice generation, webhook reconciliation & Stripe/subscription billing',
        'PostgreSQL 16 + Redis 7 production deployment with automated backups',
        'Zero-bloat SEO architecture, security headers & sub-second global delivery',
      ],
      vi: [
        'Giao diện React 18 + TypeScript + Tailwind chuẩn Design System, mượt mọi màn hình',
        'Backend tốc độ cao trên Cloudflare Workers Edge hoặc Docker Fastify / Hono',
        'Tích hợp xuất hóa đơn VietQR, đối soát webhook ngân hàng & cổng thanh toán quốc tế',
        'Hạ tầng PostgreSQL 16 + Redis 7 thực chiến kèm cơ chế sao lưu tự động',
        'Tối ưu SEO kỹ thuật, bảo mật HTTP headers và tốc độ tải dưới 1 giây',
      ],
    },
    stack: ['React 18', 'TypeScript', 'Cloudflare Edge', 'PostgreSQL', 'VietQR', 'Stripe'],
    idealFor: {
      en: 'SMEs, B2B SaaS teams & founders needing fast, maintainable web software that converts.',
      vi: 'Doanh nghiệp vừa & nhỏ (SME), đội ngũ SaaS cần phần mềm web thực dụng, tốc độ cao và dễ mở rộng.',
    },
    icon: 'layers',
  },
  {
    id: 'data-extraction-pipelines',
    code: 'SVC-03',
    title: {
      en: 'Automated Data Extraction & Cloud Pipelines',
      vi: 'Trích xuất Dữ liệu Tự động & Cloud Pipelines',
    },
    tagline: {
      en: 'Browserless Apify Actors, Scheduled ETL & PostgreSQL / Redis Warehousing',
      vi: 'Apify Actors không trình duyệt, ETL định kỳ & Kho dữ liệu PostgreSQL / Redis',
    },
    description: {
      en: 'Deterministic, low-memory cloud scrapers and structured ETL pipelines that turn fragmented web, e-commerce, GitHub, and market sources into clean JSON/SQL datasets without fragile headless-browser bloat.',
      vi: 'Xây dựng các Actor cào dữ liệu siêu nhẹ (browserless) và đường ống ETL định kỳ chuyển hóa dữ liệu web, thương mại điện tử, thị trường thành JSON/SQL sạch — ổn định, tiết kiệm RAM và chi phí vận hành.',
    },
    deliverables: {
      en: [
        'Production browserless Apify Actors with strict input/output JSON schemas',
        'High-concurrency HTTP/API extraction with proxy rotation & retry policies',
        'Scheduled ETL pipelines syncing into PostgreSQL, Redis, Webhook, or Google Sheets',
        'Automated data deduplication, normalization & anomaly alerts',
        'Proven track record: 4 published Apify cloud extraction actors in production',
      ],
      vi: [
        'Phát triển Apify Actors chuẩn schema JSON đầu vào/đầu ra, chạy không cần trình duyệt nặng',
        'Thu thập dữ liệu đa luồng tốc độ cao kèm cơ chế retry và chuẩn hóa chống lỗi',
        'Đường ống ETL định kỳ đồng bộ trực tiếp về PostgreSQL, Redis, Webhook hoặc API nội bộ',
        'Tự động lọc trùng, làm sạch trường dữ liệu và gửi cảnh báo sai lệch',
        'Năng lực thực chiến: 4 Apify Cloud Actors đã đóng gói và vận hành',
      ],
    },
    stack: ['Apify Actors', 'Node.js / Python', 'ETL Pipelines', 'PostgreSQL', 'Redis', 'JSON API'],
    idealFor: {
      en: 'E-commerce operators, growth teams, market analysts & data-driven SaaS platforms.',
      vi: 'Đội ngũ thương mại điện tử, nghiên cứu thị trường, bán hàng B2B và nền tảng cần dữ liệu cập nhật liên tục.',
    },
    icon: 'database',
  },
  {
    id: 'ai-agents-mcp-web3',
    code: 'SVC-04',
    title: {
      en: 'Autonomous AI Agents, MCP Servers & Web3 Security',
      vi: 'AI Agents Tự chủ, MCP Servers & Bảo mật Web3',
    },
    tagline: {
      en: 'HTTP 402 (x402) Metered APIs, Production MCP Tooling & Smart Contract Triage',
      vi: 'API thu phí HTTP 402 (x402), MCP Servers chuẩn giao thức & Rà soát Smart Contract',
    },
    description: {
      en: 'Specialized systems engineering for the agentic web: custom Model Context Protocol (MCP) servers, machine-payable HTTP 402 (x402) API gateways, multi-chain EVM/Solana risk scanners, and Solidity security triage.',
      vi: 'Kỹ thuật hệ thống chuyên sâu cho kỷ nguyên AI Agent & Web3: phát triển MCP Server tích hợp công cụ nội bộ, cổng API thu phí tự động HTTP 402 (x402), hệ thống quét rủi ro token EVM/Solana và rà soát bảo mật Solidity.',
    },
    deliverables: {
      en: [
        'Custom MCP servers connecting LLM agents securely to internal APIs & databases',
        'HTTP 402 (x402) pay-per-request API architecture for autonomous AI consumers',
        'Multi-chain EVM & Solana token risk scoring and real-time on-chain telemetry',
        'Solidity static/dynamic security triage, Foundry invariant tests & audit briefs',
        'Proven live stack: VektorScan x402 API & VektorZero Open Agentic Web Portal',
      ],
      vi: [
        'Thiết kế MCP Server kết nối an toàn giữa AI Agent với dữ liệu và công cụ doanh nghiệp',
        'Kiến trúc API thu phí theo từng lượt gọi chuẩn HTTP 402 (x402) cho hệ thống tự động',
        'Hệ thống chấm điểm rủi ro & giám sát on-chain đa chuỗi EVM và Solana',
        'Rà soát lỗ hổng Smart Contract Solidity, viết test Foundry và báo cáo kỹ thuật chuyên sâu',
        'Hệ thống chứng thực live: VektorScan x402 API & VektorZero Security Portal',
      ],
    },
    stack: ['MCP Protocol', 'HTTP 402 / x402', 'Solidity & Foundry', 'EVM & Solana', 'TypeScript', 'Python'],
    idealFor: {
      en: 'AI product teams, Web3 protocols, wallets & security-focused engineering leaders.',
      vi: 'Đội ngũ làm sản phẩm AI Agent, dự án Web3, ví điện tử và doanh nghiệp cần tự động hóa an toàn.',
    },
    icon: 'cpu',
  },
];

export const ECOSYSTEM_PRODUCTS: ProductItem[] = [
  {
    id: 'vektorscan-api',
    name: 'VektorScan x402 API',
    category: {
      en: 'Edge Security Infrastructure',
      vi: 'Hạ tầng Bảo mật Edge',
    },
    status: 'live',
    statusLabel: {
      en: 'Live',
      vi: 'Đang chạy Live',
    },
    description: {
      en: 'Edge-native HTTP 402 multi-chain token security and risk intelligence API. Built for autonomous agents, wallets, and trading systems requiring deterministic EVM and Solana contract inspection without legacy API key friction.',
      vi: 'API phân tích rủi ro & bảo mật token đa chuỗi EVM/Solana chuẩn HTTP 402 chạy trên Cloudflare Edge — thiết kế cho AI agent, ví Web3 và hệ thống giao dịch cần dữ liệu tức thì không rào cản API key.',
    },
    endpointLabel: 'api.ecosy.pro/docs',
    href: 'https://api.ecosy.pro/docs',
    stack: ['HTTP 402 / x402', 'OpenAPI', 'EVM & Solana', 'Cloudflare Edge'],
    icon: 'shield',
    featured: true,
  },
  {
    id: 'vektorzero-labs',
    name: 'VektorZero Security Portal',
    category: {
      en: 'Open Agentic Web & Telemetry',
      vi: 'Cổng Bảo mật & Open Agentic Web',
    },
    status: 'live',
    statusLabel: {
      en: 'Live',
      vi: 'Đang chạy Live',
    },
    description: {
      en: 'Public security research portal featuring live token inspection, machine-readable agent manifests, and 4-agent verification telemetry built on open web standards.',
      vi: 'Cổng nghiên cứu bảo mật công khai tích hợp máy quét token trực tiếp, tệp khai báo chuẩn AI agent và dữ liệu giám sát 4-Agent Telemetry.',
    },
    endpointLabel: 'labs.ecosy.pro',
    href: 'https://labs.ecosy.pro/',
    stack: ['4-Agent Telemetry', 'Live Scanner', 'Agent Manifests'],
    icon: 'radar',
  },
  {
    id: 'vektorbiz-vn',
    name: 'VektorBiz VN',
    category: {
      en: 'Business Utilities Micro-SaaS',
      vi: 'Micro-SaaS Tiện ích Doanh nghiệp VN',
    },
    status: 'live',
    statusLabel: {
      en: 'Live',
      vi: 'Đang chạy Live',
    },
    description: {
      en: 'Focused web utility for Vietnam enterprise tax ID (MST) lookup and instant VietQR invoice generation, designed for speed and everyday operational accuracy.',
      vi: 'Công cụ tra cứu Mã số thuế doanh nghiệp Việt Nam theo thời gian thực và tạo hóa đơn chuyển khoản VietQR tức thì dành cho hộ kinh doanh & SME.',
    },
    endpointLabel: 'biz.ecosy.pro',
    href: 'https://biz.ecosy.pro/',
    stack: ['Vietnam Tax Lookup', 'VietQR', 'Micro-SaaS'],
    icon: 'receipt',
  },
  {
    id: 'apify-actors',
    name: 'Apify Cloud Data Actors',
    category: {
      en: 'Browserless Extraction Suite',
      vi: 'Bộ 4 Actor Trích xuất Đám mây',
    },
    status: 'live',
    statusLabel: {
      en: 'Live',
      vi: 'Đang chạy Live',
    },
    description: {
      en: 'Four browserless cloud extraction actors published for structured developer and commercial datasets: GitHub Repo Intel, Shopify Store Intel, Token Radar, and Web Lead Extractor.',
      vi: 'Bộ 4 Actor trích xuất dữ liệu không trình duyệt đã phát hành: GitHub Repo Intel, Shopify Store Intel, Token Radar và Web Lead Extractor.',
    },
    endpointLabel: 'github.com/macmac08082002',
    href: 'https://github.com/macmac08082002',
    stack: ['4 Cloud Actors', 'Browserless', 'Structured JSON'],
    icon: 'database',
  },
  {
    id: 'mobile-division',
    name: 'Ecosy Spend · Mobile App Studio',
    category: {
      en: 'Google Play & Apple App Store',
      vi: 'Google Play & Apple App Store',
    },
    status: 'development',
    statusLabel: {
      en: 'In Active Development',
      vi: 'Đang phát triển tích cực',
    },
    description: {
      en: 'In Active Development — Coming to iOS & Android. Flagship #1: Ecosy Spend — 3-Second Offline Expense Ledger & Trial-Trap Bill Radar with zero bank login, Apple HIG & Material 3 craft, and interactive demo live on ecosy.pro.',
      vi: 'Đang phát triển tích cực — Sắp ra mắt trên iOS & Android. Sản phẩm chủ lực #1: Ecosy Spend — Sổ thu chi offline ghi trong 3 giây & Radar nhắc hạn hóa đơn / gói dùng thử, không liên kết ngân hàng.',
    },
    endpointLabel: 'ecosy.pro/apps/ecosy-spend',
    internalRoute: '/apps/ecosy-spend',
    stack: ['Flutter (Dart · ARM64 120fps)', 'Offline SQLite', 'Firebase FCM/Analytics', 'AdMob & IAP'],
    icon: 'smartphone',
  },
];

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    id: 'david',
    name: 'David',
    role: {
      en: 'Chief Executive Officer & Product Strategy',
      vi: 'Giám đốc Điều hành (CEO) & Chiến lược Sản phẩm',
    },
    division: {
      en: 'Executive Leadership',
      vi: 'Ban Điều hành',
    },
    image: '/team/david.webp',
    bio: {
      en: 'Leads company strategy, product prioritization, client architecture scoping, and end-to-end commercial execution across Mobile Apps, Engineering Services, and Edge APIs.',
      vi: 'Điều hành chiến lược công ty, định hướng sản phẩm Mobile Studio, tư vấn kiến trúc cho khách hàng doanh nghiệp và triển khai thương mại hóa toàn hệ sinh thái.',
    },
    focus: ['Product Strategy', 'Market Positioning', 'Studio Operations'],
  },
  {
    id: 'kairo',
    name: 'Kairo',
    role: {
      en: 'Principal Systems & Mobile Architect',
      vi: 'Kiến trúc sư Hệ thống & Mobile Chính',
    },
    division: {
      en: 'Core Engineering',
      vi: 'Kỹ thuật Cốt lõi',
    },
    image: '/team/kairo.webp',
    bio: {
      en: 'Architects high-reliability distributed APIs, edge workers, and cross-platform Flutter (Dart · Native ARM64 120fps) mobile foundations built for predictable latency and offline-first SQLite durability.',
      vi: 'Thiết kế hệ thống backend phân tán, edge worker và nền tảng di động Flutter (Dart · Native ARM64 120fps) cùng kiến trúc SQLite offline-first bền vững.',
    },
    focus: ['Flutter & Dart', 'Edge Systems', 'TypeScript & Rust'],
  },
  {
    id: 'aria',
    name: 'Aria',
    role: {
      en: 'Head of Product Design (Apple HIG & Material 3)',
      vi: 'Giám đốc Thiết kế Sản phẩm (Apple HIG & Material 3)',
    },
    division: {
      en: 'Design Systems',
      vi: 'Hệ thống Thiết kế',
    },
    image: '/team/aria.webp',
    bio: {
      en: 'Directs visual craft, typographic hierarchy, interaction physics, and accessibility across all web portals and mobile interfaces with strict studio design tokens.',
      vi: 'Phụ trách ngôn ngữ thẩm mỹ, cấu trúc typography, tương tác vi mô và tính nhất quán Design System trên mọi ứng dụng di động và sản phẩm web.',
    },
    focus: ['Apple HIG', 'Material 3', 'Design Systems'],
  },
  {
    id: 'cipher',
    name: 'Cipher',
    role: {
      en: 'Head of Security & Cloud Infrastructure',
      vi: 'Giám đốc Bảo mật & Hạ tầng Đám mây',
    },
    division: {
      en: 'Security & Reliability',
      vi: 'Bảo mật & Hạ tầng',
    },
    image: '/team/cipher.webp',
    bio: {
      en: 'Oversees smart contract analysis pipelines, zero-trust edge deployment, privacy compliance, and resilient cloud infrastructure across global regions.',
      vi: 'Chịu trách nhiệm kiểm thử bảo mật smart contract, vận hành hạ tầng zero-trust trên Cloudflare/Docker và tuân thủ quyền riêng tư chuẩn quốc tế.',
    },
    focus: ['Web3 Security', 'Cloudflare Edge', 'Privacy Compliance'],
  },
];
