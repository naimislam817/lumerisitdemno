import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { BRAND, PROJECTS } from '../data/agency';
import { AuroraBackdrop, PageHeroBanner, SpotlightCard } from '../components/MotionPrimitives';

const DEMO_PROJECTS = PROJECTS;

export default function PartnershipsPage() {
  return (
    <>
      <PageHeroBanner
        eyebrow={`Company & Strategic Partnerships · ${BRAND.domain}`}
        title={
          <>
            An operating digital studio built for{' '}
            <span className="font-serif italic font-normal text-[1.12em] text-gradient-starlight">
              durable commercial partnerships.
            </span>
          </>
        }
        description="This briefing outlines Lumeris IT's operating structure, delivery model, verified public work, and areas open to strategic partners and early-stage investors—without inflated projections or unverified claims."
      />

      <section className="bg-mist border-b border-outline py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <SpotlightCard className="rounded-[20px] bg-surface border border-outline p-7 flex flex-col gap-3">
            <span className="font-mono text-xs font-semibold text-sapphire">01 · COMPANY OVERVIEW</span>
            <h2 className="font-display text-2xl font-semibold text-charcoal">Operating Services Studio</h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Lumeris IT operates as a remote-first technology and digital product studio anchored around {BRAND.domain}, delivering websites, custom software, ERP workflows, network architecture, and practical automation.
            </p>
          </SpotlightCard>

          <SpotlightCard className="rounded-[20px] bg-surface border border-outline p-7 flex flex-col gap-3">
            <span className="font-mono text-xs font-semibold text-sapphire">02 · PROBLEM ADDRESSED</span>
            <h2 className="font-display text-2xl font-semibold text-charcoal">The Mid-Market Delivery Gap</h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Small and mid-sized operators often struggle between oversized agencies with heavy retainers and fragmented freelancers with inconsistent architectural standards or post-launch support.
            </p>
          </SpotlightCard>

          <SpotlightCard className="rounded-[20px] bg-surface border border-outline p-7 flex flex-col gap-3">
            <span className="font-mono text-xs font-semibold text-sapphire">03 · TARGET CUSTOMERS</span>
            <h2 className="font-display text-2xl font-semibold text-charcoal">Businesses &amp; Founders</h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Australian and international SMBs across retail, healthcare/pharmacy, logistics, hospitality, and professional services—alongside independent founders launching initial software products.
            </p>
          </SpotlightCard>
        </div>
      </section>

      <section className="bg-ivory border-b border-outline py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 divide-y divide-outline border-y border-outline">
          <div className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <span className="lg:col-span-4 font-mono text-xs uppercase tracking-wider text-sapphire font-medium">
              04 · Service &amp; Recurring Model
            </span>
            <div className="lg:col-span-8 text-sm sm:text-base text-on-surface-variant leading-relaxed flex flex-col gap-2">
              <p className="text-charcoal font-semibold">
                Modular entry via focused remote sprints leading into fixed-scope builds and ongoing care retainers.
              </p>
              <p>
                Engagements operate across direct Statements of Work as well as established global freelance marketplaces (Fiverr and Upwork), allowing low-friction acquisition for small tasks that naturally convert into multi-system builds and recurring maintenance.
              </p>
            </div>
          </div>

          <div className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <span className="lg:col-span-4 font-mono text-xs uppercase tracking-wider text-sapphire font-medium">
              05 · Delivery Approach
            </span>
            <div className="lg:col-span-8 text-sm sm:text-base text-on-surface-variant leading-relaxed flex flex-col gap-2">
              <p className="text-charcoal font-semibold">
                Human-led engineering paired with AI-assisted execution.
              </p>
              <p>
                AI tooling speeds up repetitive scaffolding, automated test generation, and document-workflow components, while engineers remain directly accountable for architecture, security boundaries, client communication, and handover.
              </p>
            </div>
          </div>

          <div className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <span className="lg:col-span-4 font-mono text-xs uppercase tracking-wider text-sapphire font-medium">
              06 · Current Business Stage
            </span>
            <div className="lg:col-span-8 text-sm sm:text-base text-on-surface-variant leading-relaxed flex flex-col gap-2">
              <p className="text-charcoal font-semibold">
                Active early-stage operating consultancy.
              </p>
              <p>
                Currently structured as an active client-services studio rather than a venture-backed SaaS entity. Audited financial statements, registration/ABN documentation, and client pipeline metrics are shared directly under NDA with verified partners rather than published publicly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist border-b border-outline py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-sapphire font-medium">
                07 · Architectural Demonstrations
              </span>
              <h2 className="font-display text-3xl font-semibold text-charcoal mt-1">Capability Blueprints</h2>
              <p className="text-sm text-on-surface-variant mt-1">
                As a newly launched operating studio, our reference implementations are published as Demonstration Projects—financial traction and client counts are omitted until formal partner briefing.
              </p>
            </div>

            <div className="rounded-[20px] divide-y divide-outline border border-outline bg-surface px-6">
              {DEMO_PROJECTS.map((p) => (
                <div key={p.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-base font-semibold text-charcoal">{p.title}</p>
                    <p className="text-xs text-on-surface-variant">{p.industry} · {p.status}</p>
                  </div>
                  <Link
                    to={`/work?project=${p.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sapphire hover:underline shrink-0"
                  >
                    <span>Inspect</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="rounded-[20px] bg-surface border border-outline p-7 flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-sapphire font-medium">
                08 · Leadership &amp; Team
              </span>
              <h3 className="font-display text-2xl font-semibold text-charcoal">Founder &amp; Engineering Ownership</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Lumeris IT is led directly by engineering leadership overseeing architecture, client discovery, and delivery governance. Approved founder profile, credentials, and headshot will be published here once supplied.
              </p>
            </div>

            <div className="rounded-[20px] bg-surface border border-outline p-7 flex flex-col gap-3">
              <span className="font-mono text-xs uppercase tracking-wider text-sapphire font-medium">
                09 · Strategic Roadmap
              </span>
              <ul className="flex flex-col gap-2.5 text-sm text-charcoal">
                <li className="border-l-2 border-clay pl-3">
                  Expand repeatable vertical modules for retail/boutique stock sync and pharmacy intake workflows.
                </li>
                <li className="border-l-2 border-clay pl-3">
                  Formalise Australian &amp; APAC agency partnerships across design studios needing dedicated engineering capacity.
                </li>
                <li className="border-l-2 border-clay pl-3">
                  Build reusable automation connectors bridging regional accounting, POS, and CRM tools.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-forest-deep text-ivory py-20 lg:py-24 overflow-hidden">
        <AuroraBackdrop intensity="medium" />
        <div className="relative z-10 max-w-3xl mx-auto px-5 text-center flex flex-col items-center gap-5">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#f6d57a]">
            10 · Partnership &amp; Investor Enquiry
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#fff8eb]">
            Interested in partnering or learning more?
          </h2>
          <p className="text-sm sm:text-base text-[#a3c0e8] leading-relaxed">
            Reach out directly for white-label agency collaboration, regional technical partnerships, or formal company briefings.
          </p>
          <Link
            to="/contact?tier=Advisory%20%26%20Audit&service=Strategic%20Partnership%20%2F%20Company%20Briefing"
            className="btn-shimmer inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gradient-to-r from-[#fff0be] via-[#f5c451] to-[#e5a932] text-[#070d19] text-sm font-bold shadow-[0_0_28px_rgba(245,196,81,0.35)] transition"
          >
            <span>Request a Partner Conversation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
