export type EngagementType =
  | 'Focused Remote Task'
  | 'End-to-End Build'
  | 'Advisory & Audit'
  | 'Ongoing Partnership';

export type ArtVariant =
  | 'web'
  | 'erp'
  | 'networks'
  | 'automation'
  | 'consulting'
  | 'managed'
  | 'business'
  | 'founders'
  | 'boutique'
  | 'pharmacy';

export interface ServiceItem {
  slug: string;
  num: string;
  title: string;
  short: string;
  description: string;
  engagement: EngagementType;
  art: ArtVariant;
  deliverables: string[];
  stack: string[];
}

export interface IndustryItem {
  slug: string;
  name: string;
  summary: string;
  focus: string;
  art: ArtVariant;
  outcomes: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Boutique & Retail' | 'Pharmacy & Healthcare' | 'E-Commerce' | 'ERP & Software' | 'Networks & Cloud' | 'Automation';
  status: 'Demonstration Project';
  summary: string;
  challenge: string;
  solution: string;
  features: string[];
  stack: string[];
  image?: string;
  art: ArtVariant;
}

export const BRAND = {
  name: 'Lumeris IT',
  domain: 'lumerisit.com.au',
  email: 'hello@lumerisit.com.au',
  tagline: 'Technology with a human perspective.',
  subTagline: 'Human-led. AI-powered. Built around your business.',
  channels: ['Direct (lumerisit.com.au)', 'Fiverr', 'Upwork'],
};

