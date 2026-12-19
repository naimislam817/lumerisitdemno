import { Link } from 'react-router';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { BRAND, PROJECTS } from '../data/agency';

const LIVE_PROJECTS = PROJECTS.filter((p) => p.status === 'Live Completed Project');

export default function PartnershipsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-ivory border-b border-outline py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-5">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
            Company &amp; Strategic Partnerships · {BRAND.domain}
          </span>
          <h1 className="font-display text-[38px] sm:text-6xl leading-[1.06] text-charcoal max-w-4xl">
            An operating digital studio built for durable commercial partnerships.
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
            This briefing outlines Lumeris IT&apos;s operating structure, delivery model, verified public work, and areas open to strategic partners and early-stage investors—without inflated projections or unverified claims.
          </p>
        </div>
      </section>

      {/* 1–3: Company Overview, Problem, Target Customers */}
      <section className="bg-mist border-b border-outline py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-surface border border-outline p-7 flex flex-col gap-3">
            <span className="font-mono text-xs text-clay-ink">01 · COMPANY OVERVIEW</span>
            <h2 className="font-display text-2xl text-charcoal">Operating Services Studio</h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Lumeris IT operates as a remote-first technology and digital product studio anchored around {BRAND.domain}, delivering websites, custom software, ERP workflows, network architecture, and practical automation.
            </p>
          </div>

          <div className="bg-surface border border-outline p-7 flex flex-col gap-3">
            <span className="font-mono text-xs text-clay-ink">02 · PROBLEM ADDRESSED</span>
            <h2 className="font-display text-2xl text-charcoal">The Mid-Market Delivery Gap</h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Small and mid-sized operators often struggle between oversized agencies with heavy retainers and fragmented freelancers with inconsistent architectural standards or post-launch support.
            </p>
          </div>

          <div className="bg-surface border border-outline p-7 flex flex-col gap-3">
            <span className="font-mono text-xs text-clay-ink">03 · TARGET CUSTOMERS</span>
            <h2 className="font-display text-2xl text-charcoal">Businesses &amp; Founders</h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Australian and international SMBs across retail, healthcare/pharmacy, logistics, hospitality, and professional services—alongside independent founders launching initial software products.
            </p>
          </div>
        </div>
      </section>

      {/* 4–6: Revenue Model, Delivery Approach, Current Business Stage */}
      <section className="bg-ivory border-b border-outline py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 divide-y divide-outline border-y border-outline">
          <div className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <span className="lg:col-span-4 font-mono text-xs uppercase tracking-wider text-clay-ink">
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
            <span className="lg:col-span-4 font-mono text-xs uppercase tracking-wider text-clay-ink">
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
            <span className="lg:col-span-4 font-mono text-xs uppercase tracking-wider text-clay-ink">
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

      {/* 7–9: Verified Milestones, Leadership/Team, Strategic Roadmap */}
      <section className="bg-mist border-b border-outline py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-clay-ink">
                07 · Verified Public Shipments
              </span>
              <h2 className="font-display text-3xl text-charcoal mt-1">Publicly Live References</h2>
              <p className="text-sm text-on-surface-variant mt-1">
                Only verifiable live URLs are listed below; financial traction and client counts are intentionally omitted here until formal partner briefing.
              </p>
            </div>

            <div className="divide-y divide-outline border-y border-outline bg-surface px-5">
              {LIVE_PROJECTS.map((p) => (
                <div key={p.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-title text-base font-bold text-charcoal">{p.title}</p>
                    <p className="text-xs text-on-surface-variant">{p.industry} · {p.status}</p>
                  </div>
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:underline shrink-0"
                    >
                      <span>Visit</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="bg-surface border border-outline p-6 flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-clay-ink">
                08 · Leadership &amp; Team
              </span>
              <h3 className="font-display text-2xl text-charcoal">Founder &amp; Engineering Ownership</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Lumeris IT is led directly by engineering leadership overseeing architecture, client discovery, and delivery governance. Approved founder profile, credentials, and headshot will be published here once supplied.
              </p>
            </div>

            <div className="bg-surface border border-outline p-6 flex flex-col gap-3">
              <span className="font-mono text-xs uppercase tracking-wider text-clay-ink">
                09 · Strategic Roadmap
              </span>
              <ul className="flex flex-col gap-2 text-sm text-charcoal">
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

      {/* 10: Partnership Enquiry */}
      <section className="bg-forest text-ivory py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-5 text-center flex flex-col items-center gap-5">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay">
            10 · Partnership &amp; Investor Enquiry
          </span>
          <h2 className="font-display text-3xl sm:text-5xl text-ivory">
            Interested in partnering or learning more?
          </h2>
          <p className="text-sm sm:text-base text-sage leading-relaxed">
            Reach out directly for white-label agency collaboration, regional technical partnerships, or formal company briefings.
          </p>
          <Link
            to="/contact?tier=Advisory%20%26%20Audit&service=Strategic%20Partnership%20%2F%20Company%20Briefing"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-sm bg-lime text-charcoal text-sm font-semibold hover:brightness-95 transition"
          >
            <span>Request a Partner Conversation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
