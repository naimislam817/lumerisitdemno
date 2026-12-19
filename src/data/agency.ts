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

export type ProjectStatus = 'Live Completed Project' | 'Demonstration Project';

export interface ServiceItem {
  slug: string;
  num: string;
  title: string;
  bestFor: 'Businesses' | 'Founders & Individuals' | 'Businesses & Founders';
  short: string;
  description: string;
  scenario: string;
  engagement: EngagementType;
  art: ArtVariant;
  image: string;
  imageAlt: string;
  objectPosition: string;
  visualStatus: 'Conceptual Visual';
  liveReferences?: { label: string; url: string }[];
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
  industry: string;
  category:
    | 'Boutique & Retail'
    | 'Pharmacy & Healthcare'
    | 'E-Commerce'
    | 'ERP & Software'
    | 'Networks & Cloud'
    | 'Automation'
    | 'Web Platform';
  status: ProjectStatus;
  summary: string;
  challenge: string;
  solution: string;
  features: string[];
  stack: string[];
  liveUrl?: string;
  image?: string;
  art: ArtVariant;
}

export const BRAND = {
  name: 'Lumeris IT',
  domain: 'lumerisit.com.au',
  email: 'hello@lumerisit.com.au',
  positioning: 'A human-centred technology and digital product studio.',
  promise: 'Technology that makes business simpler.',
  tagline: 'Good technology should make business feel simpler.',
  subTagline: 'Human-led · AI-powered · Built around your business.',
  channels: ['Direct (lumerisit.com.au)', 'Fiverr', 'Upwork'],
};