export const AUDIENCE_PATHWAYS = [
  {
    id: 'businesses',
    eyebrow: 'For Organisations & Teams',
    title: 'Businesses',
    description:
      'For established companies, SMEs, retail stores, pharmacies, and professional services modernising operations, unifying inventory, or scaling digital architecture.',
    highlights: ['Custom ERP & internal portals', 'Multi-channel retail & POS sync', 'Network, cloud & API governance'],
    cta: 'Explore Business Solutions',
    to: '/contact?audience=Business',
    image: '/images/hero.jpg',
    art: 'business' as ArtVariant,
  },
  {
    id: 'individuals',
    eyebrow: 'For Builders & Creators',
    title: 'Individuals & Founders',
    description:
      'For entrepreneurs, boutique owners, creators, and startup founders turning an ambitious concept into a fast, credible digital product or personal web presence.',
    highlights: ['Focused MVP & product sprints', 'Boutique brand & storefront launches', 'Rapid remote engineering tasks'],
    cta: 'Start a Founder Brief',
    to: '/contact?audience=Founder',
    image: '/images/global.jpg',
    art: 'founders' as ArtVariant,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'web-ecommerce',
    num: '01',
    title: 'Web Development & E-Commerce',
    short: 'Editorial brand websites, boutique stores, pharmacy portals, and fast e-commerce built for clarity and conversion.',
    description:
      'We design and engineer responsive websites, curated boutique retail storefronts, and accessible service portals tailored to how your customers actually browse and buy.',
    engagement: 'End-to-End Build',
    art: 'web',
    deliverables: ['Brand-aligned responsive UI', 'Shopify & custom storefronts', 'Accessible checkout & booking flows', 'Technical SEO & Core Web Vitals'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Shopify / Stripe'],
  },
  {
    slug: 'custom-software-erp',
    num: '02',
    title: 'Custom Software & ERP',
    short: 'Bespoke ERP systems, operational dashboards, client portals, and legacy software modernisation.',
    description:
      'Software shaped around your commercial workflow rather than forcing your team into rigid spreadsheets—covering inventory, purchasing, invoicing, and role-based portals.',
    engagement: 'End-to-End Build',
    art: 'erp',
    deliverables: ['Modular ERP & inventory ledgers', 'Role-based staff & client portals', 'Billing & supplier workflows', 'Structured reporting dashboards'],
    stack: ['React', 'Node.js', 'PostgreSQL', 'REST / GraphQL'],
  },
  {
    slug: 'networks-cloud',
    num: '03',
    title: 'Networks, Cloud & Integration',
    short: 'Office and cloud network architecture, VPNs, VLAN segmentation, and resilient system integrations.',
    description:
      'Connect your CRM, accounting, inventory, and branch infrastructure through reliable APIs, webhooks, and cleanly segmented wired/wireless or cloud networks.',
    engagement: 'Advisory & Audit',
    art: 'networks',
    deliverables: ['Site & branch network topology', 'Site-to-site VPN & VLAN segmentation', 'CRM-to-accounting API sync', 'Cloud migration & backup posture'],
    stack: ['AWS / Azure', 'WireGuard / VLAN', 'Docker', 'Xero / HubSpot APIs'],
  },
  {
    slug: 'ai-automation',
    num: '04',
    title: 'AI & Business Automation',
    short: 'Practical workflow automation, document extraction, and AI-assisted knowledge systems with human review.',
    description:
      'Reduce repetitive manual handoffs using structured intake workflows, document parsing, and AI-assisted search—always governed by human verification.',
    engagement: 'Focused Remote Task',
    art: 'automation',
    deliverables: ['Automated intake & triage routing', 'Structured document extraction', 'Internal knowledge search', 'Human-in-the-loop QA checkpoints'],
    stack: ['TypeScript', 'LLM APIs', 'Webhooks', 'Workflow Workers'],
  },
  {
    slug: 'it-consulting',
    num: '05',
    title: 'IT & Technology Consulting',
    short: 'Architecture audits, build-vs-buy assessments, clear scoping, and practical digital roadmaps.',
    description:
      'Plain-spoken technical leadership for Australian and international teams—evaluating existing stacks, clarifying scope, and aligning engineering choices with commercial priorities.',
    engagement: 'Advisory & Audit',
    art: 'consulting',
    deliverables: ['Technology & security audit', 'Written SOW & milestone scoping', 'Build-vs-buy vendor review', 'Fractional technical advisory'],
    stack: ['Systems Architecture', 'APP Privacy Alignment', 'SOW Governance', 'Roadmapping'],
  },
  {
    slug: 'remote-managed',
    num: '06',
    title: 'Remote Tasks & Managed Services',
    short: 'Responsive remote engineering tasks, Fiverr & Upwork milestones, and ongoing care retainers.',
    description:
      'From targeted remote tasks and urgent troubleshooting to recurring maintenance, security patching, and continuous product iteration after launch.',
    engagement: 'Ongoing Partnership',
    art: 'managed',
    deliverables: ['Targeted remote task execution', 'Fiverr & Upwork milestone delivery', 'Dependency & security maintenance', 'Continuous feature iteration'],
    stack: ['Git / CI/CD', 'Cloudflare / Vercel', 'Observability', 'Direct Support'],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'boutique-retail',
    name: 'Boutique & Retail',
    summary: 'Editorial storefronts, visual brand systems, and unified in-store POS & online stock.',
    focus: 'Cohesive digital experiences that preserve boutique craft while simplifying inventory across channels.',
    art: 'boutique',
    outcomes: ['Editorial lookbooks & storytelling layouts', 'Unified POS and online inventory sync', 'Clean mobile-first checkout'],
  },
  {
    slug: 'pharmacy-healthcare',
    name: 'Pharmacy & Healthcare',
    summary: 'Calm, accessible patient booking, repeat-script intake workflows, and privacy-first portals.',
    focus: 'Clear, accessible interfaces designed around patient clarity and Australian Privacy Principles.',
    art: 'pharmacy',
    outcomes: ['Accessible scheduling & intake forms', 'Repeat-request & notification workflows', 'Privacy-conscious data architecture'],
  },
  {
    slug: 'ecommerce',
    name: 'E-Commerce',
    summary: 'High-clarity product catalogs, multi-currency checkouts, and automated fulfilment syncing.',
    focus: 'Fast, maintainable storefronts connected cleanly to warehouse and accounting workflows.',
    art: 'web',
    outcomes: ['Multi-currency storefront architecture', 'Automated 3PL & courier webhooks', 'Performance-tuned asset delivery'],
  },
  {
    slug: 'logistics-erp',
    name: 'Logistics & ERP',
    summary: 'Custom ERP modules, warehouse tracking, supplier purchasing, and multi-site networks.',
    focus: 'Operational clarity from warehouse floor and branch connectivity through to finance.',
    art: 'erp',
    outcomes: ['Custom purchase-order & stock ledgers', 'Branch VPN & segmented POS networks', 'Dispatch status visibility'],
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    summary: 'Client portals, structured document intake, onboarding automation, and billing sync.',
    focus: 'Reduce administrative friction for legal, accounting, and advisory practices.',
    art: 'consulting',
    outcomes: ['Branded client document portals', 'Automated onboarding checklists', 'Accounting & invoicing integrations'],
  },
  {
    slug: 'hospitality',
    name: 'Hospitality',
    summary: 'Direct booking flows, venue Wi-Fi segmentation, POS links, and guest communications.',
    focus: 'Dependable front-of-house technology that supports guest hospitality without friction.',
    art: 'networks',
    outcomes: ['Commission-free direct bookings', 'Isolated guest & POS network zones', 'Automated guest follow-ups'],
  },
  {
    slug: 'real-estate',
    name: 'Real Estate',
    summary: 'Property listing portals, CRM lead routing, and inspection scheduling systems.',
    focus: 'Fast property discovery paired with clean agency CRM pipelines.',
    art: 'web',
    outcomes: ['Filterable property showcase portals', 'Automated enquiry & lead routing', 'Structured vendor reporting'],
  },
  {
    slug: 'startups-saas',
    name: 'Startups & SaaS',
    summary: 'Focused MVP builds, clean React/TypeScript foundations, and flexible remote collaboration.',
    focus: 'Move from validated concept to maintainable production architecture without bloat.',
    art: 'founders',
    outcomes: ['Modular React & API foundations', 'Iterative milestone delivery', 'Clean codebase handoff'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'advisory-portal',
    title: 'Advisory Client Operations Portal',
    category: 'ERP & Software',
    status: 'Demonstration Project',
    summary: 'Conceptual client operations portal unifying document intake, milestone tracking, and accounting workflows.',
    challenge: 'Consulting teams often lose time chasing client files across email threads and disconnected spreadsheets.',
    solution: 'A centralised portal organising onboarding checklists, role-based document uploads, and milestone status visibility.',
    features: ['Granular client & team permissions', 'Structured document intake checklists', 'Milestone approval audit trail'],
    stack: ['React', 'TypeScript', 'PostgreSQL', 'Xero API'],
    art: 'erp',
  },
  {
    id: 'crm-accounting-sync',
    title: 'CRM-to-Accounting Sync Pipeline',
    category: 'Automation',
    status: 'Demonstration Project',
    summary: 'Conceptual event-driven integration bridging deal pipelines with automated invoice preparation.',
    challenge: 'Manual re-entry between CRM deals and accounting ledgers introduces invoice delays and tax-code mismatches.',
    solution: 'An idempotent webhook pipeline mapping customer records, line items, and tax rules with human exception review.',
    features: ['Signed webhook ingestion & deduplication', 'Tax-code mapping validation', 'Exception alerting for human review'],
    stack: ['Node.js', 'Webhooks', 'HubSpot API', 'Xero / Stripe'],
    image: '/images/work-automation.jpg',
    art: 'automation',
  },
  {
    id: 'boutique-storefront',
    title: 'Atelier Boutique Storefront & Stock Sync',
    category: 'Boutique & Retail',
    status: 'Demonstration Project',
    summary: 'Conceptual luxury retail storefront pairing editorial lookbook layouts with unified POS stock visibility.',
    challenge: 'Independent boutiques need editorial storytelling online without overselling limited in-store inventory.',
    solution: 'A responsive storefront paired with real-time stock reservation between physical POS and online checkout.',
    features: ['Editorial lookbook & product grid', 'Click-and-collect stock locking', 'Streamlined mobile checkout'],
    stack: ['React', 'Tailwind CSS', 'Shopify Storefront API', 'Cloudflare'],
    art: 'boutique',
  },
  {
    id: 'pharmacy-portal',
    title: 'Community Pharmacy Intake & Booking Portal',
    category: 'Pharmacy & Healthcare',
    status: 'Demonstration Project',
    summary: 'Conceptual accessible web portal for repeat-request intake, vaccination booking, and privacy-conscious routing.',
    challenge: 'Local pharmacies need straightforward digital intake for patients of all ages without exposing sensitive data.',
    solution: 'An accessible, high-contrast booking and refill-request flow built around minimal data retention principles.',
    features: ['High-contrast accessible forms', 'Appointment slot management', 'Automated ready-for-collection SMS hooks'],
    stack: ['React', 'TypeScript', 'Encrypted Intake', 'SMS Gateway'],
    art: 'pharmacy',
  },
  {
    id: 'retail-erp-network',
    title: 'Multi-Site Retail ERP & Network Mesh',
    category: 'Networks & Cloud',
    status: 'Demonstration Project',
    summary: 'Conceptual multi-branch warehouse ledger paired with segmented VLANs and encrypted site-to-site VPNs.',
    challenge: 'Growing multi-site retailers face fragile branch connectivity and isolated stock counts across locations.',
    solution: 'Isolated guest/POS network zones linked via encrypted VPN tunnels to a shared web-based stock ledger.',
    features: ['POS & guest VLAN isolation', 'Encrypted inter-branch VPN mesh', 'Centralised transfer ledger'],
    stack: ['WireGuard VPN', 'VLAN Architecture', 'React ERP', 'Docker'],
    art: 'networks',
  },
  {
    id: 'global-ecommerce-hub',
    title: 'Multi-Region E-Commerce Architecture',
    category: 'E-Commerce',
    status: 'Demonstration Project',
    summary: 'Conceptual international storefront supporting regional currency presentation and 3PL fulfilment routing.',
    challenge: 'Cross-border stores struggle with inconsistent shipping rules, regional pricing, and slow asset delivery.',
    solution: 'An edge-cached storefront routing orders cleanly to regional fulfilment endpoints with transparent tracking.',
    features: ['Regional currency & tax formatting', 'Split-order 3PL routing', 'Automated dispatch notifications'],
    stack: ['React Router', 'Stripe', 'Edge CDN', 'REST APIs'],
    art: 'web',
  },
];

export const PROCESS_STAGES = [
  {
    num: '01',
    title: 'Discover',
    summary: 'We listen first—mapping your business objectives, operational bottlenecks, existing software, and constraints.',
    deliverable: 'Discovery Notes & Context Brief',
    experience: 'Calm, plain-spoken workshops with zero sales pressure.',
  },
  {
    num: '02',
    title: 'Strategise',
    summary: 'We define the simplest durable architecture, clear scope boundaries, and a transparent delivery plan.',
    deliverable: 'Written SOW & Technical Plan',
    experience: 'Clear milestones, responsibilities, and build-vs-buy clarity.',
  },
  {
    num: '03',
    title: 'Build',
    summary: 'AI-assisted engineering accelerates execution while senior engineers own architecture, security, and code review.',
    deliverable: 'Staged Preview Environments',
    experience: 'Regular async walkthroughs and live staging previews you can test.',
  },
  {
    num: '04',
    title: 'Implement',
    summary: 'Careful deployment, system integration, network cutover, and documentation tailored to your daily team.',
    deliverable: 'Production Release & Documentation',
    experience: 'Controlled launch with clean handover and team orientation.',
  },
  {
    num: '05',
    title: 'Support',
    summary: 'Ongoing monitoring, security updates, rapid remote tasks, and iterative improvements as your needs evolve.',
    deliverable: 'Maintenance & Evolution Rhythm',
    experience: 'Direct access to engineers who already know your system.',
  },
];

export const WORKING_PRINCIPLES = [
  {
    title: 'Honest Scope & Expectations',
    desc: 'We never inflate projections, invent metrics, or promise unrealistic timelines. Scope is documented in plain English before work begins.',
  },
  {
    title: 'Senior Human Accountability',
    desc: 'AI helps us move swiftly, while experienced engineers own architectural judgement, security, testing, and client communication.',
  },
  {
    title: 'Australian Privacy Alignment',
    desc: 'Systems are designed with Australian Privacy Principles (APPs), least-privilege access, and clean code ownership transfer in mind.',
  },
  {
    title: 'Remote-First Reliability',
    desc: 'Structured async documentation paired with AEST/AWST and international scheduling overlap—available directly or via Fiverr and Upwork.',
  },
];

export const FAQS = [
  {
    q: 'Do you work on both small remote tasks and full end-to-end systems?',
    a: 'Yes. We support targeted remote tasks, troubleshooting, and storefront updates alongside full website, e-commerce, custom ERP, and network architecture builds.',
  },
  {
    q: 'Can we engage Lumeris IT directly or through Fiverr and Upwork?',
    a: 'Either works seamlessly. International and local clients frequently start with a focused milestone on Fiverr or Upwork or engage us directly through lumerisit.com.au.',
  },
  {
    q: 'Do you build solutions for specific verticals like boutiques or pharmacies?',
    a: 'Yes. We tailor digital architecture to sector needs—such as editorial storefronts and POS stock sync for boutiques, or accessible intake and privacy-conscious booking for pharmacies.',
  },
  {
    q: 'How are demonstration projects presented on this site?',
    a: 'All portfolio showcases currently labelled Demonstration Project illustrate our architecture and design approach. We clearly distinguish conceptual demonstrations from verified client engagements.',
  },
  {
    q: 'How do you combine AI with human engineering?',
    a: 'AI accelerates prototyping, automation pipelines, and repetitive scaffolding, while human engineers personally design the architecture, verify security, and conduct quality assurance.',
  },
];
