export type EngagementTier = 'Quick Task' | 'Full Build' | 'Retainer';

export interface ServiceItem {
  slug: string;
  num: string;
  title: string;
  short: string;
  description: string;
  tier: EngagementTier;
  timeline: string;
  deliverables: string[];
  stack: string[];
}

export interface IndustryItem {
  slug: string;
  name: string;
  icon: string;
  summary: string;
  focus: string;
  outcomes: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'E-Commerce' | 'ERP & Software' | 'Boutique & Pharmacy' | 'Networks & Cloud' | 'Automation';
  badge: string;
  summary: string;
  image?: string;
  metrics: string[];
  stack: string[];
  architecture: string[];
}

export const BRAND = {
  name: 'Lumeris IT',
  domain: 'lumerisit.com.au',
  email: 'hello@lumerisit.com.au',
  tagline: 'Technology Without Boundaries.',
  subTagline: 'Human-led. AI-powered. Built around your business.',
  channels: ['Direct (.com.au)', 'Fiverr', 'Upwork', 'Remote Retainer'],
};

export const SERVICES: ServiceItem[] = [
  {
    slug: 'web-ecommerce',
    num: '01',
    title: 'Web, E-Commerce & Boutique/Pharmacy Sites',
    short: 'High-converting storefronts, boutique brands, pharmacy portals & fast React sites.',
    description:
      'From bespoke boutique fashion & retail storefronts to compliant pharmacy web portals, e-commerce checkouts, and full brand identity systems engineered for sub-second speed.',
    tier: 'Full Build',
    timeline: '1–5 weeks',
    deliverables: ['Custom UI & Branding', 'Shopify / Headless Storefront', 'Pharmacy Script & Booking Flow', 'Core Web Vitals Optimisation'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Shopify / Stripe'],
  },
  {
    slug: 'custom-software-erp',
    num: '02',
    title: 'Custom Software & ERP Platforms',
    short: 'Bespoke ERP systems, POS/inventory engines, client portals & legacy modernisation.',
    description:
      'End-to-end ERP software, multi-warehouse inventory, invoicing, staff scheduling, and custom internal dashboards built around your exact operational rules.',
    tier: 'Full Build',
    timeline: '3–10 weeks',
    deliverables: ['Modular ERP & Inventory', 'Role-Based Access Portals', 'Billing & Supplier Workflows', 'Automated Reporting'],
    stack: ['React', 'Node.js', 'PostgreSQL', 'REST / GraphQL'],
  },
  {
    slug: 'networks-cloud',
    num: '03',
    title: 'Networks, Cloud & System Integration',
    short: 'Office & cloud network architecture, VPNs, API sync & zero-downtime migrations.',
    description:
      'Design and harden physical or cloud networks, VLANs, site-to-site VPNs, and resilient API pipelines linking your CRM, ERP, accounting, and POS.',
    tier: 'Full Build',
    timeline: '3 days – 4 weeks',
    deliverables: ['Network Topology & Security', 'Cloud & On-Prem Hybrid Setup', 'CRM ↔ Accounting Webhooks', 'Uptime & Backup Architecture'],
    stack: ['AWS / Azure', 'WireGuard / VLAN', 'Docker', 'Xero / HubSpot APIs'],
  },
  {
    slug: 'ai-automation',
    num: '04',
    title: 'AI & Business Automation',
    short: 'Workflow automation, document extraction & AI assistants with human QA.',
    description:
      'Eliminate repetitive admin with smart intake triage, invoice/prescription OCR pipelines, and internal knowledge search backed by strict human verification.',
    tier: 'Quick Task',
    timeline: '3–14 days',
    deliverables: ['Automated Intake & Triage', 'OCR & Data Extraction', 'AI Knowledge Assistants', 'Audit & Human Review Loops'],
    stack: ['TypeScript', 'OpenAI / Gemini', 'Webhooks', 'n8n / Workers'],
  },
  {
    slug: 'it-consulting',
    num: '05',
    title: 'IT & Technology Consulting',
    short: 'A-to-Z architecture audits, build-vs-buy strategy & fixed-scope roadmaps.',
    description:
      'Clear, jargon-free technical leadership for founders and SMBs across Australia and globally—turning messy requirements into fixed-price execution plans.',
    tier: 'Quick Task',
    timeline: '1–5 days',
    deliverables: ['Stack & Security Audit', 'Fixed-Price SOW Scoping', 'Vendor & Cost Rationalisation', 'CTO-on-Demand Advisory'],
    stack: ['Architecture', 'APP Privacy', 'ISO-Aligned QA', 'SOW Governance'],
  },
  {
    slug: 'remote-managed',
    num: '06',
    title: 'Remote Tasks & Managed Services',
    short: 'Rapid small tasks, Fiverr/Upwork sprints, bug fixes & monthly SLA care.',
    description:
      'Need a same-day fix, API patch, DNS/network troubleshoot, or ongoing monthly engineering partner? Book single remote tasks or a dedicated monthly retainer.',
    tier: 'Retainer',
    timeline: '24 hrs – Ongoing',
    deliverables: ['24–48h Rapid Task Sprints', 'Security & Dependency Patching', '24/7 Uptime Monitoring', 'Priority Feature Iteration'],
    stack: ['Git / CI/CD', 'Cloudflare', 'Remote Support', 'SLA Monitoring'],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'boutique-retail',
    name: 'Boutique & Retail Stores',
    icon: 'storefront',
    summary: 'Editorial branding, lookbooks, fast storefronts & real-time POS stock sync.',
    focus: 'Conversion-first storefronts with custom branding and multi-channel stock.',
    outcomes: ['Custom visual identity & product storytelling', 'Instant mobile checkout & click-and-collect', 'Unified online + in-store inventory'],
  },
  {
    slug: 'pharmacy-healthcare',
    name: 'Pharmacy & Healthcare',
    icon: 'health_and_safety',
    summary: 'Patient intake, script refills, dispensary ERP links & APP-compliant portals.',
    focus: 'Accessible, privacy-first patient experiences built for Australian standards.',
    outcomes: ['Online repeat-prescription & telehealth booking', 'Dispensing & supplier stock integration', 'Australian Privacy Principles (APP) alignment'],
  },
  {
    slug: 'ecommerce-brands',
    name: 'Global E-Commerce',
    icon: 'shopping_bag',
    summary: 'Multi-currency checkouts, subscription flows & warehouse automation.',
    focus: 'High-throughput storefronts built to scale internationally.',
    outcomes: ['AUD / USD / GBP multi-currency pricing', 'Automated shipping & 3PL webhook sync', 'Sub-second page transitions'],
  },
  {
    slug: 'logistics-erp',
    name: 'ERP, Warehousing & Networks',
    icon: 'local_shipping',
    summary: 'Custom ERP modules, dispatch tracking, barcode workflows & site networking.',
    focus: 'End-to-end operational visibility from warehouse floor to finance.',
    outcomes: ['Custom ERP & purchase-order workflows', 'Reliable multi-site VPN & LAN infrastructure', 'Live dispatch & fleet telemetry'],
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    icon: 'account_balance',
    summary: 'Client portals, automated onboarding, e-signatures & billing sync.',
    focus: 'Streamline advisory workflows and eliminate manual client chasing.',
    outcomes: ['Branded client document vaults', 'Automated Xero / Stripe invoicing', 'Milestone visibility dashboards'],
  },
  {
    slug: 'hospitality',
    name: 'Hospitality & Venues',
    icon: 'restaurant',
    summary: 'Direct table/room booking, QR ordering, POS links & guest CRM.',
    focus: 'Commission-free direct bookings and smooth venue Wi-Fi/POS networks.',
    outcomes: ['Direct reservation & deposit engine', 'Segmented venue & guest Wi-Fi setup', 'Automated post-visit review flows'],
  },
  {
    slug: 'real-estate',
    name: 'Real Estate & Property',
    icon: 'apartment',
    summary: 'Listing portals, CRM lead routing, inspection scheduling & analytics.',
    focus: 'Fast property search portals integrated with agency CRMs.',
    outcomes: ['Interactive map & filter portals', 'Instant buyer/tenant lead routing', 'Automated vendor campaign reports'],
  },
  {
    slug: 'startups',
    name: 'Startups & SaaS Founders',
    icon: 'rocket_launch',
    summary: 'Rapid MVPs, clean React architectures & remote engineering velocity.',
    focus: 'Ship production-grade MVPs fast without technical debt.',
    outcomes: ['2–4 week MVP launch sprints', 'Modular TypeScript & API foundations', 'Fiverr / Upwork / Direct seamless handoff'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'advisory-portal',
    title: 'Advisory Client Operations Portal',
    category: 'ERP & Software',
    badge: 'Demonstration',
    summary: 'Centralised document intake, milestone tracking, and automated Xero billing sync for multi-office consulting teams.',
    metrics: ['68% faster client onboarding', 'Zero missed invoice milestones', 'Role-based APP security'],
    stack: ['React 19', 'TypeScript', 'PostgreSQL', 'Xero API'],
    architecture: ['SSO & granular client permissions', 'Automated document checklist engine', 'Audit-logged milestone approvals'],
  },
  {
    id: 'crm-accounting-sync',
    title: 'CRM-to-Accounting Sync Pipeline',
    category: 'Automation',
    badge: 'Demonstration',
    summary: 'Event-driven webhook pipeline reconciling deals, tax codes, and customer invoices in real time.',
    image: '/images/work-automation.jpg',
    metrics: ['14 hrs/week admin saved', '<400ms webhook sync latency', 'Idempotent retry queue'],
    stack: ['Node.js', 'Webhooks', 'HubSpot', 'Xero / Stripe'],
    architecture: ['Signed webhook ingestion & deduping', 'GST/tax-code mapping layer', 'Slack/email exception alerts'],
  },
  {
    id: 'boutique-storefront',
    title: 'Atelier Boutique Storefront & Brand System',
    category: 'Boutique & Pharmacy',
    badge: 'Demonstration',
    summary: 'Bespoke fashion boutique brand identity, lookbook editorial UI, and live POS inventory synchronisation.',
    metrics: ['99 Lighthouse Performance', '+42% mobile checkout completion', 'Real-time store & web stock'],
    stack: ['React', 'Tailwind CSS', 'Shopify Storefront API', 'Cloudflare'],
    architecture: ['Edge-cached product catalog', 'Unified POS + online stock lock', 'Custom typography & brand tokens'],
  },
  {
    id: 'pharmacy-connect',
    title: 'Community Pharmacy Portal & Dispensary Sync',
    category: 'Boutique & Pharmacy',
    badge: 'Demonstration',
    summary: 'Accessible online repeat-script refills, vaccination booking, and supplier stock alerts tailored for Australian pharmacies.',
    metrics: ['WCAG AA accessible UI', 'APP-aligned data handling', '3x faster refill intake'],
    stack: ['React', 'TypeScript', 'Encrypted Intake', 'SMS Gateway'],
    architecture: ['Zero-retention PII routing', 'Automated patient SMS ready-alerts', 'Supplier reorder threshold triggers'],
  },
  {
    id: 'retail-erp-network',
    title: 'Multi-Site Retail ERP & Secure Network Mesh',
    category: 'Networks & Cloud',
    badge: 'Demonstration',
    summary: 'Custom warehouse ERP paired with VLAN segmentation and WireGuard site-to-site VPNs across 6 regional branches.',
    metrics: ['99.98% branch uptime', 'Isolated POS & guest VLANs', 'Live stock transfers'],
    stack: ['WireGuard VPN', 'VLAN / Ubiquiti', 'React ERP', 'Docker'],
    architecture: ['Encrypted inter-branch mesh', 'Failover LTE WAN routing', 'Centralised barcode stock ledger'],
  },
  {
    id: 'global-ecommerce-hub',
    title: 'Global Multi-Currency E-Commerce Engine',
    category: 'E-Commerce',
    badge: 'Demonstration',
    summary: 'High-speed international storefront supporting AUD, USD, and EUR with automated 3PL fulfilment routing.',
    metrics: ['Sub-second route transitions', '3 regional 3PL integrations', 'Automated customs manifests'],
    stack: ['React Router v8', 'Stripe', 'Edge CDN', 'REST APIs'],
    architecture: ['Geo-aware currency & tax switching', 'Split-order 3PL routing', 'Automated tracking notifications'],
  },
];

export const PROCESS_STAGES = [
  { num: '01', title: 'Discover', summary: 'Audit goals, bottlenecks, existing software/networks, and quick-win tasks.', output: 'System & Goal Brief' },
  { num: '02', title: 'Strategise', summary: 'Lock architecture, fixed-price scope or sprint cadence, and clear milestones.', output: 'Written SOW & Roadmap' },
  { num: '03', title: 'Build', summary: 'AI-accelerated engineering paired with senior human code review and QA.', output: 'Staged Live Previews' },
  { num: '04', title: 'Implement', summary: 'Zero-downtime deployment, network cutover, and team workflow integration.', output: 'Production Launch' },
  { num: '05', title: 'Support', summary: 'Continuous monitoring, rapid remote tasks, security updates, and scaling.', output: 'Ongoing SLA & Iteration' },
];

export const FAQS = [
  {
    q: 'Do you handle both small remote tasks and full end-to-end builds?',
    a: 'Yes. Whether you need a 2-hour urgent fix, a branding/storefront refresh, or a full custom ERP and multi-site network rollout, we offer rapid task sprints alongside fixed-price full projects.',
  },
  {
    q: 'Can we hire Lumeris IT via Fiverr, Upwork, or directly via lumerisit.com.au?',
    a: 'Both. Many global clients first engage us for focused milestones on Fiverr or Upwork and then transition to direct Australian SOW contracts or monthly retainers via lumerisit.com.au.',
  },
  {
    q: 'Do you build industry-specific platforms like boutique or pharmacy websites?',
    a: 'Yes. We design tailored storefronts and operational tools for boutique retail (lookbooks, branding, POS sync) and pharmacies (repeat-script intake, booking, APP-aligned privacy).',
  },
  {
    q: 'What are typical timelines and pricing models?',
    a: 'Small remote tasks ship in 24–72 hours. Company websites and automations typically launch in 1–4 weeks, while custom ERP or network projects follow fixed milestone schedules agreed upfront.',
  },
  {
    q: 'How do you combine AI speed with senior engineering quality?',
    a: 'AI accelerates scaffolding, testing, and automation workflows, while senior engineers personally own architecture, security, network integrity, QA, and every client conversation.',
  },
];
