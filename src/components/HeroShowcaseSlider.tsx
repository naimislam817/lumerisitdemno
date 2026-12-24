import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { AuroraBackdrop, StarMark } from './MotionPrimitives';

interface HeroSlide {
  id: string;
  tag: string;
  label: string;
  headlinePre: string;
  headlineAccent: string;
  headlinePost?: string;
  sub: string;
  ctaText: string;
  ctaHref: string;
  secondaryText: string;
  secondaryHref: string;
  image: string;
  imageAlt: string;
  metricLabel: string;
  metricValue: string;
  metricNote: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: 'vision',
    tag: 'HUMAN-LED · AI-POWERED',
    label: 'Studio Vision',
    headlinePre: 'Good technology should make business feel ',
    headlineAccent: 'simpler.',
    sub: 'We design and engineer luminous digital experiences, connected business systems, and practical automation for Australian and global companies ready to move forward.',
    ctaText: "Let's build something",
    ctaHref: '#quick-contact',
    secondaryText: 'Explore our practices',
    secondaryHref: '#capabilities',
    image: '/images/hero.jpg',
    imageAlt: 'Lumeris IT digital product engineering workspace',
    metricLabel: 'Operating Model',
    metricValue: 'Direct · Remote-First',
    metricNote: 'Speak straight with the engineers designing, reviewing, and shipping your systems.',
  },
  {
    id: 'web',
    tag: '01 · WEB & E-COMMERCE',
    label: 'Web & Stores',
    headlinePre: 'Digital storefronts shaped for ',
    headlineAccent: 'clarity',
    headlinePost: ' and conversion.',
    sub: 'Fast, responsive websites, boutique retail stores, and accessible pharmacy booking portals—crafted with precision typography and synced directly with real counter stock.',
    ctaText: 'View Web Practice',
    ctaHref: '/services#web-ecommerce',
    secondaryText: 'See demonstration work',
    secondaryHref: '#featured-work',
    image: '/images/lumeris-services/01-web-development-ecommerce.jpg',
    imageAlt: 'Minimalist modern e-commerce storefront display',
    metricLabel: 'Core Stack',
    metricValue: 'React · Shopify · Stripe',
    metricNote: 'Editorial speed, clean mobile checkout, and maintainable TypeScript architecture.',
  },
  {
    id: 'erp',
    tag: '02 · CUSTOM SOFTWARE & ERP',
    label: 'ERP & Systems',
    headlinePre: 'Replace fragile spreadsheets with ',
    headlineAccent: 'calm',
    headlinePost: ' control.',
    sub: 'Modular inventory ledgers, supplier purchasing, client portals, and multi-site operational software tailored around the exact rhythm of your team.',
    ctaText: 'Explore ERP Systems',
    ctaHref: '/services#custom-software-erp',
    secondaryText: 'Open Project Planner',
    secondaryHref: '#project-planner',
    image: '/images/lumeris-services/02-custom-software-erp.jpg',
    imageAlt: 'Operations and ERP dashboard displayed on desktop monitor',
    metricLabel: 'Architecture',
    metricValue: 'Node · PostgreSQL · APIs',
    metricNote: 'Client-owned repositories, readable runbooks, and milestone-based delivery.',
  },
  {
    id: 'ai',
    tag: '03 · AI & AUTOMATION',
    label: 'AI Workflows',
    headlinePre: 'Practical automation with ',
    headlineAccent: 'human',
    headlinePost: ' judgement in charge.',
    sub: 'Turn repetitive Monday admin—enquiry triage, supplier PDF extraction, CRM-to-accounting syncs—into dependable background pipelines with human sign-off gates.',
    ctaText: 'Explore AI Automation',
    ctaHref: '/services#ai-automation',
    secondaryText: 'Read how we use AI',
    secondaryHref: '#human-story',
    image: '/images/lumeris-services/04-ai-business-automation.jpg',
    imageAlt: 'Workflow automation platform running on laptop',
    metricLabel: 'Governance',
    metricValue: 'Human-in-the-Loop',
    metricNote: 'Every permission boundary, webhook, and release is reviewed personally by engineers.',
  },
];

const AUTOPLAY_MS = 6800;