export const AUDIENCE_PATHWAYS = [
  {
    id: 'businesses',
    eyebrow: 'For Established Teams & Operators',
    title: 'Businesses',
    description:
      'Running a retail store, pharmacy, warehouse, or advisory firm already fills your week. We connect your storefront, stock, billing, and networks so day-to-day tools stay out of your way.',
    highlights: [
      'Custom software and ERPs shaped around your team’s workflow',
      'Online storefronts kept aligned with physical counter stock',
      'Reliable branch Wi-Fi, VPNs, and accounting integrations',
    ],
    cta: 'Talk Through Your Setup',
    to: '/contact?audience=Business',
    image: '/images/pathways/businesses.jpg',
    art: 'business' as ArtVariant,
  },
  {
    id: 'individuals',
    eyebrow: 'For Founders, Creators & Solo Builders',
    title: 'Individuals & Founders',
    description:
      'Whether you are launching your first storefront, shaping a software MVP, or unblocking a stubborn technical task, you work directly with the engineers writing and shipping the code.',
    highlights: [
      'Focused product builds and clear launch websites',
      'Honest advice on what to build now versus later',
      'Remote task sprints via direct brief, Fiverr, or Upwork',
    ],
    cta: 'Share What You’re Building',
    to: '/contact?audience=Founder',
    image: '/images/pathways/individuals-founders.jpg',
    art: 'founders' as ArtVariant,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'web-ecommerce',
    num: '01',
    title: 'Web Development & E-Commerce',
    bestFor: 'Businesses & Founders',
    short: 'Clear, responsive websites, boutique storefronts, and booking portals built for everyday customers.',
    description:
      'Your site should feel calm, clear, and effortless to buy from or book through. From independent retail storefronts to custom service websites, we build fast pages your team can actually maintain.',
    scenario: 'A retail owner tired of apologising when an item sells in-store and online at the same time.',
    engagement: 'End-to-End Build',
    art: 'web',
    image: '/images/lumeris-services/01-web-development-ecommerce.jpg',
    imageAlt: 'Conceptual studio visual of a minimalist e-commerce storefront displayed on a laptop',
    objectPosition: 'object-[55%_42%]',
    visualStatus: 'Conceptual Visual',
    liveReferences: [
      { label: 'Link My Ride', url: 'https://link-my-ride-izsh.vercel.app/' },
      { label: 'Connecting Dots', url: 'https://connectingdots.dev/' },
    ],
    deliverables: ['Custom responsive web design', 'Shopify & bespoke storefronts', 'Booking & checkout flows', 'Speed & technical SEO clean-up'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Shopify / Stripe'],
  },
  {
    slug: 'custom-software-erp',
    num: '02',
    title: 'Custom Software & ERP',
    bestFor: 'Businesses',
    short: 'Replace fragile spreadsheets with internal portals, inventory tools, and modular ERP systems.',
    description:
      'Many growing teams end up stitching spreadsheets together just to track stock, supplier orders, and invoices. We build straightforward web software shaped around the way your staff already work.',
    scenario: 'A warehouse manager reconciling stock across three tabs every Friday afternoon.',
    engagement: 'End-to-End Build',
    art: 'erp',
    image: '/images/lumeris-services/02-custom-software-erp.jpg',
    imageAlt: 'Conceptual studio visual of an operations and analytics dashboard on a desktop monitor',
    objectPosition: 'object-[50%_45%]',
    visualStatus: 'Conceptual Visual',
    deliverables: ['Inventory & supplier order systems', 'Staff & client portals', 'Invoicing & approval workflows', 'Clean reporting views'],
    stack: ['React', 'Node.js', 'PostgreSQL', 'REST / GraphQL'],
  },
  {
    slug: 'networks-cloud',
    num: '03',
    title: 'Networks, Cloud & Integration',
    bestFor: 'Businesses',
    short: 'Keep branches connected, isolate POS networks from guest Wi-Fi, and sync apps cleanly.',
    description:
      'Dependable infrastructure fades into the background—payment terminals stay steady on Saturday morning, offices connect securely over VPN, and CRM deals flow straight into accounting.',
    scenario: 'A multi-site business whose till network slows down whenever guests stream video.',
    engagement: 'Advisory & Audit',
    art: 'networks',
    image: '/images/lumeris-services/03-networks-cloud-integration.jpg',
    imageAlt: 'Conceptual studio visual of structured Ethernet cabling and network switching hardware',
    objectPosition: 'object-[50%_50%]',
    visualStatus: 'Conceptual Visual',
    deliverables: ['Branch & office network design', 'Encrypted site-to-site VPN & VLANs', 'CRM-to-accounting API sync', 'Cloud hosting & backup setup'],
    stack: ['AWS / Azure', 'WireGuard / VLAN', 'Docker', 'Xero / HubSpot APIs'],
  },
  {
    slug: 'ai-automation',
    num: '04',
    title: 'AI & Business Automation',
    bestFor: 'Businesses & Founders',
    short: 'Practical workflow automation for intake triage, supplier PDFs, and team search with human review.',
    description:
      'We apply automation where repetitive admin slows your morning down—routing enquiries, extracting supplier invoice lines, and surfacing internal notes—always keeping human review in charge.',
    scenario: 'An operations lead spending Mondays manually re-typing supplier PDFs into inventory.',
    engagement: 'Focused Remote Task',
    art: 'automation',
    image: '/images/lumeris-services/04-ai-business-automation.jpg',
    imageAlt: 'Conceptual studio visual of a node-based workflow automation interface on a laptop',
    objectPosition: 'object-[54%_42%]',
    visualStatus: 'Conceptual Visual',
    deliverables: ['Enquiry routing & intake helpers', 'Document & invoice extraction', 'Internal knowledge search', 'Human sign-off checkpoints'],
    stack: ['TypeScript', 'LLM APIs', 'Webhooks', 'Workflow Workers'],
  },
  {
    slug: 'it-consulting',
    num: '05',
    title: 'IT & Technology Consulting',
    bestFor: 'Businesses & Founders',
    short: 'Plain-spoken second opinions, stack audits, and honest build-vs-buy roadmaps.',
    description:
      'Sometimes the smartest technical advice is telling you not to build custom software yet. We audit your existing tools, security basics, and bottlenecks, then map realistic next steps.',
    scenario: 'A founder unsure whether to patch an aging platform or start fresh cleanly.',
    engagement: 'Advisory & Audit',
    art: 'consulting',
    image: '/images/lumeris-services/05-it-technology-consulting.jpg',
    imageAlt: 'Conceptual studio visual of cloud topology and database planning on a desktop monitor',
    objectPosition: 'object-[50%_40%]',
    visualStatus: 'Conceptual Visual',
    deliverables: ['Stack & subscription review', 'Clear written Statement of Work', 'Build-vs-buy assessment', 'Technical sounding board'],
    stack: ['Systems Architecture', 'Access Hygiene', 'SOW Governance', 'Roadmapping'],
  },
  {
    slug: 'remote-managed',
    num: '06',
    title: 'Remote Tasks & Managed Services',
    bestFor: 'Businesses & Founders',
    short: 'Targeted remote fixes, Fiverr and Upwork sprints, and steady monthly maintenance.',
    description:
      'Not every problem needs a multi-month contract. Many teams first engage us for a single urgent fix or integration task, then keep us on call for calm maintenance and ongoing iterations.',
    scenario: 'A business owner who needs a broken checkout webhook fixed before Monday trade.',
    engagement: 'Ongoing Partnership',
    art: 'managed',
    image: '/images/lumeris-services/06-remote-managed-services.jpg',
    imageAlt: 'Conceptual studio visual of project boards and monitoring views across laptop and tablet',
    objectPosition: 'object-[50%_45%]',
    visualStatus: 'Conceptual Visual',
    deliverables: ['Targeted remote task fixes', 'Fiverr & Upwork milestone sprints', 'Updates, backups & security care', 'Iterative feature additions'],
    stack: ['Git / CI/CD', 'Cloudflare / Vercel', 'Monitoring', 'Direct Support'],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'boutique-retail',
    name: 'Boutique & Retail',
    summary: 'Storefronts that preserve the feel of your physical shop while keeping counter and online stock aligned.',
    focus: 'Independent retailers should never have to choose between warm visual storytelling and accurate inventory counts.',
    art: 'boutique',
    outcomes: ['Editorial lookbooks & product pages', 'POS and web inventory alignment', 'Simple click-and-collect flows'],
  },
  {
    slug: 'pharmacy-healthcare',
    name: 'Pharmacy & Healthcare',
    summary: 'Calm, readable booking and repeat-request workflows designed with patient clarity in mind.',
    focus: 'Patients of every age benefit from uncluttered forms, legible type, and respectful handling of personal information.',
    art: 'pharmacy',
    outcomes: ['Readable appointment & refill intake', 'SMS ready-for-pickup workflows', 'Minimised data collection paths'],
  },
  {
    slug: 'ecommerce',
    name: 'E-Commerce',
    summary: 'Fast product catalogues, clear checkouts, and reliable shipping and accounting connections.',
    focus: 'Removing friction from mobile checkout while keeping back-office orders tidy as volume grows.',
    art: 'web',
    outcomes: ['Multi-currency storefront setup', 'Fulfilment & courier webhook sync', 'Lightweight image & page delivery'],
  },
  {
    slug: 'logistics-erp',
    name: 'Logistics & ERP',
    summary: 'Warehouse stock ledgers, purchase orders, and branch networks that stay dependable under load.',
    focus: 'Giving floor staff, drivers, and accounts the same live operational picture without paper dockets.',
    art: 'erp',
    outcomes: ['Custom purchase & transfer ledgers', 'Branch VPN & segmented POS networks', 'Clear dispatch status screens'],
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    summary: 'Tidy client portals, document checklists, and automated invoicing for busy advisory practices.',
    focus: 'Less time chasing missing attachments by email, more time focused on client work.',
    art: 'consulting',
    outcomes: ['Private client document spaces', 'Structured onboarding checklists', 'Xero & Stripe billing connections'],
  },
  {
    slug: 'hospitality',
    name: 'Hospitality',
    summary: 'Direct reservation flows without heavy third-party commissions, backed by steady venue Wi-Fi.',
    focus: 'Keeping guest bookings direct and front-of-house systems reliable through peak service.',
    art: 'networks',
    outcomes: ['Direct reservation & deposit flows', 'Separate guest & POS Wi-Fi zones', 'Simple post-visit follow-ups'],
  },
  {
    slug: 'real-estate',
    name: 'Real Estate',
    summary: 'Fast property listings, clear inspection schedules, and enquiry routing straight into your CRM.',
    focus: 'Making property browsing effortless on a phone while keeping agent follow-up organised.',
    art: 'web',
    outcomes: ['Clean, filterable listing pages', 'Automated buyer & tenant routing', 'Clear campaign activity summaries'],
  },
  {
    slug: 'startups-saas',
    name: 'Startups & SaaS',
    summary: 'Focused first versions built in clean React and TypeScript so you can learn from real users early.',
    focus: 'Solid, readable code you can iterate on quickly or hand over cleanly as your team grows.',
    art: 'founders',
    outcomes: ['Focused MVP builds', 'Readable TypeScript codebases', 'Flexible milestone collaboration'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'link-my-ride',
    title: 'Link My Ride',
    industry: 'Automotive E-Commerce',
    category: 'E-Commerce',
    status: 'Live Completed Project',
    summary: 'Live e-commerce storefront for motorcycle communicators, dashcams, and automotive accessories.',
    challenge: 'Specialty automotive riders need clear product specifications, compatibility clarity, and a fast mobile buying flow.',
    solution: 'Built a responsive product storefront focused on clean category discovery, structured accessory listings, and mobile performance.',
    features: ['Category-based accessory storefront', 'Mobile-first product browsing', 'Fast edge deployment on Vercel'],
    stack: ['React', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://link-my-ride-izsh.vercel.app/',
    art: 'web',
  },
  {
    id: 'connecting-dots',
    title: 'Connecting Dots',
    industry: 'Digital Platform & Web',
    category: 'Web Platform',
    status: 'Live Completed Project',
    summary: 'Live web application published on connectingdots.dev with clean visual hierarchy and modern front-end delivery.',
    challenge: 'Present a focused web experience with minimal load overhead and straightforward navigation.',
    solution: 'Engineered a lightweight, responsive web platform built for fast page rendering and clean typography.',
    features: ['Lightweight responsive frontend', 'Clean navigation architecture', 'Production web deployment'],
    stack: ['Modern Web', 'TypeScript', 'Edge Hosting'],
    liveUrl: 'https://connectingdots.dev/',
    art: 'consulting',
  },
  {
    id: 'syntrix-it',
    title: 'Syntrix IT',
    industry: 'Small Business Technology Studio',
    category: 'Web Platform',
    status: 'Live Completed Project',
    summary: 'Live studio site for full-stack websites, mobile apps, and digital services for small businesses.',
    challenge: 'Communicate technical services, clean code standards, and honest pricing clearly to small-business buyers.',
    solution: 'Designed and launched a fast, approachable digital agency presence built around clear service explanations.',
    features: ['Service architecture overview', 'Small-business focused messaging', 'Direct enquiry pathway'],
    stack: ['React', 'Tailwind CSS', 'Production Hosting'],
    liveUrl: 'https://www.syntrixit.com/',
    art: 'web',
  },
  {
    id: 'crm-accounting-sync',
    title: 'CRM-to-Accounting Sync Pipeline',
    industry: 'Operations & Automation',
    category: 'Automation',
    status: 'Demonstration Project',
    summary: 'Conceptual event-driven bridge turning won CRM deals into accurate draft invoices with human review.',
    challenge: 'When sales marks a deal won in the CRM, staff often re-type customer details and tax codes into accounting manually.',
    solution: 'An idempotent webhook listener that validates fields, prepares draft invoices, and flags edge cases for human sign-off.',
    features: ['Signed webhook intake with retry safety', 'GST and line-item validation checks', 'Human alert when a record needs review'],
    stack: ['Node.js', 'Webhooks', 'HubSpot API', 'Xero / Stripe'],
    image: '/images/work-automation.jpg',
    art: 'automation',
  },
  {
    id: 'boutique-storefront',
    title: 'Atelier Boutique Storefront & Stock Sync',
    industry: 'Boutique & Retail',
    category: 'Boutique & Retail',
    status: 'Demonstration Project',
    summary: 'Conceptual online boutique pairing editorial layouts with live counter stock alignment.',
    challenge: 'A boutique owner shouldn’t have to apologise to an online buyer because the last item sold at the front counter.',
    solution: 'An unhurried online store designed to sync stock counts with physical POS tills and support click-and-collect.',
    features: ['Editorial lookbook and product pages', 'Shared POS and web inventory lock', 'Streamlined mobile checkout'],
    stack: ['React', 'Tailwind CSS', 'Shopify Storefront API', 'Cloudflare'],
    art: 'boutique',
  },
  {
    id: 'pharmacy-portal',
    title: 'Community Pharmacy Intake & Booking Portal',
    industry: 'Pharmacy & Healthcare',
    category: 'Pharmacy & Healthcare',
    status: 'Demonstration Project',
    summary: 'Conceptual accessible portal helping regular patients request repeat pickups and book appointments cleanly.',
    challenge: 'Patients renewing repeat scripts shouldn’t have to navigate cluttered forms or repeat details at the counter.',
    solution: 'High-contrast, large-type booking and refill-request forms built around minimal data retention and plain-language updates.',
    features: ['Large-type accessible form steps', 'Appointment & consult scheduling', 'Collection status notification hooks'],
    stack: ['React', 'TypeScript', 'Encrypted Intake', 'SMS Gateway'],
    art: 'pharmacy',
  },
  {
    id: 'retail-erp-network',
    title: 'Multi-Site Retail ERP & Network Mesh',
    industry: 'Logistics & ERP',
    category: 'Networks & Cloud',
    status: 'Demonstration Project',
    summary: 'Conceptual architecture connecting regional branches with isolated POS Wi-Fi, VPN links, and one stock ledger.',
    challenge: 'Growing across branches often brings fragile connectivity, guest traffic crowding till Wi-Fi, and mismatched stock.',
    solution: 'Separated POS and guest VLANs connected over encrypted site-to-site VPNs back to one shared web stock ledger.',
    features: ['Separate POS and guest network zones', 'Encrypted inter-branch VPN tunnels', 'Centralised inter-store transfer ledger'],
    stack: ['WireGuard VPN', 'VLAN Architecture', 'React ERP', 'Docker'],
    art: 'networks',
  },
];

export const HUMAN_STORY_PILLARS = [
  {
    num: '01',
    title: 'Understanding Your Problem First',
    desc: 'Every engagement begins with how your business actually runs—your bottlenecks, staff routines, and customers—before any tool or framework is chosen.',
  },
  {
    num: '02',
    title: 'Direct Communication With Engineers',
    desc: 'You speak directly with the engineers scoping and building your work—in plain English, without account-manager relays or scripted support tickets.',
  },
  {
    num: '03',
    title: 'Agreed Scopes & Milestones',
    desc: 'Before build work begins, we agree in writing on deliverables, milestones, and what is in or out of scope so expectations stay clear on both sides.',
  },
  {
    num: '04',
    title: 'Responsible AI Usage',
    desc: 'We use AI to accelerate boilerplate, test coverage, and structured workflow helpers—never to bypass security, design judgement, or human code review.',
  },
  {
    num: '05',
    title: 'Human Quality & Security Review',
    desc: 'Every route, form, integration, and permission boundary is checked manually by an engineer prior to deployment.',
  },
  {
    num: '06',
    title: 'Clean Ownership & Handover',
    desc: 'Repositories, hosting, domains, and cloud accounts belong to you. We document how everything runs so you are never locked into a single vendor.',
  },
];

export const PROCESS_STAGES = [
  {
    num: '01',
    title: 'Discover',
    whatHappens: 'We listen to how your team works today, identify friction points, and review any existing site, software, or network.',
    clientContributes: 'Context on your goals, current tools, pain points, and decision priorities.',
    lumerisDelivers: 'Plain-English discovery summary and practical technical options.',
    stayInformed: 'A focused discovery call or structured async Q&A with the engineer leading your project.',
  },
  {
    num: '02',
    title: 'Strategise',
    whatHappens: 'We choose the simplest durable architecture, map integrations, and break delivery into testable milestones.',
    clientContributes: 'Feedback on milestone priorities, timing, and preferred engagement channel.',
    lumerisDelivers: 'Written Statement of Work, milestone list, and architecture outline.',
    stayInformed: 'Written scope review and clear sign-off before engineering begins.',
  },
  {
    num: '03',
    title: 'Build',
    whatHappens: 'We design and engineer in focused iterations, pairing AI-assisted velocity with human code and security review.',
    clientContributes: 'Testing staging previews and confirming edge cases as features appear.',
    lumerisDelivers: 'Clean TypeScript/React builds, API integrations, and live staging links.',
    stayInformed: 'Regular progress notes, short walkthroughs, and clickable preview URLs.',
  },
  {
    num: '04',
    title: 'Implement',
    whatHappens: 'We deploy to your production environment, configure DNS/networks, and verify real-world workflows end to end.',
    clientContributes: 'Final acceptance check and team availability for a brief handover session.',
    lumerisDelivers: 'Production release, repository handover, and practical runbook documentation.',
    stayInformed: 'Controlled launch checklist with real-time confirmation once live.',
  },
  {
    num: '05',
    title: 'Support',
    whatHappens: 'We monitor uptime, apply updates, handle follow-up remote tasks, and help evolve your system as needs shift.',
    clientContributes: 'New feature priorities, change requests, or periodic check-ins.',
    lumerisDelivers: 'Ongoing maintenance, security patching, and responsive task sprints.',
    stayInformed: 'Direct channel to the engineers who already know your codebase and setup.',
  },
];

export const TRUST_PILLARS = [
  {
    title: 'Clear Written Scopes',
    desc: 'Every task or project starts with an agreed written scope outlining deliverables, boundaries, and acceptance criteria.',
  },
  {
    title: 'Milestone-Based Delivery',
    desc: 'Work progresses in inspectable stages—whether directly or via Fiverr and Upwork milestones—so you see tangible progress early.',
  },
  {
    title: 'Human Accountability',
    desc: 'Senior engineering judgement governs architecture, error handling, and QA—never unattended automated code pushes.',
  },
  {
    title: 'Client Ownership of Code & Accounts',
    desc: 'Domains, hosting, cloud accounts, and source repositories stay registered under your name with clean handover.',
  },
  {
    title: 'Responsible Data Handling',
    desc: 'We collect only the minimum information needed for a workflow and avoid retaining sensitive credentials unnecessarily.',
  },
  {
    title: 'Documentation & Handover',
    desc: 'Readable setup notes and system diagrams accompany every build so your team or future developers can work comfortably.',
  },
  {
    title: 'Flexible Ongoing Support',
    desc: 'Engage us for a single afternoon remote task, a fixed build, or ongoing monthly care with no lock-in retainers.',
  },
];

export const FAQS = [
  {
    q: 'Will you take on a small remote fix, or only full builds?',
    a: 'Both. Many clients first reach out for a single afternoon fix, a broken webhook, or a storefront tweak—and later return when they are ready for a full platform or ERP build.',
  },
  {
    q: 'Can we hire Lumeris IT directly or through Fiverr and Upwork?',
    a: 'Whichever suits you best. You can initiate milestones via Fiverr or Upwork, or engage us directly through lumerisit.com.au.',
  },
  {
    q: 'Which projects on this site are live completed work versus demonstrations?',
    a: 'Every project card is explicitly badged. Live Completed Project entries (such as Link My Ride, Connecting Dots, and Syntrix IT) link to real public sites; Demonstration Project entries and Conceptual Visuals illustrate how we architect systems without claiming fake client outcomes.',
  },
  {
    q: 'How do you use AI responsibly in engineering?',
    a: 'We use AI to accelerate boilerplate, test scaffolding, and practical client automations, while human engineers personally design the architecture, review security boundaries, and test every edge case.',
  },
  {
    q: 'Who owns the source code and accounts when a project finishes?',
    a: 'You do. We build inside client-owned repositories and hosting accounts where possible, and provide clear handover documentation on launch.',
  },
];
