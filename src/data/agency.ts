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
    eyebrow: 'For Established Teams & Operators',
    title: 'Businesses',
    description:
      'Running a boutique, a busy pharmacy, a trade warehouse, or an advisory practice already takes everything you have. We step in to connect your storefront, stock, billing, and office networks so technology stops getting in the way of your week.',
    highlights: [
      'Software and ERPs shaped around how your staff actually work',
      'Online stores synced with physical counter inventory',
      'Dependable office Wi-Fi, VPNs, and accounting integrations',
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
      'Maybe you are launching a new shop, building your first software product, or simply need a dependable engineer to unblock a stubborn technical task without agency politics. You talk directly with the people writing the code.',
    highlights: [
      'Clear, fixed-scope product builds and launch sites',
      'Honest advice on what to build now versus later',
      'Quick remote tasks and troubleshooting via direct, Fiverr, or Upwork',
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
    short: 'Clear, fast websites, boutique storefronts, and pharmacy portals designed for real customers—not just design awards.',
    description:
      'Your website should feel like walking into your space on a good day: calm, clear, and easy to buy from or book with. Whether it is a local boutique store or a multi-region e-commerce shop, we build sites your team can actually manage.',
    scenario: 'A retail owner tired of apologising when an item sells in-store and online at the same time.',
    engagement: 'End-to-End Build',
    art: 'web',
    image: '/images/lumeris-services/01-web-development-ecommerce.jpg',
    imageAlt: 'Conceptual visual of a curated boutique e-commerce storefront displayed on a laptop',
    objectPosition: 'object-[55%_42%]',
    visualStatus: 'Conceptual Visual',
    liveReferences: [
      { label: 'Link My Ride', url: 'https://link-my-ride-izsh.vercel.app/' },
      { label: 'Connecting Dots', url: 'https://connectingdots.dev/' },
    ],
    deliverables: ['Custom responsive web design', 'Shopify & bespoke storefronts', 'Accessible booking & checkout flows', 'Speed & technical SEO clean-up'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Shopify / Stripe'],
  },
  {
    slug: 'custom-software-erp',
    num: '02',
    title: 'Custom Software & ERP',
    bestFor: 'Businesses',
    short: 'Replace fragile spreadsheets and workarounds with internal tools and ERPs built around your daily routine.',
    description:
      'Most growing businesses end up stitching five spreadsheets together just to track stock, supplier orders, and invoices. We build straightforward web software and modular ERPs that fit the way your team already works.',
    scenario: 'A warehouse manager reconciling stock across three tabs every Friday afternoon.',
    engagement: 'End-to-End Build',
    art: 'erp',
    image: '/images/lumeris-services/02-custom-software-erp.jpg',
    imageAlt: 'Conceptual visual of an operations and analytics dashboard on a studio monitor',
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
    short: 'Keep branches connected, separate guest Wi-Fi from POS tills, and stop copying data between apps by hand.',
    description:
      'Good infrastructure is invisible—card terminals stay online on Saturday morning, branch offices share files securely over VPN, and new orders flow straight from your CRM into Xero without manual re-typing.',
    scenario: 'A multi-site business whose till network slows down whenever guests stream video.',
    engagement: 'Advisory & Audit',
    art: 'networks',
    image: '/images/lumeris-services/03-networks-cloud-integration.jpg',
    imageAlt: 'Conceptual visual of structured Ethernet cabling and enterprise network switching hardware',
    objectPosition: 'object-[50%_50%]',
    visualStatus: 'Conceptual Visual',
    deliverables: ['Branch & office network design', 'Encrypted site-to-site VPN & VLANs', 'CRM-to-accounting API sync', 'Cloud hosting & backup posture'],
    stack: ['AWS / Azure', 'WireGuard / VLAN', 'Docker', 'Xero / HubSpot APIs'],
  },
  {
    slug: 'ai-automation',
    num: '04',
    title: 'AI & Business Automation',
    bestFor: 'Businesses & Founders',
    short: 'Practical automation for inbox triage, supplier PDFs, and team search—always with human review in the loop.',
    description:
      'We do not bolt AI onto everything for show. We look for the repetitive admin eating up two hours of your morning—like sorting enquiries or keying invoice lines—and build quiet automations that people verify.',
    scenario: 'An operations lead spending Mondays manually re-typing supplier PDFs into inventory.',
    engagement: 'Focused Remote Task',
    art: 'automation',
    image: '/images/lumeris-services/04-ai-business-automation.jpg',
    imageAlt: 'Conceptual visual of a connected node-based workflow automation interface on a laptop',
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
    short: 'Plain-spoken second opinions, stack audits, and honest advice on whether to buy off-the-shelf or build custom.',
    description:
      'Sometimes the best technical advice is telling you not to build custom software yet. We review your current subscriptions, security basics, and bottlenecks, then lay out a realistic plan in everyday English.',
    scenario: 'A founder unsure whether to patch an aging platform or start fresh cleanly.',
    engagement: 'Advisory & Audit',
    art: 'consulting',
    image: '/images/lumeris-services/05-it-technology-consulting.jpg',
    imageAlt: 'Conceptual visual of cloud topology and database architecture planning on a desktop display',
    objectPosition: 'object-[50%_40%]',
    visualStatus: 'Conceptual Visual',
    deliverables: ['Stack & subscription review', 'Clear written Statement of Work', 'Build-vs-buy assessment', 'Ongoing technical sounding board'],
    stack: ['Systems Architecture', 'APP Privacy Alignment', 'SOW Governance', 'Roadmapping'],
  },
  {
    slug: 'remote-managed',
    num: '06',
    title: 'Remote Tasks & Managed Services',
    bestFor: 'Businesses & Founders',
    short: 'Need a bug fixed this week, a quick integration, or steady hands watching your site? We handle small tasks too.',
    description:
      'Not everything needs a six-month contract. Many clients first meet us on Fiverr or Upwork for a single stubborn task, and stay with us for calm monthly maintenance and steady improvements.',
    scenario: 'A business owner who needs a broken checkout webhook fixed before Monday trade.',
    engagement: 'Ongoing Partnership',
    art: 'managed',
    image: '/images/lumeris-services/06-remote-managed-services.jpg',
    imageAlt: 'Conceptual visual of project boards and monitoring views across laptop and tablet screens',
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
    summary: 'Websites that carry the warmth of your physical shop while keeping counter and online stock in sync.',
    focus: 'Independent retailers should never have to choose between an inviting brand feel and accurate inventory.',
    art: 'boutique',
    outcomes: ['Editorial product & lookbook pages', 'Real-time POS & web stock sync', 'Simple click-and-collect flows'],
  },
  {
    slug: 'pharmacy-healthcare',
    name: 'Pharmacy & Healthcare',
    summary: 'Calm, readable booking and repeat-request portals built with patience and privacy in mind.',
    focus: 'Patients of every age deserve straightforward forms, clear confirmations, and respectful handling of personal details.',
    art: 'pharmacy',
    outcomes: ['Readable appointment & refill intake', 'SMS ready-for-pickup notifications', 'Australian Privacy Principles alignment'],
  },
  {
    slug: 'ecommerce',
    name: 'E-Commerce',
    summary: 'Fast-loading product catalogues, tidy checkouts, and reliable shipping and accounting connections.',
    focus: 'We focus on removing checkout friction and keeping your back-office orders tidy as volume grows.',
    art: 'web',
    outcomes: ['Multi-currency checkout setup', '3PL & courier webhook sync', 'Lightweight image & page delivery'],
  },
  {
    slug: 'logistics-erp',
    name: 'Logistics & ERP',
    summary: 'Warehouse stock ledgers, purchase orders, and branch networks that hold steady under daily load.',
    focus: 'Giving floor staff, drivers, and accounts the same live picture without juggling paper dockets.',
    art: 'erp',
    outcomes: ['Custom purchase & transfer ledgers', 'Branch VPN & segmented POS networks', 'Clear dispatch status screens'],
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    summary: 'Tidy client portals, document checklists, and automated invoicing for busy advisory practices.',
    focus: 'Less time chasing missing PDFs by email, more time focused on your actual clients.',
    art: 'consulting',
    outcomes: ['Private client document spaces', 'Structured onboarding checklists', 'Xero & Stripe billing connections'],
  },
  {
    slug: 'hospitality',
    name: 'Hospitality',
    summary: 'Direct table and room bookings without heavy third-party commissions, backed by steady venue Wi-Fi.',
    focus: 'Keeping guest bookings direct and front-of-house systems online during Friday night service.',
    art: 'networks',
    outcomes: ['Direct reservation & deposit flows', 'Separate guest & POS Wi-Fi zones', 'Simple post-visit follow-ups'],
  },
  {
    slug: 'real-estate',
    name: 'Real Estate',
    summary: 'Fast property listings, clear inspection schedules, and enquiry routing straight into your CRM.',
    focus: 'Making property browsing effortless on a phone while keeping agent follow-up tidy.',
    art: 'web',
    outcomes: ['Clean, filterable listing pages', 'Automated buyer & tenant routing', 'Clear campaign activity summaries'],
  },
  {
    slug: 'startups-saas',
    name: 'Startups & SaaS',
    summary: 'Practical first versions built in clean React and TypeScript so you can learn from real users early.',
    focus: 'No over-engineered architecture—just solid, readable code you can grow or hand over cleanly.',
    art: 'founders',
    outcomes: ['Focused MVP builds', 'Readable TypeScript codebases', 'Flexible milestone collaboration'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'advisory-portal',
    title: 'Advisory Client Operations Portal',
    category: 'ERP & Software',
    status: 'Demonstration Project',
    summary: 'A practical client portal replacing scattered email attachments with one calm place for files and milestones.',
    challenge: 'Small advisory firms often waste hours each week hunting through old email threads to check whether a client uploaded their signed form.',
    solution: 'One shared workspace where clients see a clear checklist, upload files securely, and track milestone sign-off without chasing.',
    features: ['Role-based access for staff and clients', 'Step-by-step onboarding checklists', 'Timestamped milestone sign-off log'],
    stack: ['React', 'TypeScript', 'PostgreSQL', 'Xero API'],
    art: 'erp',
  },
  {
    id: 'crm-accounting-sync',
    title: 'CRM-to-Accounting Sync Pipeline',
    category: 'Automation',
    status: 'Demonstration Project',
    summary: 'A quiet background bridge turning won CRM deals into accurate draft invoices without manual re-keying.',
    challenge: 'When sales marks a deal won in the CRM, someone still has to re-type customer details and tax codes into accounting—inviting typos and delays.',
    solution: 'An event-driven webhook listener that validates customer fields, prepares the draft invoice cleanly, and flags edge cases for a person to check.',
    features: ['Signed webhook intake with retry safety', 'GST and line-item validation checks', 'Clear human alert if a record needs review'],
    stack: ['Node.js', 'Webhooks', 'HubSpot API', 'Xero / Stripe'],
    image: '/images/work-automation.jpg',
    art: 'automation',
  },
  {
    id: 'boutique-storefront',
    title: 'Atelier Boutique Storefront & Stock Sync',
    category: 'Boutique & Retail',
    status: 'Demonstration Project',
    summary: 'An editorial online boutique designed to feel like the physical shop while sharing live counter stock.',
    challenge: 'A boutique owner shouldn’t have to apologise to an online buyer because the last size Medium sold at the front counter ten minutes earlier.',
    solution: 'A warm, unhurried online store connected directly to in-store POS stock counts with clean click-and-collect options.',
    features: ['Editorial lookbook and product storytelling', 'Shared POS and web inventory lock', 'Fast mobile checkout'],
    stack: ['React', 'Tailwind CSS', 'Shopify Storefront API', 'Cloudflare'],
    art: 'boutique',
  },
  {
    id: 'pharmacy-portal',
    title: 'Community Pharmacy Intake & Booking Portal',
    category: 'Pharmacy & Healthcare',
    status: 'Demonstration Project',
    summary: 'An easy-to-read portal helping local pharmacy regulars request repeat pickups and book appointments cleanly.',
    challenge: 'A regular patient renewing a repeat script shouldn’t have to squint through six cluttered screens or explain their details twice at the counter.',
    solution: 'High-contrast, calm booking and refill-request forms built around minimal data retention and plain-language SMS updates.',
    features: ['Large-type, accessible form steps', 'Calm vaccination & consult scheduling', 'SMS ready-for-collection notifications'],
    stack: ['React', 'TypeScript', 'Encrypted Intake', 'SMS Gateway'],
    art: 'pharmacy',
  },
  {
    id: 'retail-erp-network',
    title: 'Multi-Site Retail ERP & Network Mesh',
    category: 'Networks & Cloud',
    status: 'Demonstration Project',
    summary: 'Connecting regional branches with isolated POS Wi-Fi, encrypted VPN links, and one shared stock ledger.',
    challenge: 'Growing across multiple stores often means patchy branch connections, guest phones crowding the till Wi-Fi, and mismatched stock counts.',
    solution: 'Cleanly separated POS and guest VLANs connected via encrypted site-to-site VPNs back to one shared web inventory ledger.',
    features: ['Separate POS and guest network zones', 'Encrypted inter-branch VPN tunnels', 'Live inter-store transfer ledger'],
    stack: ['WireGuard VPN', 'VLAN Architecture', 'React ERP', 'Docker'],
    art: 'networks',
  },
  {
    id: 'global-ecommerce-hub',
    title: 'Multi-Region E-Commerce Architecture',
    category: 'E-Commerce',
    status: 'Demonstration Project',
    summary: 'An international online storefront presenting local currencies clearly and routing orders to regional warehouses.',
    challenge: 'Selling across borders gets messy quickly when shipping rules, local currencies, and warehouse handoffs live in separate tools.',
    solution: 'A fast edge-cached storefront that shows clear regional pricing and routes fulfilled orders straight to the right local 3PL partner.',
    features: ['Clean regional currency formatting', 'Split-order warehouse routing', 'Clear customer dispatch tracking'],
    stack: ['React Router', 'Stripe', 'Edge CDN', 'REST APIs'],
    art: 'web',
  },
];

export const PROCESS_STAGES = [
  {
    num: '01',
    title: 'Discover',
    summary: 'We start with a real conversation—listening to how your day runs, where work gets stuck, and what you actually need to change.',
    deliverable: 'Plain-English Discovery Notes',
    experience: 'An unhurried call with engineers, not a rehearsed sales pitch.',
  },
  {
    num: '02',
    title: 'Strategise',
    summary: 'Before writing a line of code, we agree on the simplest sensible approach, clear boundaries, and what is in or out of scope.',
    deliverable: 'Written SOW & Milestone Plan',
    experience: 'No guesswork—you know what we are building and why.',
  },
  {
    num: '03',
    title: 'Build',
    summary: 'We use modern AI tools to move quickly on scaffolding and testing, while senior engineers personally design and review every piece.',
    deliverable: 'Live Staging Previews',
    experience: 'Short async walkthroughs and links you can click through as it takes shape.',
  },
  {
    num: '04',
    title: 'Implement',
    summary: 'We deploy carefully, connect your existing tools or branch networks, and walk your staff through how everything works.',
    deliverable: 'Production Launch & Handover Guide',
    experience: 'Calm go-live day with clear notes your team can actually refer back to.',
  },
  {
    num: '05',
    title: 'Support',
    summary: 'Once you are live, we stick around—handling updates, monitoring uptime, and tackling small follow-up tasks whenever you need a hand.',
    deliverable: 'Ongoing Care & Task Rhythm',
    experience: 'You reach the same engineers who built your system, not a stranger at a helpdesk.',
  },
];

export const WORKING_PRINCIPLES = [
  {
    title: 'Straight Talk Over Jargon',
    desc: 'If something does not need custom software, we will tell you upfront. Every scope is written in clear everyday English before work starts.',
  },
  {
    title: 'People Own Every Decision',
    desc: 'AI helps us prototype and test faster, while real engineers remain personally responsible for architecture, security, and quality.',
  },
  {
    title: 'Respect for Your Data & Code',
    desc: 'Built around Australian Privacy Principles (APPs), sensible access controls, and clean ownership handover of your code and accounts.',
  },
  {
    title: 'Easy to Work With Remotely',
    desc: 'Based in Australia with natural AEST/AWST overlap and clear async updates worldwide—via lumerisit.com.au, Fiverr, or Upwork.',
  },
];

export const FAQS = [
  {
    q: 'Will you take on a small remote fix, or only big projects?',
    a: 'Both. Many clients first reach out for a single afternoon fix, a DNS or network issue, or a storefront tweak—and later come back when they are ready for a full site or ERP build.',
  },
  {
    q: 'Can we hire Lumeris IT through Fiverr or Upwork, or directly?',
    a: 'Whichever feels most comfortable for you. You can start a milestone through Fiverr or Upwork, or work with us directly under a written agreement at lumerisit.com.au.',
  },
  {
    q: 'Do you understand industry-specific setups like boutiques or pharmacies?',
    a: 'Yes. We take time to understand the practical details—like keeping a boutique’s online stock aligned with the counter till, or keeping a pharmacy’s repeat-request form clear for older patients.',
  },
  {
    q: 'Are the portfolio items real client projects?',
    a: 'No—every showcase on this site is explicitly marked as a Demonstration Project so you can inspect how we think and build without any made-up client claims or inflated numbers.',
  },
  {
    q: 'How do you actually use AI in your work?',
    a: 'We use AI behind the scenes to speed up boilerplate, testing, and workflow scripts, and we build practical automations for clients—always with human engineers reviewing security, edge cases, and design.',
  },
];