export function HeroShowcaseSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(goNext, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, index, goNext]);

  const active = SLIDES[index];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <section
      className="relative bg-forest-deep text-ivory overflow-hidden border-b border-white/10 min-h-[calc(100svh-80px)] lg:min-h-[780px] flex flex-col justify-between"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Lumeris IT Featured Highlights"
      aria-roledescription="carousel"
    >
      {/* Animated background photography cross-fade with Ken Burns */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {SLIDES.map((s, i) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={s.image}
              alt=""
              loading={i === 0 ? 'eager' : 'lazy'}
              className={`w-full h-full object-cover opacity-[0.22] ${
                i === index ? 'lr-ken-burns' : ''
              }`}
            />
          </div>
        ))}
        {/* Deep celestial radial vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 70% at 22% 45%, rgba(7,13,25,0.68) 0%, rgba(6,11,22,0.92) 72%, rgba(6,11,22,0.98) 100%)',
          }}
        />
      </div>

      {/* Logo-derived Gold & Ice-Blue Aurora */}
      <AuroraBackdrop intensity="strong" />

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 lg:px-10 pt-10 pb-8 sm:pt-14 lg:pt-20 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Copy Column */}
        <div key={active.id} className="lg:col-span-7 flex flex-col gap-5 sm:gap-6 slide-in-right">
          <div className="inline-flex items-center gap-2.5 w-fit px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-[#f5c451]/35 backdrop-blur-md">
            <StarMark className="w-3.5 h-3.5" />
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#f6d57a]">
              {active.tag}
            </span>
          </div>

          <h1 className="font-display text-[36px] sm:text-5xl lg:text-[62px] font-semibold leading-[1.06] tracking-[-0.025em] text-[#fff8eb]">
            {active.headlinePre}
            <span className="font-serif italic font-normal text-[1.16em] text-gradient-starlight pr-1">
              {active.headlineAccent}
            </span>
            {active.headlinePost ?? ''}
          </h1>

          <p className="text-base sm:text-lg text-[#b3c9ea] max-w-xl leading-relaxed">
            {active.sub}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3.5 sm:gap-5 pt-2">
            {active.ctaHref.startsWith('#') ? (
              <a
                href={active.ctaHref}
                className="btn-shimmer inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[50px] rounded-full bg-gradient-to-r from-[#fff0be] via-[#f5c451] to-[#e5a932] text-[#070d19] font-title text-sm font-bold shadow-[0_0_28px_rgba(245,196,81,0.35)] hover:shadow-[0_0_38px_rgba(245,196,81,0.55)] hover:-translate-y-0.5 transition-all w-full sm:w-auto"
              >
                <span>{active.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            ) : (
              <Link
                to={active.ctaHref}
                className="btn-shimmer inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[50px] rounded-full bg-gradient-to-r from-[#fff0be] via-[#f5c451] to-[#e5a932] text-[#070d19] font-title text-sm font-bold shadow-[0_0_28px_rgba(245,196,81,0.35)] hover:shadow-[0_0_38px_rgba(245,196,81,0.55)] hover:-translate-y-0.5 transition-all w-full sm:w-auto"
              >
                <span>{active.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}

            {active.secondaryHref.startsWith('#') ? (
              <a
                href={active.secondaryHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full border border-[#8fb2e6]/35 bg-white/[0.04] backdrop-blur-md text-sm font-semibold text-[#e6eefa] hover:bg-white/[0.1] hover:border-[#f5c451]/50 transition-all w-full sm:w-auto"
              >
                <span>{active.secondaryText}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#8fb2e6]" />
              </a>
            ) : (
              <Link
                to={active.secondaryHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full border border-[#8fb2e6]/35 bg-white/[0.04] backdrop-blur-md text-sm font-semibold text-[#e6eefa] hover:bg-white/[0.1] hover:border-[#f5c451]/50 transition-all w-full sm:w-auto"
              >
                <span>{active.secondaryText}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#8fb2e6]" />
              </Link>
            )}
          </div>

          <div className="pt-5 mt-1 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl">
            {[
              ['Who We Help', 'Businesses & Founders'],
              ['What We Build', 'Web · ERP · Networks · AI'],
              ['How to Start', 'Direct · Fiverr · Upwork'],
            ].map(([k, v]) => (
              <div key={k} className="flex sm:block items-baseline justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#8fb2e6]">{k}</p>
                <p className="text-xs sm:text-[13px] font-semibold text-[#fff8eb] sm:mt-1">{v}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Showcase Visual Card */}
        <div className="lg:col-span-5 relative">
          <div className="lr-float relative mx-auto max-w-md lg:max-w-none">
            {/* Soft aura glow behind card */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[30px] blur-2xl opacity-55 pointer-events-none"
              style={{
                background:
                  'linear-gradient(135deg, rgba(245,196,81,0.28) 0%, rgba(143,178,230,0.26) 100%)',
              }}
            />

            <div className="relative rounded-[24px] overflow-hidden border-gradient-luminous glass-dark p-2.5 shadow-2xl">
              <div className="relative aspect-[16/11] sm:aspect-[4/4.2] rounded-[18px] overflow-hidden bg-[#0a1324]">
                {SLIDES.map((s, i) => (
                  <img
                    key={s.id}
                    src={s.image}
                    alt={s.imageAlt}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                      i === index ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                    }`}
                  />
                ))}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#060b16] via-[#060b16]/25 to-transparent"
                />

                {/* Top corner slide counter pill */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#060b16]/75 backdrop-blur-md border border-white/15 font-mono text-[10px] tracking-widest text-[#f6d57a] uppercase">
                    <span className="relative flex h-2 w-2">
                      <span className="lr-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#f5c451]" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f5c451]" />
                    </span>
                    lumerisit.com.au
                  </span>
                  <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#060b16]/75 backdrop-blur-md border border-white/15 text-[#b8cef0]">
                    0{index + 1} / 0{SLIDES.length}
                  </span>
                </div>

                {/* Bottom glass info overlay */}
                <div
                  key={`card-${active.id}`}
                  className="panel-fade absolute inset-x-3.5 bottom-3.5 rounded-[14px] glass-dark p-4 border border-white/15"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f6d57a]">
                    {active.metricLabel}
                  </p>
                  <p className="font-display text-lg sm:text-xl font-semibold text-[#fff8eb] mt-0.5">
                    {active.metricValue}
                  </p>
                  <p className="text-xs text-[#a3c0e8] mt-1 leading-relaxed">
                    {active.metricNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Slider Control Dock */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 lg:px-10 pb-6 sm:pb-8 pt-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-white/10 pt-5">
          {/* Tab progress selectors */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 flex-1 max-w-3xl">
            {SLIDES.map((s, i) => {
              const isCurrent = i === index;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`group text-left py-2 px-2.5 rounded-lg transition-all cursor-pointer ${
                    isCurrent ? 'bg-white/[0.08]' : 'hover:bg-white/[0.04]'
                  }`}
                  aria-current={isCurrent ? 'true' : undefined}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`font-mono text-[10px] tracking-widest ${
                        isCurrent ? 'text-[#f6d57a]' : 'text-[#8fb2e6]/70 group-hover:text-[#a3c0e8]'
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <span
                      className={`text-[11px] font-semibold truncate ${
                        isCurrent ? 'text-[#fff8eb]' : 'text-[#a3c0e8]/75 group-hover:text-[#e4edf9]'
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                  <div className="h-[2.5px] w-full rounded-full bg-white/15 overflow-hidden">
                    {isCurrent && (
                      <div
                        key={`prog-${index}-${paused}`}
                        className={`h-full rounded-full bg-gradient-to-r from-[#fff0be] via-[#f5c451] to-[#8fb2e6] ${
                          paused ? 'w-full' : 'lr-progress-bar'
                        }`}
                        style={!paused ? { animationDuration: `${AUTOPLAY_MS}ms` } : undefined}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Prev / Play-Pause / Next */}
          <div className="flex items-center gap-2 self-end md:self-auto">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.05] text-[#d5e3f7] hover:border-[#f5c451]/60 hover:text-[#f6d57a] transition-colors cursor-pointer"
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.05] text-[#d5e3f7] hover:border-[#f5c451]/60 hover:text-[#f6d57a] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#f5c451]/45 bg-[#f5c451]/15 text-[#f6d57a] hover:bg-[#f5c451] hover:text-[#070d19] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
