import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Plus, ShieldCheck } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { ParallaxImage } from '../components/ParallaxImage';
import { EditorialArt } from '../components/EditorialArt';
import { QuickContactForm } from '../components/QuickContactForm';
import { ScopeEstimator } from '../components/ScopeEstimator';
import { HeroShowcaseSlider } from '../components/HeroShowcaseSlider';
import { FeaturedWorkSlider } from '../components/FeaturedWorkSlider';
import {
  AuroraBackdrop,
  InfiniteMarquee,
  SpotlightCard,
  StarMark,
} from '../components/MotionPrimitives';
import {
  AUDIENCE_PATHWAYS,
  FAQS,
  HUMAN_STORY_PILLARS,
  INDUSTRIES,
  PROCESS_STAGES,
  SERVICES,
  TRUST_PILLARS,
} from '../data/agency';

const MARQUEE_ITEMS = [
  'Web Development & E-Commerce',
  'Custom Software & ERP',
  'Networks & Cloud Integration',
  'AI Business Automation',
  'Boutique & Retail Stock Sync',
  'Pharmacy Booking Portals',
  'Remote-First Australia',
  'Human-Led · AI-Powered',
];

export default function HomePage() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const activeService = SERVICES[activeServiceIdx];
  const activeIndustry = INDUSTRIES[activeIndustryIdx];
  const activeStage = PROCESS_STAGES[activeStageIdx];

  return (
    <>
      {/* SECTION 1 — CINEMATIC FULL-BLEED HERO SLIDER */}
      <HeroShowcaseSlider />

      {/* SECTION 2 — LUMINOUS INFINITE MARQUEE RIBBON */}
      <InfiniteMarquee items={MARQUEE_ITEMS} tone="dark" />

      {/* SECTION 3 — SIX PRACTICES (Light Alabaster Bento + Spotlight + Interactive Deck) */}
      <Reveal>
        <section
          id="capabilities"
          className="relative bg-ivory bg-light-grid border-b border-outline py-16 sm:py-22 lg:py-28 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-10 lg:gap-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end pb-8 border-b border-outline">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sapphire font-medium">
                  <StarMark className="w-3.5 h-3.5" glow={false} />
                  <span>Capabilities</span>
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-charcoal mt-3 leading-[1.06] tracking-tight">
                  Six practices.{' '}
                  <span className="font-serif italic font-normal text-[1.12em] text-gradient-sapphire">
                    Built to integrate.
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-3 lg:items-end">
                <p className="text-sm sm:text-base text-on-surface-variant lg:text-right leading-relaxed">
                  Select any practice below to inspect deliverables and technologies, or explore our full capabilities directory.
                </p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 min-h-[40px] text-sm font-semibold text-sapphire border-b border-sapphire/60 hover:text-charcoal hover:border-clay transition-colors w-fit"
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
                  <SpotlightCard
                    key={s.slug}
                    className={`group rounded-[22px] bg-surface border transition-all duration-300 flex flex-col justify-between ${
                      isActive
                        ? 'border-sapphire ring-2 ring-[#2a5aa6]/15 shadow-[0_22px_48px_-22px_rgba(11,19,36,0.28)] -translate-y-1'
                        : 'border-outline hover:border-sapphire/50 hover:shadow-[0_18px_40px_-24px_rgba(11,19,36,0.22)] hover:-translate-y-0.5'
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
                          className={`w-full h-full object-cover ${s.objectPosition} transition-transform duration-700 ease-out group-hover:scale-[1.06]`}
                        />
                        <div
                          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#070d19]/85 via-[#070d19]/30 to-transparent pointer-events-none"
                          aria-hidden="true"
                        />
                        <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#f6d57a] bg-[#070d19]/85 backdrop-blur-md border border-[#f5c451]/30 px-2.5 py-1 rounded-full">
                            Practice {s.num}
                          </span>
                          <span className="font-mono text-[10px] text-[#d7e5fa] bg-[#070d19]/70 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/10">
                            {s.visualStatus}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 flex flex-col gap-2.5 flex-1">
                        <h3 className="font-display text-xl font-semibold text-charcoal group-hover:text-sapphire transition-colors leading-snug">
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
                          isActive ? 'text-sapphire' : 'text-on-surface-variant hover:text-charcoal'
                        }`}
                      >
                        <span>{isActive ? 'Selected Below' : 'Inspect Practice'}</span>
                        <ArrowRight
                          className={`w-3.5 h-3.5 transition-transform ${
                            isActive ? 'translate-x-0.5 text-clay' : 'group-hover:translate-x-0.5'
                          }`}
                        />
                      </button>

                      <Link
                        to={`/services#${s.slug}`}
                        className="inline-flex items-center min-h-[40px] font-mono text-[11px] uppercase tracking-wider text-on-surface-variant hover:text-sapphire underline underline-offset-4"
                      >
                        Details
                      </Link>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>

            {/* Spotlight Detail Deck */}
            <div
              id="capabilities-detail"
              key={activeService.slug}
              className="panel-fade relative rounded-[24px] overflow-hidden bg-forest text-ivory p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border border-[#8fb2e6]/25 shadow-[0_26px_60px_-24px_rgba(7,13,25,0.5)]"
            >
              <AuroraBackdrop intensity="subtle" showGrid={false} showStars={false} />
              <div className="relative z-10 lg:col-span-6 flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#f6d57a]">
                    Practice {activeService.num}
                  </span>
                  <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-white/[0.08] border border-white/15 text-[#c6daf5]">
                    {activeService.bestFor}
                  </span>
                  <span className="font-mono text-[11px] px-3 py-0.5 rounded-full bg-[#f5c451] text-[#070d19] font-semibold">
                    {activeService.engagement}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-semibold text-[#fff8eb] leading-tight">
                  {activeService.title}
                </h3>

                <p className="text-sm sm:text-base text-[#b8cef0] leading-relaxed">
                  {activeService.description}
                </p>

                <p className="text-xs sm:text-sm text-[#e7effb] bg-white/[0.06] border-l-2 border-[#f5c451] px-4 py-3 rounded-r-xl">
                  <strong className="font-semibold text-[#f6d57a]">When teams call us:</strong>{' '}
                  {activeService.scenario}
                </p>
              </div>

              <div className="relative z-10 lg:col-span-6 flex flex-col gap-5 lg:border-l lg:border-white/12 lg:pl-8">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#8fb2e6] mb-3">
                    Typical Deliverables
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeService.deliverables.map((d) => (
                      <li
                        key={d}
                        className="text-sm text-[#f3f7fc] bg-white/[0.06] border border-white/12 px-3.5 py-2.5 rounded-xl"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#8fb2e6] mb-2">
                    Core Technologies
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeService.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-3 py-1 bg-[#14223d] border border-[#8fb2e6]/30 text-[#d3e2f8] rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
                  <Link
                    to={`/contact?tier=${encodeURIComponent(activeService.engagement)}&service=${encodeURIComponent(activeService.title)}`}
                    className="btn-shimmer inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] rounded-full bg-gradient-to-r from-[#fff0be] via-[#f5c451] to-[#e5a932] text-[#070d19] text-sm font-bold transition-all"
                  >
                    <span>Start With This Practice</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={`/services#${activeService.slug}`}
                    className="inline-flex items-center justify-center px-4 py-3 min-h-[44px] text-sm font-semibold text-[#b8cef0] hover:text-[#f6d57a] transition-colors"
                  >
                    Full Practice Details →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 4 — INTERACTIVE FEATURED WORK SLIDER (Dark Celestial) */}
      <FeaturedWorkSlider />

      {/* SECTION 5 — AUDIENCE PATHWAYS (Soft Pearl-Blue) */}
      <Reveal>
        <section className="bg-mist border-b border-outline py-16 sm:py-22 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 pb-10 sm:pb-14 border-b border-outline items-end">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sapphire font-medium">
                  <StarMark className="w-3.5 h-3.5" glow={false} />
                  <span>Who We Partner With</span>
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-charcoal mt-3 leading-[1.08] tracking-tight">
                  Two distinct pathways,{' '}
                  <span className="font-serif italic font-normal text-[1.12em] text-gradient-sapphire">
                    one standard of craft.
                  </span>
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm sm:text-base text-on-surface-variant leading-relaxed">
                Whether modernising an established company&apos;s systems or launching an independent founder&apos;s first product, we tailor scope and communication to how you work.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-10 sm:pt-14 items-start">
              <article className="group lg:col-span-6 flex flex-col gap-5 sm:gap-6">
                <div className="rounded-[22px] aspect-[4/3] bg-forest border border-outline overflow-hidden shadow-[0_20px_48px_-22px_rgba(11,19,36,0.28)]">
                  <ParallaxImage
                    src={AUDIENCE_PATHWAYS[0].image}
                    alt="Businesses partnering with Lumeris IT on growth and technology delivery"
                    intensity={14}
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-clay-ink">
                    01 · {AUDIENCE_PATHWAYS[0].eyebrow}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal">
                    {AUDIENCE_PATHWAYS[0].title}
                  </h3>
                  <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {AUDIENCE_PATHWAYS[0].description}
                  </p>
                  <ul className="border-t border-outline mt-2 divide-y divide-outline">
                    {AUDIENCE_PATHWAYS[0].highlights.map((h) => (
                      <li key={h} className="py-3 text-sm text-charcoal font-medium flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-clay shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3">
                    <Link
                      to={AUDIENCE_PATHWAYS[0].to}
                      className="btn-shimmer inline-flex items-center justify-center sm:justify-start gap-2 px-6 py-3.5 min-h-[46px] rounded-full bg-forest text-white text-sm font-semibold hover:bg-sapphire transition-colors w-full sm:w-fit shadow-md"
                    >
                      <span>{AUDIENCE_PATHWAYS[0].cta}</span>
                      <ArrowRight className="w-4 h-4 text-lime" />
                    </Link>
                  </div>
                </div>
              </article>

              <article className="group lg:col-span-5 lg:col-start-8 lg:mt-16 flex flex-col gap-5 sm:gap-6">
                <div className="rounded-[22px] aspect-[4/5] sm:aspect-[4/4] bg-forest border border-outline overflow-hidden shadow-[0_20px_48px_-22px_rgba(11,19,36,0.28)]">
                  <ParallaxImage
                    src={AUDIENCE_PATHWAYS[1].image}
                    alt="Founders and builders collaborating around a studio table"
                    intensity={14}
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-clay-ink">
                    02 · {AUDIENCE_PATHWAYS[1].eyebrow}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal">
                    {AUDIENCE_PATHWAYS[1].title}
                  </h3>
                  <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {AUDIENCE_PATHWAYS[1].description}
                  </p>
                  <ul className="border-t border-outline mt-2 divide-y divide-outline">
                    {AUDIENCE_PATHWAYS[1].highlights.map((h) => (
                      <li key={h} className="py-3 text-sm text-charcoal font-medium flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-sapphire shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3">
                    <Link
                      to={AUDIENCE_PATHWAYS[1].to}
                      className="inline-flex items-center justify-center sm:justify-start gap-2 px-6 py-3.5 min-h-[46px] rounded-full bg-surface border border-forest/25 text-charcoal text-sm font-semibold hover:bg-forest hover:text-white transition-colors w-full sm:w-fit"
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

      {/* SECTION 6 — HUMAN-CENTRED STORY (Deep Celestial Midnight) */}
      <Reveal>
        <section
          id="human-story"
          className="relative bg-forest-deep text-ivory py-16 sm:py-22 lg:py-28 scroll-mt-20 overflow-hidden"
        >
          <AuroraBackdrop intensity="medium" />

          <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-12 sm:gap-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end pb-8 sm:pb-10 border-b border-white/12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#f6d57a]">
                  <StarMark className="w-3.5 h-3.5" />
                  <span>How We Work With People</span>
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#fff8eb] mt-3 leading-[1.06] tracking-tight">
                  Technology is built by people.{' '}
                  <span className="font-serif italic font-normal text-[1.1em] text-gradient-starlight">
                    It should work for people.
                  </span>
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm sm:text-base text-[#a3c0e8] leading-relaxed">
                Lumeris IT operates remote-first from Australia—via lumerisit.com.au, Fiverr, or Upwork—so you speak directly with the engineers scoping, reviewing, and handing over your systems.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 flex flex-col gap-5 lg:sticky lg:top-28">
                <div className="group rounded-[22px] aspect-[16/11] sm:aspect-[4/4] border border-white/15 overflow-hidden shadow-2xl">
                  <ParallaxImage
                    src="/images/global.jpg"
                    alt="Remote engineering studio workspace across Australian and international hours"
                    intensity={14}
                  />
                </div>
                <div className="rounded-[20px] glass-dark p-6 flex flex-col gap-2.5 border border-[#8fb2e6]/25">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#f6d57a]">
                    Founder &amp; Engineering Leadership
                  </span>
                  <p className="text-sm text-[#e7effb] leading-relaxed">
                    Every project is led directly by engineering leadership—never delegated to an anonymous support queue. Approved founder portrait and bio will be added once confirmed.
                  </p>
                  <Link
                    to="/partnerships"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f6d57a] hover:text-[#fff4da] pt-1 w-fit"
                  >
                    <span>Company &amp; Partnerships Briefing</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 divide-y divide-white/12 border-t border-white/12">
                {HUMAN_STORY_PILLARS.map((item) => (
                  <div
                    key={item.num}
                    className="group py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 transition-colors hover:bg-white/[0.025] px-3 rounded-xl"
                  >
                    <span className="sm:col-span-2 font-mono text-xs font-semibold text-[#f6d57a]">
                      {item.num}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#fff8eb] group-hover:text-[#f6d57a] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#a3c0e8] mt-1.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 7 — INDUSTRY EXPERIENCE (Light Alabaster + Luminous Dark Art Preview) */}
      <Reveal>
        <section className="bg-ivory border-b border-outline py-16 sm:py-22 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 flex flex-col gap-6 sm:gap-8">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sapphire font-medium">
                  <StarMark className="w-3.5 h-3.5" glow={false} />
                  <span>Industry Experience</span>
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-charcoal mt-3 leading-[1.08] tracking-tight">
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
                        className={`w-full py-4 sm:py-5 px-3 rounded-lg flex items-center justify-between gap-4 text-left transition-all cursor-pointer min-h-[54px] ${
                          active
                            ? 'text-charcoal bg-mist/80'
                            : 'text-on-surface-variant hover:text-charcoal hover:bg-mist/40'
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span className={`font-mono text-xs ${active ? 'text-clay font-semibold' : 'text-on-surface-variant/70'}`}>
                            0{idx + 1}
                          </span>
                          <span
                            className={`font-display text-xl sm:text-2xl font-semibold transition-all ${
                              active ? 'text-sapphire translate-x-1' : ''
                            }`}
                          >
                            {ind.name}
                          </span>
                        </div>
                        <ArrowRight
                          className={`w-4 h-4 shrink-0 transition-all ${
                            active ? 'translate-x-1 text-clay opacity-100' : 'opacity-35'
                          }`}
                        />
                      </button>

                      {active && (
                        <div className="lg:hidden panel-fade pb-5 px-3 pt-2 flex flex-col gap-3">
                          <div className="rounded-xl aspect-[16/9] overflow-hidden border border-outline">
                            <EditorialArt variant={ind.art} />
                          </div>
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
                            className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-sapphire underline w-fit"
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

            <div
              key={activeIndustry.slug}
              className="hidden lg:flex panel-fade lg:col-span-5 lg:col-start-8 lg:sticky lg:top-28 flex-col gap-6 pt-2"
            >
              <div className="rounded-[22px] aspect-[16/10] border border-[#8fb2e6]/30 overflow-hidden shadow-[0_24px_56px_-22px_rgba(7,13,25,0.45)]">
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
                    <li key={o} className="py-2.5 text-sm text-on-surface-variant flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-clay shrink-0" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link
                    to={`/industries#${activeIndustry.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-sapphire border-b border-sapphire pb-0.5 hover:text-charcoal hover:border-clay transition-colors"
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

      {/* SECTION 8 — PROCESS EXPERIENCE (Dark Celestial Interactive Timeline) */}
      <Reveal>
        <section
          id="process"
          className="relative bg-forest text-ivory border-b border-white/10 py-16 sm:py-22 lg:py-28 scroll-mt-20 overflow-hidden"
        >
          <AuroraBackdrop intensity="subtle" />

          <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-10 sm:gap-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#f6d57a]">
                  <StarMark className="w-3.5 h-3.5" />
                  <span>How We Deliver</span>
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#fff8eb] mt-3 leading-[1.08] tracking-tight">
                  Five deliberate stages.
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm sm:text-base text-[#a3c0e8]">
                Select any stage to inspect what happens, what you contribute, what we deliver, and how you stay informed.
              </p>
            </div>

            <div className="relative">
              <div
                className="hidden md:block absolute top-5 inset-x-0 h-[1px] bg-white/15"
                aria-hidden="true"
              />
              <div
                className="hidden md:block absolute top-[19px] left-0 h-[3px] rounded-full bg-gradient-to-r from-[#fff0be] via-[#f5c451] to-[#8fb2e6] shadow-[0_0_12px_rgba(245,196,81,0.55)] transition-all duration-500 ease-out"
                style={{ width: `${(activeStageIdx / (PROCESS_STAGES.length - 1)) * 84}%` }}
                aria-hidden="true"
              />
              <div className="flex md:grid md:grid-cols-5 gap-3 sm:gap-6 overflow-x-auto pb-2 md:pb-0 snap-x relative scroll-bar-hidden">
                {PROCESS_STAGES.map((st, idx) => {
                  const active = idx === activeStageIdx;
                  const completed = idx < activeStageIdx;
                  return (
                    <button
                      key={st.num}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className="snap-start shrink-0 min-w-[120px] md:min-w-0 text-left flex flex-col gap-3 group cursor-pointer"
                    >
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold border transition-all ${
                          active
                            ? 'bg-gradient-to-br from-[#fff0be] to-[#f5c451] text-[#070d19] border-[#fff0be] shadow-[0_0_20px_rgba(245,196,81,0.65)] scale-110'
                            : completed
                              ? 'bg-[#1a2c4e] text-[#f6d57a] border-[#f5c451]/60'
                              : 'bg-[#0e192f] text-[#a3c0e8] border-white/20 group-hover:border-[#8fb2e6]'
                        }`}
                      >
                        {st.num}
                      </span>
                      <span
                        className={`font-display text-lg sm:text-xl font-semibold transition-colors ${
                          active ? 'text-[#f6d57a]' : 'text-[#a3c0e8]/80 group-hover:text-[#fff8eb]'
                        }`}
                      >
                        {st.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              key={activeStage.num}
              className="panel-fade rounded-[22px] glass-dark border border-[#8fb2e6]/25 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start shadow-2xl"
            >
              <div className="lg:col-span-6">
                <span className="font-mono text-xs uppercase tracking-widest text-[#f6d57a]">
                  Stage {activeStage.num} — {activeStage.title}
                </span>
                <p className="font-display text-2xl sm:text-3xl font-medium text-[#fff8eb] mt-2 leading-snug">
                  {activeStage.whatHappens}
                </p>
              </div>
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-white/12 pt-5 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-7">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#f6d57a]">
                    You Contribute
                  </p>
                  <p className="text-xs sm:text-sm text-[#e1ebf9] mt-1.5 leading-relaxed">
                    {activeStage.clientContributes}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#f6d57a]">
                    Lumeris Delivers
                  </p>
                  <p className="text-xs sm:text-sm text-[#fff8eb] font-semibold mt-1.5 leading-relaxed">
                    {activeStage.lumerisDelivers}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#8fb2e6]">
                    Staying Informed
                  </p>
                  <p className="text-xs sm:text-sm text-[#a3c0e8] mt-1.5 leading-relaxed">
                    {activeStage.stayInformed}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 9 — TRUST & CREDIBILITY (Light Alabaster Glass Cards) */}
      <Reveal>
        <section className="bg-ivory border-b border-outline py-16 sm:py-22 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sapphire font-medium">
                  <ShieldCheck className="w-4 h-4 text-clay" />
                  <span>Trust &amp; Governance</span>
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal mt-3 tracking-tight">
                  How we protect clarity and client ownership.
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm text-on-surface-variant">
                Straightforward working commitments—no fabricated client quotes, inflated numbers, or unsubstantiated badges.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TRUST_PILLARS.map((p, idx) => (
                <SpotlightCard
                  key={p.title}
                  className="rounded-[18px] bg-surface border border-outline hover:border-sapphire/45 p-6 flex flex-col gap-2.5 transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="font-mono text-xs font-semibold text-clay-ink">0{idx + 1}</span>
                  <h3 className="font-display text-base font-semibold text-charcoal">{p.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{p.desc}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 10A — SIMPLIFIED FIRST-CONTACT EXPERIENCE */}
      <Reveal>
        <section
          id="quick-contact"
          className="bg-mist border-b border-outline py-16 sm:py-22 lg:py-24 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-sapphire font-medium">
                <StarMark className="w-3.5 h-3.5" glow={false} />
                <span>Start Simply</span>
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-charcoal leading-[1.06] tracking-tight">
                Have something in mind?
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                Send a short three-line note here to start the conversation—or scroll just below to configure a full scope, industry, and timeline in our Project Planner.
              </p>
              <div className="pt-2 flex flex-wrap gap-5 text-xs font-semibold">
                <a href="#project-planner" className="text-sapphire underline underline-offset-4 hover:text-charcoal">
                  Open Detailed Project Planner ↓
                </a>
                <Link to="/partnerships" className="text-on-surface-variant hover:text-sapphire">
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

      {/* SECTION 10B — DETAILED INTERACTIVE PROJECT PLANNER */}
      <Reveal>
        <section
          id="project-planner"
          className="bg-ivory border-b border-outline py-16 sm:py-22 lg:py-24 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-8 sm:gap-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 border-b border-outline pb-6 sm:pb-8">
              {[
                ['01 · Configure Your Brief', 'Pick engagement type, service practice, industry, and preferred hiring channel.'],
                ['02 · Direct Engineer Review', 'An engineer reads your brief and replies plainly—no sales script and no obligation.'],
                ['03 · Agreed Milestone Scope', 'Confirm deliverables in writing before work begins, from small tasks to full builds.'],
              ].map(([step, text]) => (
                <div key={step} className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs font-semibold text-sapphire">{step}</span>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
            <ScopeEstimator />
          </div>
        </section>
      </Reveal>

      {/* SECTION 11 — FAQ */}
      <Reveal>
        <section className="bg-mist border-b border-outline py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-5 lg:px-10 flex flex-col gap-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-sapphire font-medium">
                Questions &amp; Answers
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal mt-2 tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="rounded-[20px] bg-surface border border-outline divide-y divide-outline overflow-hidden">
              {FAQS.map((item, idx) => (
                <details key={item.q} className="group px-6 py-5 sm:py-6" open={idx === 0}>
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-base sm:text-lg font-semibold text-charcoal min-h-[44px]">
                    <span>{item.q}</span>
                    <Plus className="w-4 h-4 text-sapphire shrink-0 transition-transform duration-300 group-open:rotate-45 group-open:text-clay" />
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

      {/* SECTION 12 — DRAMATIC CELESTIAL FINAL CTA */}
      <section className="relative bg-forest-deep text-ivory py-24 sm:py-28 lg:py-36 overflow-hidden">
        <AuroraBackdrop intensity="strong" />
        <div className="relative z-10 max-w-4xl mx-auto px-5 text-center flex flex-col items-center gap-6">
          <StarMark className="w-12 h-12 sm:w-14 sm:h-14 mb-1" />
          <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#f6d57a]">
            Start a Project
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-semibold leading-[1.06] text-[#fff8eb] tracking-tight">
            Let&apos;s make something{' '}
            <span className="font-serif italic font-normal text-[1.12em] text-gradient-starlight">
              meaningful.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#a3c0e8] max-w-xl leading-relaxed">
            Whether you&apos;re building a business, improving your systems or creating your next digital experience, we&apos;d love to understand what you&apos;re working towards.
          </p>
          <Link
            to="/contact"
            className="btn-shimmer inline-flex items-center justify-center gap-2.5 px-8 py-4 min-h-[52px] rounded-full bg-gradient-to-r from-[#fff0be] via-[#f5c451] to-[#e5a932] text-[#070d19] font-title text-sm font-bold shadow-[0_0_32px_rgba(245,196,81,0.38)] hover:shadow-[0_0_46px_rgba(245,196,81,0.58)] hover:-translate-y-0.5 transition-all mt-2 w-full sm:w-auto"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
