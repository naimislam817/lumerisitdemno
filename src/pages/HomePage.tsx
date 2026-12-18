import { useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Clock,
  FileCheck2,
  Gauge,
  Handshake,
  MessageSquare,
  Plus,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { ScopeEstimator } from '../components/ScopeEstimator';
import { FAQS, INDUSTRIES, PROCESS_STAGES, PROJECTS, SERVICES } from '../data/agency';

const GOVERNANCE = [
  { icon: Clock, title: 'Australian Business Hours', desc: 'Direct overlap across Sydney, Melbourne, Brisbane & Perth.' },
  { icon: FileCheck2, title: 'Written SOW Governance', desc: 'Clear milestones, fixed pricing, and documented acceptance.' },
  { icon: ShieldCheck, title: 'Privacy-First Handling', desc: 'Built with Australian Privacy Principles in mind.' },
  { icon: Wrench, title: 'Senior Human Ownership', desc: 'Real engineers lead architecture, QA, and communication.' },
];

const WHY_CARDS = [
  { icon: Briefcase, title: 'Business-First Thinking', desc: 'We start with your commercial goals, bottlenecks, and workflows—never tech for its own sake.' },
  { icon: MessageSquare, title: 'Human Communication', desc: 'Direct, plain-spoken updates from real engineers—whether via lumerisit.com.au, Fiverr, or Upwork.' },
  { icon: Gauge, title: 'AI-Enhanced Delivery', desc: 'Modern AI tooling accelerates prototyping and testing while humans own architecture and QA.' },
  { icon: Handshake, title: 'Long-Term Partnership', desc: 'From 24-hour remote tasks to custom ERPs and networks, we stay accountable after launch.' },
];

const CITIES = ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Canberra', 'Hobart', 'Darwin'];

export default function HomePage() {
  const [activeStage, setActiveStage] = useState(0);
  const stage = PROCESS_STAGES[activeStage];

  return (
    <>
      {/* Hero */}
      <section className="bg-warm-white border-b border-outline">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-widest text-on-surface-variant">
              <span className="w-2 h-2 rounded-full bg-signature-gold" aria-hidden="true" />
              Australian &amp; Global Remote Technology Consultancy
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.08] text-on-surface">
              Technology That Moves Your Business Forward.
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-prose leading-relaxed">
              A-to-Z execution for global businesses—from rapid remote tasks on Fiverr &amp; Upwork to boutique &amp; pharmacy storefronts, e-commerce, custom ERP software, networks, and AI automation.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-section transition-colors"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 text-signature-gold" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-surface text-on-surface border border-outline font-label text-sm font-semibold hover:border-primary transition-colors"
              >
                <span>Explore Our Services</span>
              </Link>
            </div>
            <p className="text-xs sm:text-sm text-on-surface-variant flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-signature-gold shrink-0" />
              Human-led. AI-powered. Built around your business.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-surface border border-outline rounded-md overflow-hidden p-2 shadow-sm">
              <img
                src="/images/hero.jpg"
                alt="Lumeris IT global remote technology workspace"
                className="w-full aspect-[16/10] object-cover rounded-sm"
                loading="eager"
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3 bg-surface border border-outline rounded-sm p-4">
              {[
                ['Delivery', 'Remote-First'],
                ['Time Zones', 'AEST / AWST'],
                ['Engagement', 'Tasks · Builds · SLA'],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold">{k}</p>
                  <p className="font-title text-sm sm:text-base font-semibold text-on-surface mt-0.5">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Governance Strip */}
        <div className="bg-surface border-t border-outline">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GOVERNANCE.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3">
                <Icon className="w-5 h-5 text-on-surface shrink-0 mt-0.5" />
                <div>
                  <p className="font-label text-sm font-semibold text-on-surface">{title}</p>
                  <p className="text-xs sm:text-sm text-on-surface-variant mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Scope Estimator */}
      <Reveal>
        <section className="bg-surface py-16 border-b border-outline">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <ScopeEstimator />
          </div>
        </section>
      </Reveal>

      {/* Services Overview */}
      <Reveal>
        <section className="bg-warm-white py-16 lg:py-24 border-b border-outline">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 flex flex-col gap-4 lg:sticky lg:top-28">
              <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">Capabilities</span>
              <h2 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
                A-to-Z Solutions Built for Real Impact.
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                Six integrated practices—from urgent remote fixes to full e-commerce, boutique &amp; pharmacy systems, ERP software, and network infrastructure.
              </p>
              <Link to="/services" className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-on-surface hover:underline w-fit pt-1">
                <span>Explore All Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-8 bg-surface border border-outline rounded-md divide-y divide-outline">
              {SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services#${s.slug}`}
                  className="group p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-warm-white transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-label text-xs font-semibold text-on-surface-variant pt-1">{s.num}</span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-title text-lg font-semibold text-on-surface">{s.title}</h3>
                        <span className="px-2 py-0.5 rounded-full bg-gold-tint text-on-gold-tint text-[11px] font-semibold">
                          {s.timeline}
                        </span>
                      </div>
                      <p className="text-sm text-on-surface-variant mt-1">{s.short}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-on-surface-variant group-hover:text-on-surface shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Why Lumeris IT (Dark Section) */}
      <Reveal>
        <section className="bg-dark-section text-on-dark-section py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-label text-xs uppercase tracking-widest text-signature-gold">Why Lumeris IT</span>
              <h2 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-on-dark-section">
                More Than a Provider. Your Remote Tech Partner.
              </h2>
              <p className="text-sm sm:text-base text-dark-muted leading-relaxed">
                Whether you find us on lumerisit.com.au, Fiverr, or Upwork, you get senior engineering judgement paired with AI-accelerated execution.
              </p>
              <Link to="/about" className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-signature-gold hover:underline w-fit pt-1">
                <span>Our Governance &amp; Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_CARDS.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-dark-surface-card border border-white/10 rounded-md p-6 flex flex-col gap-2.5">
                  <Icon className="w-5 h-5 text-signature-gold" />
                  <h3 className="font-title text-lg font-semibold text-white">{title}</h3>
                  <p className="text-sm text-dark-muted leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Industries */}
      <Reveal>
        <section className="bg-surface py-16 lg:py-24 border-b border-outline">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h2 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
                  Built for Real Industries Worldwide.
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant mt-2">
                  Specialised digital systems for boutique retail, pharmacies, e-commerce brands, ERP logistics, and service firms.
                </p>
              </div>
              <Link to="/industries" className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-on-surface hover:underline shrink-0">
                <span>Explore All 8 Industries</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {INDUSTRIES.map((ind) => (
                <Link
                  key={ind.slug}
                  to={`/industries#${ind.slug}`}
                  className="group bg-warm-white border border-outline rounded-md p-5 flex flex-col justify-between gap-3 hover:border-primary hover:bg-surface transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                      Sector
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-on-surface-variant group-hover:text-on-surface" />
                  </div>
                  <div>
                    <h3 className="font-title text-lg font-semibold text-on-surface">{ind.name}</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant mt-1 leading-relaxed">{ind.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Interactive Delivery Process */}
      <Reveal>
        <section className="bg-warm-white py-16 lg:py-24 border-b border-outline">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
                  A Clear, 5-Stage Delivery Process.
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant mt-1">
                  Click any stage to inspect deliverables and client milestones.
                </p>
              </div>
              <Link to="/about#process" className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-on-surface hover:underline shrink-0">
                <span>See Full Process</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {PROCESS_STAGES.map((st, idx) => {
                const active = activeStage === idx;
                return (
                  <button
                    key={st.num}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`text-left rounded-md p-5 border transition-all cursor-pointer ${
                      active
                        ? 'bg-primary text-on-primary border-primary shadow-sm'
                        : 'bg-surface text-on-surface border-outline hover:border-primary'
                    }`}
                  >
                    <span className={`text-[11px] uppercase tracking-widest font-semibold ${active ? 'text-signature-gold' : 'text-on-surface-variant'}`}>
                      Stage {st.num}
                    </span>
                    <h3 className="font-title text-lg font-semibold mt-1">{st.title}</h3>
                  </button>
                );
              })}
            </div>

            <div className="bg-surface border border-outline rounded-md p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Stage {stage.num} — {stage.title}
                </span>
                <p className="text-base text-on-surface mt-1">{stage.summary}</p>
              </div>
              <span className="px-3 py-1.5 rounded-full bg-gold-tint text-on-gold-tint text-xs font-semibold shrink-0 w-fit">
                Deliverable: {stage.output}
              </span>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Selected Work Preview */}
      <Reveal>
        <section className="bg-surface py-16 lg:py-24 border-b border-outline">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h2 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
                  Selected Work &amp; Architecture Showcases.
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant mt-2">
                  Demonstration builds spanning boutique storefronts, pharmacy systems, ERP networks, and API automation.
                </p>
              </div>
              <Link to="/work" className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-on-surface hover:underline shrink-0">
                <span>View Interactive Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROJECTS.slice(0, 3).map((proj) => (
                <article
                  key={proj.id}
                  className="group bg-surface border border-outline rounded-md overflow-hidden flex flex-col justify-between hover:border-primary transition-all"
                >
                  <div>
                    <div className="border-b border-outline overflow-hidden aspect-video bg-warm-white">
                      {proj.image ? (
                        <img src={proj.image} alt={proj.title} className="w-full h-full object-cover" loading="lazy" />
                      ) : (
                        <div className="w-full h-full lr-panel flex flex-col items-center justify-center p-6 text-center">
                          <span className="text-[11px] uppercase tracking-widest text-on-surface-variant font-semibold">
                            {proj.category}
                          </span>
                          <p className="font-title text-base font-semibold text-on-surface mt-1">{proj.metrics[0]}</p>
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex flex-col gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] uppercase tracking-wider font-semibold text-on-surface-variant">
                          {proj.category}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-gold-tint text-on-gold-tint text-[11px] font-semibold">
                          {proj.badge}
                        </span>
                      </div>
                      <h3 className="font-title text-lg font-semibold text-on-surface">{proj.title}</h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">{proj.summary}</p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-2">
                    <Link
                      to={`/work?project=${proj.id}`}
                      className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-on-surface hover:underline"
                    >
                      <span>Inspect Architecture</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Global Reach */}
      <Reveal>
        <section className="bg-warm-white py-16 lg:py-24 border-b border-outline">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
                Australian &amp; Global Delivery
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
                Connected to Businesses. Wherever They Are.
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                Headquartered in Australia (lumerisit.com.au) and operating remote-first worldwide via direct SOW, Fiverr, and Upwork—with reliable AEST/AWST and global async coverage.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {CITIES.map((city) => (
                  <span key={city} className="px-3 py-1 rounded-full bg-surface border border-outline text-xs sm:text-sm text-on-surface">
                    {city}
                  </span>
                ))}
                <span className="px-3 py-1 rounded-full bg-gold-tint text-on-gold-tint text-xs font-semibold">
                  Global Remote · Fiverr · Upwork
                </span>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="bg-surface border border-outline rounded-md overflow-hidden p-2">
                <img
                  src="/images/global.jpg"
                  alt="Remote collaboration across Australia and international markets"
                  className="w-full aspect-[16/10] object-cover rounded-sm"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* FAQ */}
      <Reveal>
        <section className="bg-surface py-16 lg:py-24 border-b border-outline">
          <div className="max-w-4xl mx-auto px-5 lg:px-10 flex flex-col gap-8">
            <div>
              <h2 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant mt-1">
                Clear answers on scoping, remote task sprints, pricing, and ongoing support.
              </p>
            </div>
            <div className="border-t border-outline">
              {FAQS.map((item, idx) => (
                <details key={item.q} className="group border-b border-outline py-5" open={idx === 0}>
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-title text-base sm:text-lg font-semibold text-on-surface">
                    <span>{item.q}</span>
                    <Plus className="w-5 h-5 text-on-surface-variant shrink-0 transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="pt-3 pr-8 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Final CTA */}
      <section className="bg-warm-white py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-5 text-center flex flex-col items-center gap-5">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
            Let&apos;s Build Something That Moves Your Business Forward.
          </h2>
          <p className="text-base sm:text-lg text-on-surface-variant">
            Small remote fix, boutique storefront, pharmacy portal, ERP, or full network—tell us what you need shipped.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-sm bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-section transition-colors"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4 text-signature-gold" />
          </Link>
        </div>
      </section>
    </>
  );
}
