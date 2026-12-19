import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ExternalLink, Plus } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { ParallaxImage } from '../components/ParallaxImage';
import { EditorialArt } from '../components/EditorialArt';
import { QuickContactForm } from '../components/QuickContactForm';
import { ScopeEstimator } from '../components/ScopeEstimator';
import {
  AUDIENCE_PATHWAYS,
  FAQS,
  HUMAN_STORY_PILLARS,
  INDUSTRIES,
  PROCESS_STAGES,
  PROJECTS,
  SERVICES,
  TRUST_PILLARS,
} from '../data/agency';

export default function HomePage() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [leadView, setLeadView] = useState<'overview' | 'flow'>('overview');

  const activeService = SERVICES[activeServiceIdx];
  const activeIndustry = INDUSTRIES[activeIndustryIdx];
  const activeStage = PROCESS_STAGES[activeStageIdx];

  const liveProjects = PROJECTS.filter((p) => p.status === 'Live Completed Project');
  const demoSpotlight = PROJECTS.find((p) => p.id === 'crm-accounting-sync') ?? PROJECTS[3];

  return (
    <>
      {/* SECTION 4 — HERO */}
      <section className="bg-ivory border-b border-outline">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-7 lg:pr-8">
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-clay-ink flex items-center gap-3">
              <span className="w-5 h-[1px] bg-clay inline-block shrink-0" aria-hidden="true" />
              <span>HUMAN-LED · AI-POWERED</span>
            </p>

            <h1 className="font-display text-[38px] sm:text-6xl lg:text-[68px] leading-[1.04] tracking-tight text-charcoal">
              Good technology should make business feel <span className="italic text-forest">simpler.</span>
            </h1>

            <p className="text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
              We design and build thoughtful digital experiences, connected business systems and practical automation for companies ready to move forward.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5 sm:gap-6 pt-1">
              <a
                href="#quick-contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[48px] rounded-sm bg-forest text-white text-sm font-semibold hover:bg-forest-deep transition-colors w-full sm:w-auto"
              >
                <span>Let&apos;s build something</span>
                <ArrowRight className="w-4 h-4 text-lime" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] text-sm font-semibold text-charcoal border-b border-charcoal hover:text-forest hover:border-clay transition-colors w-fit mx-auto sm:mx-0"
              >
                <span>Explore our work</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="pt-6 mt-1 border-t border-outline grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 max-w-xl">
              {[
                ['Who We Help', 'Businesses & Founders'],
                ['What We Build', 'Web · ERP · Networks · AI'],
                ['How to Start', 'Direct · Fiverr · Upwork'],
              ].map(([k, v]) => (
                <div key={k} className="flex sm:block items-baseline justify-between gap-2">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">{k}</p>
                  <p className="text-xs sm:text-sm font-semibold text-charcoal sm:mt-1">{v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="group relative">
              <div className="aspect-[16/11] sm:aspect-[4/5] bg-mist border border-outline overflow-hidden">
                <ParallaxImage
                  src="/images/hero.jpg"
                  alt="Lumeris IT remote-first digital product studio workspace"
                  loading="eager"
                  intensity={14}
                />
              </div>
              <div className="bg-ivory border border-outline p-4 sm:p-5 mt-3 sm:-mt-14 sm:-ml-6 sm:max-w-[275px] relative z-10">
                <p className="font-mono text-[10px] uppercase tracking-widest text-clay-ink">
                  lumerisit.com.au
                </p>
                <p className="text-sm font-medium text-charcoal mt-1 leading-snug">
                  A human-centred technology and digital product studio serving Australia &amp; global teams.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — REAL PROJECT PORTFOLIO */}
      <Reveal>
        <section id="portfolio" className="bg-mist border-b border-outline py-16 sm:py-20 lg:py-28 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-12 sm:gap-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-outline">
              <div className="lg:col-span-8">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
                  Selected Work &amp; Case Studies
                </span>
                <h2 className="font-display text-3xl sm:text-5xl text-charcoal mt-2 leading-[1.08]">
                  Live work, clearly distinguished<br />from architectural demonstrations.
                </h2>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
                <p className="text-sm text-on-surface-variant lg:text-right leading-relaxed">
                  Every project below carries its exact verification status—never conflating conceptual demonstrations with shipped websites.
                </p>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 min-h-[40px] text-sm font-semibold text-forest border-b border-forest hover:text-clay hover:border-clay w-fit"
                >
                  <span>View All Case Studies</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Live Completed Projects */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
              {liveProjects.map((proj) => (
                <article
                  key={proj.id}
                  className="group rounded-[18px] bg-surface border border-outline overflow-hidden flex flex-col justify-between hover:border-forest transition-colors"
                >
                  <div>
                    <div className="relative aspect-[16/10] border-b border-outline overflow-hidden bg-ivory">
                      <EditorialArt variant={proj.art} className="editorial-photo" />
                      <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider bg-forest text-ivory px-2.5 py-1 rounded-full">
                          {proj.status}
                        </span>
                        <span className="font-mono text-[10px] bg-ivory/95 text-charcoal px-2 py-0.5 rounded-full border border-outline">
                          {proj.industry}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col gap-3">
                      <h3 className="font-display text-2xl text-charcoal">{proj.title}</h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        <strong className="text-charcoal font-semibold">Problem:</strong> {proj.challenge}
                      </p>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        <strong className="text-charcoal font-semibold">Delivered:</strong> {proj.solution}
                      </p>
                      <ul className="border-t border-outline pt-3 flex flex-col gap-1.5 text-xs text-charcoal">
                        {proj.features.map((f) => (
                          <li key={f}>— {f}</li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {proj.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[10px] px-2 py-0.5 bg-ivory border border-outline text-on-surface-variant"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-5 pt-3 border-t border-outline/70 flex items-center justify-between gap-3">
                    <Link
                      to={`/work?project=${proj.id}`}
                      className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-forest hover:underline"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[40px] font-mono text-[11px] font-medium text-charcoal hover:text-forest"
                      >
                        <span>Visit Live Site</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Demonstration Project Interactive Spread */}
            <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-8 border-t border-outline">
              <div className="lg:col-span-7 flex flex-col gap-3">
                <div className="aspect-[16/10] bg-ivory border border-outline rounded-[18px] overflow-hidden">
                  {leadView === 'overview' ? (
                    <ParallaxImage
                      src={demoSpotlight.image!}
                      alt={`${demoSpotlight.title} conceptual demonstration`}
                      intensity={14}
                    />
                  ) : (
                    <div className="panel-fade w-full h-full">
                      <EditorialArt variant={demoSpotlight.art} />
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">
                    Interactive Demonstration Preview
                  </span>
                  <div className="inline-flex border border-outline bg-ivory p-0.5 rounded-sm">
                    {(['overview', 'flow'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setLeadView(tab)}
                        className={`px-3.5 py-2 min-h-[36px] font-mono text-[11px] transition-colors cursor-pointer ${
                          leadView === tab ? 'bg-forest text-white' : 'text-on-surface-variant hover:text-charcoal'
                        }`}
                      >
                        {tab === 'overview' ? 'Studio Context' : 'Architecture Flow'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
                    {demoSpotlight.industry}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-lime text-charcoal font-mono text-[10px] font-semibold">
                    {demoSpotlight.status}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-4xl text-charcoal leading-tight">
                  {demoSpotlight.title}
                </h3>
                {leadView === 'overview' ? (
                  <div key="overview" className="panel-fade border-t border-outline pt-4 flex flex-col gap-3 text-sm text-on-surface-variant">
                    <p>
                      <strong className="text-charcoal font-semibold">Problem:</strong> {demoSpotlight.challenge}
                    </p>
                    <p>
                      <strong className="text-charcoal font-semibold">Proposed Solution:</strong> {demoSpotlight.solution}
                    </p>
                  </div>
                ) : (
                  <ul key="flow" className="panel-fade border-t border-outline pt-4 flex flex-col gap-2 text-sm text-charcoal">
                    {demoSpotlight.features.map((f, i) => (
                      <li key={f} className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[11px] text-clay-ink">0{i + 1}</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex flex-wrap gap-2 pt-1">
                  {demoSpotlight.stack.map((tech) => (
                    <span key={tech} className="font-mono text-[11px] px-2.5 py-1 bg-ivory border border-outline text-charcoal">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="pt-2">
                  <Link
                    to={`/work?project=${demoSpotlight.id}`}
                    className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-forest hover:underline"
                  >
                    <span>Inspect Demonstration Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      </Reveal>

      {/* SECTION 6 — SIX PRACTICES (Editorial 6-Image Composition + Interactive Spotlight) */}
      <Reveal>
        <section id="capabilities" className="bg-ivory border-b border-outline py-16 sm:py-20 lg:py-28 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-10 lg:gap-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end pb-8 border-b border-outline">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
                  Capabilities
                </span>
                <h2 className="font-display text-3xl sm:text-5xl text-charcoal mt-2 leading-[1.06]">
                  Six practices.<br />Built to integrate.
                </h2>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-3 lg:items-end">
                <p className="text-sm sm:text-base text-on-surface-variant lg:text-right leading-relaxed">
                  Select any practice below to inspect deliverables and technologies, or explore our full capabilities directory.
                </p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 min-h-[40px] text-sm font-semibold text-forest border-b border-forest hover:text-clay hover:border-clay w-fit"
                >
                  <span>Explore All Practices</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {SERVICES.map((s, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <article
                    key={s.slug}
                    className={`group rounded-[18px] bg-surface border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                      isActive
                        ? 'border-forest ring-1 ring-forest/20 shadow-md'
                        : 'border-outline hover:border-forest/60 hover:shadow-sm'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveServiceIdx(idx)}
                      aria-pressed={isActive}
                      aria-controls="capabilities-detail"
                      className="text-left flex-1 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-clay"
                    >
                      <div className="relative w-full aspect-[4/3] overflow-hidden bg-mist">
                        <img
                          src={s.image}
                          alt={s.imageAlt}
                          width={800}
                          height={600}
                          loading="lazy"
                          decoding="async"
                          className={`w-full h-full object-cover ${s.objectPosition} transition-transform duration-700 ease-out group-hover:scale-[1.035]`}
                        />
                        <div
                          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent pointer-events-none"
                          aria-hidden="true"
                        />
                        <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-ivory bg-forest/85 px-2.5 py-1 rounded-full">
                            Practice {s.num}
                          </span>
                          <span className="font-mono text-[10px] text-ivory/95 bg-charcoal/65 px-2 py-0.5 rounded-full">
                            {s.visualStatus}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 flex flex-col gap-2.5 flex-1">
                        <h3 className="font-display text-2xl text-charcoal group-hover:text-forest transition-colors leading-snug">
                          {s.title}
                        </h3>
                        <p className="text-sm text-on-surface-variant leading-relaxed">
                          {s.short}
                        </p>
                      </div>
                    </button>

                    <div className="px-6 pb-5 pt-3 border-t border-outline/70 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveServiceIdx(idx)}
                        className={`inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold transition-colors cursor-pointer ${
                          isActive ? 'text-forest' : 'text-on-surface-variant hover:text-forest'
                        }`}
                      >
                        <span>{isActive ? 'Selected Below' : 'Inspect Practice'}</span>
                        <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isActive ? 'translate-x-0.5 text-clay-ink' : 'group-hover:translate-x-0.5'}`} />
                      </button>

                      <Link
                        to={`/services#${s.slug}`}
                        className="inline-flex items-center min-h-[40px] font-mono text-[11px] uppercase tracking-wider text-on-surface-variant hover:text-forest underline underline-offset-4"
                      >
                        Explore Practice
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            <div
              id="capabilities-detail"
              key={activeService.slug}
              className="panel-fade rounded-[20px] bg-mist border border-outline p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-6 flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs uppercase tracking-widest text-clay-ink">
                    Practice {activeService.num}
                  </span>
                  <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-surface border border-outline text-on-surface-variant">
                    {activeService.bestFor}
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-lime text-charcoal font-medium">
                    {activeService.engagement}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-4xl text-charcoal leading-tight">
                  {activeService.title}
                </h3>

                <p className="text-sm sm:text-base text-charcoal leading-relaxed">
                  {activeService.description}
                </p>

                <p className="text-xs sm:text-sm text-charcoal bg-surface border-l-2 border-clay px-4 py-3 rounded-r-sm">
                  <strong className="font-semibold">When teams call us:</strong> {activeService.scenario}
                </p>

                {activeService.liveReferences && activeService.liveReferences.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant mr-1">
                      Live Public Work:
                    </span>
                    {activeService.liveReferences.map((ref) => (
                      <a
                        key={ref.url}
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-outline text-xs font-medium text-forest hover:border-forest"
                      >
                        <span>{ref.label}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-6 flex flex-col gap-5 lg:border-l lg:border-outline lg:pl-8">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-3">
                    Typical Deliverables
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeService.deliverables.map((d) => (
                      <li key={d} className="text-sm text-charcoal bg-surface border border-outline/80 px-3.5 py-2.5 rounded-sm">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-2">
                    Core Technologies
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeService.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 bg-surface border border-outline text-charcoal rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
                  <Link
                    to={`/contact?tier=${encodeURIComponent(activeService.engagement)}&service=${encodeURIComponent(activeService.title)}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-sm bg-forest text-white text-sm font-semibold hover:bg-forest-deep transition-colors"
                  >
                    <span>Start With This Practice</span>
                    <ArrowRight className="w-4 h-4 text-lime" />
                  </Link>
                  <Link
                    to={`/services#${activeService.slug}`}
                    className="inline-flex items-center justify-center px-4 py-3 min-h-[44px] text-sm font-semibold text-forest hover:underline"
                  >
                    Open Full Practice Details →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* AUDIENCE PATHWAYS */}
      <Reveal>
        <section className="bg-mist border-b border-outline py-16 sm:py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 pb-10 sm:pb-14 border-b border-outline items-end">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
                  Who We Partner With
                </span>
                <h2 className="font-display text-3xl sm:text-5xl text-charcoal mt-2 leading-[1.08]">
                  Two distinct pathways,<br />one standard of craft.
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                Whether modernising an established company&apos;s systems or launching an independent founder&apos;s first product, we tailor scope and communication to how you work.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-10 sm:pt-14 items-start">
              <article className="group lg:col-span-6 flex flex-col gap-5 sm:gap-6">
                <div className="aspect-[4/3] bg-ivory border border-outline overflow-hidden">
                  <ParallaxImage
                    src={AUDIENCE_PATHWAYS[0].image}
                    alt="Businesses partnering with Lumeris IT on growth and technology delivery"
                    intensity={12}
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-clay-ink">
                    01 · {AUDIENCE_PATHWAYS[0].eyebrow}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl text-charcoal">
                    {AUDIENCE_PATHWAYS[0].title}
                  </h3>
                  <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {AUDIENCE_PATHWAYS[0].description}
                  </p>
                  <ul className="border-t border-outline mt-2 divide-y divide-outline">
                    {AUDIENCE_PATHWAYS[0].highlights.map((h) => (
                      <li key={h} className="py-3 text-sm text-charcoal font-medium">
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      to={AUDIENCE_PATHWAYS[0].to}
                      className="inline-flex items-center justify-center sm:justify-start gap-2 px-5 py-3 min-h-[44px] rounded-sm bg-forest text-white text-sm font-semibold hover:bg-forest-deep transition-colors w-full sm:w-fit"
                    >
                      <span>{AUDIENCE_PATHWAYS[0].cta}</span>
                      <ArrowRight className="w-4 h-4 text-lime" />
                    </Link>
                  </div>
                </div>
              </article>

              <article className="group lg:col-span-5 lg:col-start-8 lg:mt-16 flex flex-col gap-5 sm:gap-6">
                <div className="aspect-[4/5] sm:aspect-[4/4] bg-ivory border border-outline overflow-hidden">
                  <ParallaxImage
                    src={AUDIENCE_PATHWAYS[1].image}
                    alt="Founders and builders collaborating around a studio table"
                    intensity={12}
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-clay-ink">
                    02 · {AUDIENCE_PATHWAYS[1].eyebrow}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl text-charcoal">
                    {AUDIENCE_PATHWAYS[1].title}
                  </h3>
                  <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {AUDIENCE_PATHWAYS[1].description}
                  </p>
                  <ul className="border-t border-outline mt-2 divide-y divide-outline">
                    {AUDIENCE_PATHWAYS[1].highlights.map((h) => (
                      <li key={h} className="py-3 text-sm text-charcoal font-medium">
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      to={AUDIENCE_PATHWAYS[1].to}
                      className="inline-flex items-center justify-center sm:justify-start gap-2 px-5 py-3 min-h-[44px] rounded-sm bg-ivory border border-forest text-forest text-sm font-semibold hover:bg-forest hover:text-white transition-colors w-full sm:w-fit"
                    >
                      <span>{AUDIENCE_PATHWAYS[1].cta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 7 — HUMAN-CENTRED STORY SECTION */}
      <Reveal>
        <section id="human-story" className="bg-forest text-ivory py-16 sm:py-20 lg:py-28 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-12 sm:gap-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end pb-8 sm:pb-10 border-b border-sage/25">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay">
                  How We Work With People
                </span>
                <h2 className="font-display text-3xl sm:text-5xl text-ivory mt-2 leading-[1.06]">
                  Technology is built by people.<br />It should work for people.
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm sm:text-base text-sage leading-relaxed">
                Lumeris IT operates remote-first from Australia—via lumerisit.com.au, Fiverr, or Upwork—so you speak directly with the engineers scoping, reviewing, and handing over your systems.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 flex flex-col gap-5">
                <div className="group aspect-[16/11] sm:aspect-[4/4] border border-sage/25 overflow-hidden">
                  <ParallaxImage
                    src="/images/global.jpg"
                    alt="Remote engineering studio workspace across Australian and international hours"
                    intensity={14}
                  />
                </div>
                <div className="bg-forest-card border border-sage/25 p-6 flex flex-col gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-lime">
                    Founder &amp; Engineering Leadership
                  </span>
                  <p className="text-sm text-ivory leading-relaxed">
                    Every project is led directly by engineering leadership—never delegated to an anonymous support queue. Approved founder portrait and bio will be added once confirmed.
                  </p>
                  <Link
                    to="/partnerships"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-lime hover:underline pt-1 w-fit"
                  >
                    <span>Company &amp; Partnerships Briefing</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 divide-y divide-sage/25 border-t border-sage/25">
                {HUMAN_STORY_PILLARS.map((item) => (
                  <div key={item.num} className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                    <span className="sm:col-span-2 font-mono text-xs text-lime">{item.num}</span>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-xl sm:text-2xl text-white">{item.title}</h3>
                      <p className="text-sm text-sage mt-1.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 8 — INDUSTRY EXPERIENCE */}
      <Reveal>
        <section className="bg-ivory border-b border-outline py-16 sm:py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 flex flex-col gap-6 sm:gap-8">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
                  Industry Experience
                </span>
                <h2 className="font-display text-3xl sm:text-5xl text-charcoal mt-2 leading-[1.08]">
                  Shaped for your sector.
                </h2>
              </div>

              <div className="border-t border-outline divide-y divide-outline">
                {INDUSTRIES.map((ind, idx) => {
                  const active = idx === activeIndustryIdx;
                  return (
                    <div key={ind.slug}>
                      <button
                        type="button"
                        onClick={() => setActiveIndustryIdx(idx)}
                        onMouseEnter={() => setActiveIndustryIdx(idx)}
                        aria-expanded={active}
                        className={`w-full py-4 sm:py-5 px-2 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer min-h-[52px] ${
                          active ? 'text-forest' : 'text-on-surface-variant hover:text-charcoal'
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs text-clay-ink">0{idx + 1}</span>
                          <span className={`font-display text-2xl sm:text-3xl ${active ? 'italic text-forest' : ''}`}>
                            {ind.name}
                          </span>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            active ? 'translate-x-1 text-clay' : 'opacity-40'
                          }`}
                        />
                      </button>

                      {active && (
                        <div className="lg:hidden panel-fade pb-5 px-2 pl-9 flex flex-col gap-3">
                          <p className="text-sm text-charcoal leading-relaxed">{ind.focus}</p>
                          <ul className="border-t border-outline divide-y divide-outline">
                            {ind.outcomes.map((o) => (
                              <li key={o} className="py-2 text-xs text-on-surface-variant">
                                {o}
                              </li>
                            ))}
                          </ul>
                          <Link
                            to={`/industries#${ind.slug}`}
                            className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-forest underline w-fit"
                          >
                            <span>Explore {ind.name} Playbook</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div key={activeIndustry.slug} className="hidden lg:flex panel-fade lg:col-span-5 lg:col-start-8 lg:sticky lg:top-28 flex-col gap-6 pt-2">
              <div className="aspect-[16/10] border border-outline overflow-hidden">
                <EditorialArt variant={activeIndustry.art} />
              </div>
              <div className="flex flex-col gap-3">
                <span className="font-mono text-xs uppercase tracking-widest text-clay-ink">
                  Sector Brief · {activeIndustry.name}
                </span>
                <p className="text-base sm:text-lg text-charcoal leading-relaxed">
                  {activeIndustry.focus}
                </p>
                <ul className="border-t border-outline divide-y divide-outline mt-1">
                  {activeIndustry.outcomes.map((o) => (
                    <li key={o} className="py-2.5 text-sm text-on-surface-variant">
                      {o}
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link
                    to={`/industries#${activeIndustry.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-forest border-b border-forest pb-0.5 hover:text-clay hover:border-clay"
                  >
                    <span>Explore {activeIndustry.name} Playbook</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 9 — PROCESS EXPERIENCE */}
      <Reveal>
        <section id="process" className="bg-mist border-b border-outline py-16 sm:py-20 lg:py-28 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-10 sm:gap-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
                  How We Deliver
                </span>
                <h2 className="font-display text-3xl sm:text-5xl text-charcoal mt-2 leading-[1.08]">
                  Five deliberate stages.
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm sm:text-base text-on-surface-variant">
                Select any stage to inspect what happens, what you contribute, what we deliver, and how you stay informed.
              </p>
            </div>

            <div className="relative">
              <div className="hidden md:block absolute top-5 inset-x-0 h-[1px] bg-outline" aria-hidden="true" />
              <div
                className="hidden md:block absolute top-5 left-0 h-[1.5px] bg-clay transition-all duration-500 ease-out"
                style={{ width: `${(activeStageIdx / (PROCESS_STAGES.length - 1)) * 84}%` }}
                aria-hidden="true"
              />
              <div className="flex md:grid md:grid-cols-5 gap-3 sm:gap-6 overflow-x-auto pb-2 md:pb-0 snap-x relative">
                {PROCESS_STAGES.map((st, idx) => {
                  const active = idx === activeStageIdx;
                  return (
                    <button
                      key={st.num}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className="snap-start shrink-0 min-w-[116px] md:min-w-0 text-left flex flex-col gap-2.5 group cursor-pointer"
                    >
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-semibold border transition-colors ${
                          active
                            ? 'bg-forest text-white border-forest'
                            : 'bg-ivory text-charcoal border-outline group-hover:border-forest'
                        }`}
                      >
                        {st.num}
                      </span>
                      <span
                        className={`font-display text-xl sm:text-2xl transition-colors ${
                          active ? 'text-forest' : 'text-on-surface-variant group-hover:text-charcoal'
                        }`}
                      >
                        {st.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div key={activeStage.num} className="panel-fade bg-surface border border-outline rounded-[18px] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-6">
                <span className="font-mono text-xs uppercase tracking-widest text-clay-ink">
                  Stage {activeStage.num} — {activeStage.title}
                </span>
                <p className="font-display text-2xl sm:text-3xl text-charcoal mt-2 leading-snug">
                  {activeStage.whatHappens}
                </p>
              </div>
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-outline pt-5 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-clay-ink">
                    You Contribute
                  </p>
                  <p className="text-xs sm:text-sm text-charcoal mt-1 leading-relaxed">
                    {activeStage.clientContributes}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-clay-ink">
                    Lumeris Delivers
                  </p>
                  <p className="text-xs sm:text-sm text-charcoal font-medium mt-1 leading-relaxed">
                    {activeStage.lumerisDelivers}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-clay-ink">
                    Staying Informed
                  </p>
                  <p className="text-xs sm:text-sm text-on-surface-variant mt-1 leading-relaxed">
                    {activeStage.stayInformed}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 10 — TRUST & CREDIBILITY */}
      <Reveal>
        <section className="bg-ivory border-b border-outline py-16 sm:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-8 sm:gap-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
                  Trust &amp; Governance
                </span>
                <h2 className="font-display text-3xl sm:text-4xl text-charcoal mt-2">
                  How we protect clarity and client ownership.
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm text-on-surface-variant">
                Straightforward working commitments—no fabricated client quotes, inflated numbers, or unsubstantiated badges.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-outline">
              {TRUST_PILLARS.map((p, idx) => (
                <div
                  key={p.title}
                  className="py-6 sm:pr-6 border-b border-outline flex flex-col gap-2"
                >
                  <span className="font-mono text-xs text-clay-ink">0{idx + 1}</span>
                  <h3 className="font-title text-base font-bold text-charcoal">{p.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 12A — SIMPLIFIED FIRST-CONTACT EXPERIENCE */}
      <Reveal>
        <section id="quick-contact" className="bg-mist border-b border-outline py-16 sm:py-20 lg:py-24 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
                Start Simply
              </span>
              <h2 className="font-display text-3xl sm:text-5xl text-charcoal leading-[1.06]">
                Have something in mind?
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                Send a short three-line note here to start the conversation—or scroll just below to configure a full scope, industry, and timeline in our Project Planner.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold">
                <a href="#project-planner" className="text-forest underline underline-offset-4">
                  Open Detailed Project Planner ↓
                </a>
                <Link to="/partnerships" className="text-on-surface-variant hover:text-forest">
                  Partner / Investor Enquiries →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <QuickContactForm />
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 12B — DETAILED INTERACTIVE PROJECT PLANNER */}
      <Reveal>
        <section id="project-planner" className="bg-ivory border-b border-outline py-16 sm:py-20 lg:py-24 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-8 sm:gap-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 border-b border-outline pb-6 sm:pb-8">
              {[
                ['01 · Configure Your Brief', 'Pick engagement type, service practice, industry, and preferred hiring channel.'],
                ['02 · Direct Engineer Review', 'An engineer reads your brief and replies plainly—no sales script and no obligation.'],
                ['03 · Agreed Milestone Scope', 'Confirm deliverables in writing before work begins, from small tasks to full builds.'],
              ].map(([step, text]) => (
                <div key={step} className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-clay-ink">{step}</span>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
            <ScopeEstimator />
          </div>
        </section>
      </Reveal>

      {/* FAQ */}
      <Reveal>
        <section className="bg-mist border-b border-outline py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-5 lg:px-10 flex flex-col gap-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
                Questions &amp; Answers
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-charcoal mt-2">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="border-t border-outline">
              {FAQS.map((item, idx) => (
                <details key={item.q} className="group border-b border-outline py-5 sm:py-6" open={idx === 0}>
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-title text-base sm:text-lg font-semibold text-charcoal min-h-[44px]">
                    <span>{item.q}</span>
                    <Plus className="w-4 h-4 text-on-surface-variant shrink-0 transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="accordion-body pt-3 pr-4 sm:pr-8 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* FINAL CTA */}
      <section className="bg-ivory py-20 sm:py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-5 text-center flex flex-col items-center gap-5 sm:gap-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
            Start a Project
          </span>
          <h2 className="font-display text-4xl sm:text-6xl leading-[1.06] text-charcoal">
            Let&apos;s make something meaningful.
          </h2>
          <p className="text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
            Whether you&apos;re building a business, improving your systems or creating your next digital experience, we&apos;d love to understand what you&apos;re working towards.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 min-h-[48px] rounded-sm bg-forest text-white text-sm font-semibold hover:bg-forest-deep transition-colors mt-2 w-full sm:w-auto"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4 text-lime" />
          </Link>
        </div>
      </section>
    </>
  );
}
