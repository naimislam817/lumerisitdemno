import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Plus } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { ParallaxImage } from '../components/ParallaxImage';
import { EditorialArt } from '../components/EditorialArt';
import { ScopeEstimator } from '../components/ScopeEstimator';
import {
  AUDIENCE_PATHWAYS,
  FAQS,
  INDUSTRIES,
  PROCESS_STAGES,
  PROJECTS,
  SERVICES,
  WORKING_PRINCIPLES,
} from '../data/agency';

const WHY_POINTS = [
  {
    title: 'You Talk to the People Doing the Work',
    desc: 'No account-manager relay races or canned helpdesk scripts. You speak plainly with the engineers designing and shipping your solution.',
  },
  {
    title: 'AI Speed, Human Judgement',
    desc: 'AI helps us clear repetitive setup and test edge cases quickly, while experienced engineers own architecture, security, and final polish.',
  },
  {
    title: 'Small Fixes & Full Builds Welcome',
    desc: 'Whether you need a broken checkout sorted before Monday trade or a complete ERP and branch network, every job gets proper care.',
  },
  {
    title: 'Written Scopes & Clean Handover',
    desc: 'We document milestones in everyday English, keep your accounts in your own name, and stay available long after launch day.',
  },
];

export default function HomePage() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [leadView, setLeadView] = useState<'overview' | 'flow'>('overview');

  const activeService = SERVICES[activeServiceIdx];
  const activeIndustry = INDUSTRIES[activeIndustryIdx];
  const activeStage = PROCESS_STAGES[activeStageIdx];
  const leadProject = PROJECTS[1]; // CRM-to-Accounting Sync Pipeline (with authentic photo)
  const secondaryProjects = [PROJECTS[2], PROJECTS[3]]; // Boutique + Pharmacy

  return (
    <>
      {/* HERO — Asymmetrical Editorial Composition */}
      <section className="bg-ivory border-b border-outline">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 pt-12 pb-16 lg:pt-20 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-7 lg:pr-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-on-surface-variant flex items-center gap-3">
              <span className="w-6 h-[1px] bg-clay inline-block" aria-hidden="true" />
              Human-led · AI-powered · Built around your business
            </p>

            <h1 className="font-display text-[40px] sm:text-6xl lg:text-[72px] leading-[1.03] tracking-tight text-charcoal">
              Technology with a<br />
              <span className="italic text-forest">human</span> perspective.
            </h1>

            <p className="text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
              Websites, e-commerce storefronts, custom ERPs, office networks, and practical AI automation—built in Australia for established businesses and independent founders worldwide.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <a
                href="#project-planner"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-sm bg-forest text-white text-sm font-semibold hover:bg-forest-deep transition-colors"
              >
                <span>Plan a Project Brief</span>
                <ArrowRight className="w-4 h-4 text-lime" />
              </a>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal border-b border-charcoal pb-1 hover:text-forest hover:border-clay transition-colors"
              >
                <span>Explore Solutions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-on-surface-variant hover:text-forest transition-colors"
              >
                <span>Let&apos;s Talk</span>
              </Link>
            </div>

            <div className="pt-8 mt-2 border-t border-outline grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-xl">
              {[
                ['Who We Serve', 'Businesses & Solo Founders'],
                ['What We Deliver', 'Small Tasks to Full Systems'],
                ['How to Start', 'Direct · Fiverr · Upwork'],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">{k}</p>
                  <p className="text-xs sm:text-sm font-semibold text-charcoal mt-1">{v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="group relative">
              <div className="aspect-[4/5] bg-mist border border-outline">
                <ParallaxImage
                  src="/images/hero.jpg"
                  alt="Lumeris IT consultants collaborating in a sunlit remote-first studio"
                  loading="eager"
                  intensity={16}
                />
              </div>
              <div className="hidden sm:block bg-ivory border border-outline p-5 max-w-[270px] -mt-14 -ml-6 relative z-10">
                <p className="font-mono text-[10px] uppercase tracking-widest text-clay-ink">
                  lumerisit.com.au
                </p>
                <p className="text-sm font-medium text-charcoal mt-1 leading-snug">
                  Remote-first engineering studio partnering across Australia and worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AUDIENCE PATHWAYS — Asymmetrical Architectural Diptych */}
      <Reveal>
        <section className="bg-mist border-b border-outline py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-outline items-end">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
                  Who We Partner With
                </span>
                <h2 className="font-display text-4xl sm:text-5xl text-charcoal mt-2 leading-[1.08]">
                  Two distinct pathways,<br />one standard of craft.
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                Whether modernising an established company&apos;s systems or launching an independent founder&apos;s first product, we tailor scope and communication to how you work.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-14 items-start">
              {/* Pathway 1: Businesses */}
              <article className="group lg:col-span-6 flex flex-col gap-6">
                <div className="aspect-[16/10] bg-ivory border border-outline">
                  <ParallaxImage
                    src={AUDIENCE_PATHWAYS[0].image}
                    alt="Businesses digital transformation pathway"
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
                      <li key={h} className="py-2.5 text-sm text-charcoal font-medium">
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      to={AUDIENCE_PATHWAYS[0].to}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-forest border-b border-forest pb-1 hover:text-clay hover:border-clay transition-colors"
                    >
                      <span>{AUDIENCE_PATHWAYS[0].cta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>

              {/* Pathway 2: Individuals & Founders (Offset downward for editorial asymmetry) */}
              <article className="group lg:col-span-5 lg:col-start-8 lg:mt-20 flex flex-col gap-6">
                <div className="aspect-[4/3] bg-ivory border border-outline">
                  <ParallaxImage
                    src={AUDIENCE_PATHWAYS[1].image}
                    alt="Individuals and startup founders pathway"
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
                      <li key={h} className="py-2.5 text-sm text-charcoal font-medium">
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      to={AUDIENCE_PATHWAYS[1].to}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-forest border-b border-forest pb-1 hover:text-clay hover:border-clay transition-colors"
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

      {/* SERVICES — Interactive Editorial Split Index (Zero card boxes) */}
      <Reveal>
        <section className="bg-ivory border-b border-outline py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Sticky Left Manifesto + Active Practice Dossier */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
                  Capabilities
                </span>
                <h2 className="font-display text-4xl sm:text-5xl text-charcoal mt-2 leading-[1.06]">
                  Six practices.<br />Built to integrate.
                </h2>
              </div>

              <div key={activeService.slug} className="panel-fade border-t border-outline pt-6 flex flex-col gap-4">
                <div className="aspect-[16/9] border border-outline overflow-hidden">
                  <EditorialArt variant={activeService.art} />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-clay-ink">PRACTICE {activeService.num}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] px-2 py-0.5 border border-outline bg-ivory text-on-surface-variant">
                      {activeService.bestFor}
                    </span>
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-lime text-charcoal font-medium">
                      {activeService.engagement}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {activeService.description}
                </p>
                <p className="text-xs text-charcoal bg-mist/70 border-l-2 border-clay px-3 py-2">
                  <strong className="font-semibold">When teams call us:</strong> {activeService.scenario}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeService.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2 py-0.5 bg-mist text-charcoal"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <Link
                    to={`/contact?tier=${encodeURIComponent(activeService.engagement)}&service=${encodeURIComponent(activeService.title)}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-forest border-b border-forest pb-0.5 hover:text-clay hover:border-clay"
                  >
                    <span>Start With This Practice</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/services"
                    className="text-sm font-medium text-on-surface-variant hover:text-charcoal"
                  >
                    All Services →
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Hairline-Ruled Interactive Index */}
            <div className="lg:col-span-7 border-t border-outline divide-y divide-outline">
              {SERVICES.map((s, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <Link
                    key={s.slug}
                    to={`/services#${s.slug}`}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onFocus={() => setActiveServiceIdx(idx)}
                    className={`group py-7 px-2 sm:px-4 flex items-start justify-between gap-6 transition-colors ${
                      isActive ? 'bg-mist/60' : 'hover:bg-mist/35'
                    }`}
                  >
                    <div className="flex items-start gap-5 sm:gap-7">
                      <span
                        className={`font-mono text-xs pt-2 transition-colors ${
                          isActive ? 'text-clay-ink font-semibold' : 'text-on-surface-variant'
                        }`}
                      >
                        {s.num}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl text-charcoal group-hover:text-forest transition-colors">
                          {s.title}
                        </h3>
                        <p className="text-sm text-on-surface-variant mt-2 max-w-lg leading-relaxed">
                          {s.short}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-on-surface-variant group-hover:text-forest shrink-0 mt-2 transition-transform group-hover:translate-x-1" />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* FEATURED WORK — Editorial Magazine Spread */}
      <Reveal>
        <section className="bg-mist border-b border-outline py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-outline">
              <div className="lg:col-span-8">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
                  Architectural Showcases
                </span>
                <h2 className="font-display text-4xl sm:text-5xl text-charcoal mt-2 leading-[1.08]">
                  Demonstration systems,<br />documented honestly.
                </h2>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
                <p className="text-sm text-on-surface-variant lg:text-right">
                  Every example below is a conceptual Demonstration Project showing how we solve everyday operational problems—never presented as a past client claim.
                </p>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-forest border-b border-forest pb-0.5 hover:text-clay hover:border-clay"
                >
                  <span>Explore All 6 Demonstrations</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Lead Full-Width Spread with Interactive View Switcher */}
            <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 flex flex-col gap-3">
                <div className="aspect-[16/10] bg-ivory border border-outline">
                  {leadView === 'overview' ? (
                    <ParallaxImage
                      src={leadProject.image!}
                      alt={leadProject.title}
                      intensity={14}
                    />
                  ) : (
                    <div className="panel-fade w-full h-full">
                      <EditorialArt variant={leadProject.art} />
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">
                    Interactive Preview
                  </span>
                  <div className="inline-flex border border-outline bg-ivory p-0.5">
                    {(['overview', 'flow'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setLeadView(tab)}
                        className={`px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                          leadView === tab ? 'bg-forest text-white' : 'text-on-surface-variant hover:text-charcoal'
                        }`}
                      >
                        {tab === 'overview' ? 'Studio Context' : 'System Flow'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
                    {leadProject.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-lime text-charcoal font-mono text-[10px] font-semibold">
                    {leadProject.status}
                  </span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl text-charcoal leading-tight">
                  {leadProject.title}
                </h3>
                {leadView === 'overview' ? (
                  <div key="overview" className="panel-fade border-t border-outline pt-4 flex flex-col gap-3 text-sm text-on-surface-variant">
                    <p>
                      <strong className="text-charcoal font-semibold">Challenge:</strong> {leadProject.challenge}
                    </p>
                    <p>
                      <strong className="text-charcoal font-semibold">Proposed Solution:</strong> {leadProject.solution}
                    </p>
                  </div>
                ) : (
                  <ul key="flow" className="panel-fade border-t border-outline pt-4 flex flex-col gap-2 text-sm text-charcoal">
                    {leadProject.features.map((f, i) => (
                      <li key={f} className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[11px] text-clay-ink">0{i + 1}</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex flex-wrap gap-2 pt-1">
                  {leadProject.stack.map((tech) => (
                    <span key={tech} className="font-mono text-[11px] px-2.5 py-1 bg-ivory border border-outline text-charcoal">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="pt-2">
                  <Link
                    to={`/work?project=${leadProject.id}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline"
                  >
                    <span>Inspect Architecture Blueprint</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Offset 2-Column Editorial Pairing */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 border-t border-outline items-start">
              {secondaryProjects.map((proj, idx) => (
                <article
                  key={proj.id}
                  className={`group flex flex-col gap-5 ${
                    idx === 0 ? 'lg:col-span-6' : 'lg:col-span-5 lg:col-start-8 lg:mt-12'
                  }`}
                >
                  <div className="overflow-hidden aspect-[16/10] border border-outline bg-ivory">
                    <EditorialArt variant={proj.art} className="editorial-photo" />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
                      {proj.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-lime text-charcoal font-mono text-[10px] font-semibold">
                      {proj.status}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl text-charcoal">{proj.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    <strong className="text-charcoal font-semibold">Challenge:</strong> {proj.challenge}{' '}
                    <strong className="text-charcoal font-semibold">Solution:</strong> {proj.solution}
                  </p>
                  <Link
                    to={`/work?project=${proj.id}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline w-fit"
                  >
                    <span>Inspect Blueprint</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* INDUSTRIES — Interactive Typographic Ledger */}
      <Reveal>
        <section className="bg-ivory border-b border-outline py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 flex flex-col gap-8">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
                  Industries
                </span>
                <h2 className="font-display text-4xl sm:text-5xl text-charcoal mt-2 leading-[1.08]">
                  Shaped for your sector.
                </h2>
              </div>

              <div className="border-t border-outline divide-y divide-outline">
                {INDUSTRIES.map((ind, idx) => {
                  const active = idx === activeIndustryIdx;
                  return (
                    <button
                      key={ind.slug}
                      type="button"
                      onClick={() => setActiveIndustryIdx(idx)}
                      onMouseEnter={() => setActiveIndustryIdx(idx)}
                      className={`w-full py-4 px-2 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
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
                  );
                })}
              </div>
            </div>

            <div key={activeIndustry.slug} className="panel-fade lg:col-span-5 lg:col-start-8 lg:sticky lg:top-28 flex flex-col gap-6 pt-2">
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

      {/* HOW WE WORK — Architectural Hairline Timeline */}
      <Reveal>
        <section className="bg-mist border-b border-outline py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
                  How We Work
                </span>
                <h2 className="font-display text-4xl sm:text-5xl text-charcoal mt-2 leading-[1.08]">
                  Five deliberate stages.
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm sm:text-base text-on-surface-variant">
                Select any stage along the timeline to inspect deliverables and how we collaborate.
              </p>
            </div>

            {/* Continuous Horizontal Track with Animated Progress */}
            <div className="relative">
              <div className="hidden md:block absolute top-5 inset-x-0 h-[1px] bg-outline" aria-hidden="true" />
              <div
                className="hidden md:block absolute top-5 left-0 h-[1.5px] bg-clay transition-all duration-500 ease-out"
                style={{ width: `${(activeStageIdx / (PROCESS_STAGES.length - 1)) * 84}%` }}
                aria-hidden="true"
              />
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6 relative">
                {PROCESS_STAGES.map((st, idx) => {
                  const active = idx === activeStageIdx;
                  return (
                    <button
                      key={st.num}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className="text-left flex flex-col gap-3 group cursor-pointer"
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
                        className={`font-display text-2xl transition-colors ${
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

            <div key={activeStage.num} className="panel-fade border-t border-outline pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs uppercase tracking-widest text-clay-ink">
                  Stage {activeStage.num} — {activeStage.title}
                </span>
                <p className="font-display text-2xl sm:text-3xl text-charcoal mt-2 leading-snug">
                  {activeStage.summary}
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-4 border-l border-outline pl-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">
                    Stage Deliverable
                  </p>
                  <p className="text-sm font-semibold text-forest mt-1">{activeStage.deliverable}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">
                    Client Experience
                  </p>
                  <p className="text-sm text-on-surface-variant mt-1">{activeStage.experience}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* WHY LUMERIS — Full-Bleed Forest Botanical Spread */}
      <Reveal>
        <section className="bg-forest text-ivory py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-sage/25">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay">
                  Why Lumeris IT
                </span>
                <h2 className="font-display text-4xl sm:text-5xl text-ivory mt-2 leading-[1.06]">
                  Thoughtful people behind<br />dependable systems.
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm sm:text-base text-sage leading-relaxed">
                We built Lumeris IT in Australia as a remote-first studio so businesses and founders everywhere—whether hiring via lumerisit.com.au, Fiverr, or Upwork—can work directly with calm, capable engineers.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="group lg:col-span-5 aspect-[4/5] border border-sage/25">
                <ParallaxImage
                  src="/images/global.jpg"
                  alt="Remote technology engineering collaboration across Australian and international time zones"
                  intensity={15}
                />
              </div>
              <div className="lg:col-span-7 divide-y divide-sage/25 border-t border-sage/25">
                {WHY_POINTS.map((item, idx) => (
                  <div key={item.title} className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4">
                    <span className="sm:col-span-2 font-mono text-xs text-lime">0{idx + 1}</span>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-2xl text-white">{item.title}</h3>
                      <p className="text-sm text-sage mt-2 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* TRUST & WORKING PRINCIPLES — Open Editorial Columns (No boxes) */}
      <Reveal>
        <section className="bg-ivory border-b border-outline py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-10">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
                Trust &amp; Working Principles
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-charcoal mt-2">
                Principles over hype.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-outline">
              {WORKING_PRINCIPLES.map((p, idx) => (
                <div
                  key={p.title}
                  className={`py-8 sm:pr-6 flex flex-col gap-3 ${
                    idx > 0 ? 'lg:border-l lg:border-outline lg:pl-6' : ''
                  }`}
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

      {/* INTERACTIVE PROJECT PLANNER */}
      <Reveal>
        <section id="project-planner" className="bg-mist border-b border-outline py-20 lg:py-24 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-outline pb-8">
              {[
                ['01 · Send a Brief', 'Use the planner below or message us directly via lumerisit.com.au, Fiverr, or Upwork.'],
                ['02 · Talk to an Engineer', 'We review your setup together in plain English—no sales script and no obligation.'],
                ['03 · Written Milestone Scope', 'Agree on clear deliverables whether it is a single afternoon task or a multi-phase build.'],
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
        <section className="bg-ivory border-b border-outline py-20">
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
                <details key={item.q} className="group border-b border-outline py-6" open={idx === 0}>
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-title text-base sm:text-lg font-semibold text-charcoal">
                    <span>{item.q}</span>
                    <Plus className="w-4 h-4 text-on-surface-variant shrink-0 transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="accordion-body pt-3 pr-8 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* FINAL CTA */}
      <section className="bg-mist py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-5 text-center flex flex-col items-center gap-6">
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
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-sm bg-forest text-white text-sm font-semibold hover:bg-forest-deep transition-colors mt-2"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4 text-lime" />
          </Link>
        </div>
      </section>
    </>
  );
}
