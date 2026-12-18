import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ArrowUpRight, CheckCircle2, Plus } from 'lucide-react';
import { Reveal } from '../components/Reveal';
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
    title: 'Human-Led Communication',
    desc: 'Direct, plain-spoken collaboration with senior engineers who explain trade-offs clearly—never automated ticket loops.',
  },
  {
    title: 'AI-Enhanced Execution',
    desc: 'Modern AI workflows accelerate prototyping, testing, and automation while humans review every architectural decision.',
  },
  {
    title: 'Business-First Thinking',
    desc: 'Every website, custom ERP, or network integration starts with your commercial goals and daily workflows.',
  },
  {
    title: 'Transparent Delivery & Governance',
    desc: 'Written SOW milestones, clean source-code ownership, and long-term partnership after launch day.',
  },
];

export default function HomePage() {
  const [activeStage, setActiveStage] = useState(0);
  const stage = PROCESS_STAGES[activeStage];

  return (
    <>
      {/* SECTION 2 — HERO */}
      <section className="bg-ivory border-b border-outline">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-14 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-on-surface-variant">
              <span className="w-2 h-2 rounded-full bg-clay" aria-hidden="true" />
              Human-led. AI-powered. Built around your business.
            </span>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] leading-[1.06] tracking-tight text-charcoal">
              Technology with a<br />
              human perspective.
            </h1>

            <p className="text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
              We turn ambitious ideas into meaningful digital experiences, intelligent systems and technology that helps people and businesses move forward.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-forest text-white font-label text-sm font-semibold hover:bg-forest-deep transition-colors"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="w-4 h-4 text-lime" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-surface text-charcoal border border-outline font-label text-sm font-semibold hover:border-forest hover:bg-mist transition-colors"
              >
                <span>Let&apos;s Talk</span>
              </Link>
            </div>

            <div className="pt-4 border-t border-outline grid grid-cols-3 gap-4 max-w-lg">
              {[
                ['Headquarters', 'Australia (.com.au)'],
                ['Coverage', 'AEST / AWST & Global'],
                ['Channels', 'Direct · Fiverr · Upwork'],
              ].map(([label, val]) => (
                <div key={label}>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">{label}</p>
                  <p className="text-xs sm:text-sm font-semibold text-charcoal mt-0.5">{val}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="group relative bg-surface border border-outline rounded-md p-2.5 shadow-sm">
              <div className="overflow-hidden rounded-sm aspect-[16/11] bg-mist">
                <img
                  src="/images/hero.jpg"
                  alt="Lumeris IT consultants collaborating in a warm remote-first studio environment"
                  className="w-full h-full object-cover editorial-image-drift"
                  loading="eager"
                />
              </div>
              <div className="mt-2.5 px-3 py-2 bg-ivory rounded-sm flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-on-surface-variant">
                  lumerisit.com.au · Remote-First Studio
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-lime text-charcoal font-mono text-[10px] font-semibold">
                  Human-Led Engineering
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — AUDIENCE PATHWAYS */}
      <Reveal>
        <section className="bg-mist border-b border-outline py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-10">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-widest text-clay font-medium">
                Who We Partner With
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-tight text-charcoal mt-2">
                Two pathways, one standard of craft.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {AUDIENCE_PATHWAYS.map((path) => (
                <article
                  key={path.id}
                  className="group bg-surface border border-outline rounded-md overflow-hidden flex flex-col justify-between hover:border-forest transition-colors"
                >
                  <div>
                    <div className="aspect-[16/9] overflow-hidden border-b border-outline bg-ivory">
                      <img
                        src={path.image}
                        alt={`${path.title} digital solutions pathway`}
                        className="w-full h-full object-cover editorial-image-drift"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-7 flex flex-col gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-clay font-medium">
                        {path.eyebrow}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl text-charcoal">{path.title}</h3>
                      <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                        {path.description}
                      </p>
                      <ul className="flex flex-col gap-1.5 pt-2">
                        {path.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2 text-sm text-charcoal">
                            <CheckCircle2 className="w-4 h-4 text-forest shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="px-7 pb-7 pt-2">
                    <Link
                      to={path.to}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-forest text-white text-sm font-semibold hover:bg-forest-deep transition-colors"
                    >
                      <span>{path.cta}</span>
                      <ArrowRight className="w-4 h-4 text-lime" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 4 — SERVICES */}
      <Reveal>
        <section className="bg-ivory border-b border-outline py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-widest text-clay font-medium">
                  Capabilities
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-tight text-charcoal mt-2">
                  Six integrated practices built around real outcomes.
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline shrink-0"
              >
                <span>Explore All Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services#${s.slug}`}
                  className="group bg-surface border border-outline rounded-md overflow-hidden flex flex-col justify-between hover:border-forest transition-all"
                >
                  <div>
                    <div className="aspect-[16/9] border-b border-outline overflow-hidden">
                      <EditorialArt variant={s.art} className="editorial-image-drift" />
                    </div>
                    <div className="p-6 flex flex-col gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-medium text-on-surface-variant">
                          {s.num}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-mist text-charcoal font-mono text-[10px] font-medium">
                          {s.engagement}
                        </span>
                      </div>
                      <h3 className="font-title text-lg font-bold text-charcoal group-hover:text-forest transition-colors">
                        {s.title}
                      </h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">{s.short}</p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-1 flex items-center gap-1.5 text-sm font-semibold text-forest">
                    <span>Explore Practice</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 5 — FEATURED WORK */}
      <Reveal>
        <section className="bg-mist border-b border-outline py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-widest text-clay font-medium">
                  Architectural Showcases
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-tight text-charcoal mt-2">
                  Selected demonstration systems.
                </h2>
                <p className="text-sm sm:text-base text-on-surface-variant mt-2">
                  Clearly labelled conceptual demonstrations illustrating our architecture, UX craft, and integration approach—never presented as fabricated client case studies.
                </p>
              </div>
              <Link
                to="/work"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline shrink-0"
              >
                <span>View All 6 Demonstrations</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {PROJECTS.slice(0, 3).map((proj) => (
                <article
                  key={proj.id}
                  className="group bg-surface border border-outline rounded-md overflow-hidden flex flex-col justify-between hover:border-forest transition-colors"
                >
                  <div>
                    <div className="aspect-[16/10] border-b border-outline overflow-hidden bg-ivory">
                      {proj.image ? (
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-full h-full object-cover editorial-image-drift"
                          loading="lazy"
                        />
                      ) : (
                        <EditorialArt variant={proj.art} className="editorial-image-drift" />
                      )}
                    </div>
                    <div className="p-6 flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
                          {proj.category}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-lime text-charcoal font-mono text-[10px] font-semibold">
                          {proj.status}
                        </span>
                      </div>
                      <h3 className="font-title text-lg font-bold text-charcoal">{proj.title}</h3>
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        <strong className="text-charcoal font-semibold">Challenge:</strong> {proj.challenge}
                      </p>
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        <strong className="text-charcoal font-semibold">Proposed Solution:</strong> {proj.solution}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {proj.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-sm bg-ivory border border-outline font-mono text-[10px] text-on-surface-variant"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-2">
                    <Link
                      to={`/work?project=${proj.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline"
                    >
                      <span>Inspect Demonstration</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 6 — INDUSTRIES */}
      <Reveal>
        <section className="bg-ivory border-b border-outline py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-widest text-clay font-medium">
                  Industries
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-tight text-charcoal mt-2">
                  Digital foundations shaped for your sector.
                </h2>
              </div>
              <Link
                to="/industries"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline shrink-0"
              >
                <span>Explore Industry Playbooks</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {INDUSTRIES.map((ind) => (
                <Link
                  key={ind.slug}
                  to={`/industries#${ind.slug}`}
                  className="group bg-surface border border-outline rounded-md p-5 flex flex-col justify-between gap-4 hover:border-forest hover:bg-mist/40 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-clay">
                      Sector
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-on-surface-variant group-hover:text-forest" />
                  </div>
                  <div>
                    <h3 className="font-title text-lg font-bold text-charcoal">{ind.name}</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                      {ind.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 7 — HOW WE WORK */}
      <Reveal>
        <section className="bg-mist border-b border-outline py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-clay font-medium">
                  Delivery Process
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-tight text-charcoal mt-2">
                  Five clear stages from discovery to support.
                </h2>
              </div>
              <Link
                to="/about#process"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline shrink-0"
              >
                <span>See Full Framework</span>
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
                        ? 'bg-forest text-white border-forest shadow-sm'
                        : 'bg-surface text-charcoal border-outline hover:border-forest'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] uppercase tracking-widest ${
                        active ? 'text-lime' : 'text-on-surface-variant'
                      }`}
                    >
                      Stage {st.num}
                    </span>
                    <h3 className="font-title text-lg font-bold mt-1">{st.title}</h3>
                  </button>
                );
              })}
            </div>

            <div className="bg-surface border border-outline rounded-md p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs uppercase tracking-wider text-clay">
                  Stage {stage.num} — {stage.title}
                </span>
                <p className="text-base sm:text-lg text-charcoal mt-1.5 leading-relaxed">{stage.summary}</p>
                <p className="text-sm text-on-surface-variant mt-2">
                  <strong className="text-charcoal">Client experience:</strong> {stage.experience}
                </p>
              </div>
              <div className="lg:col-span-5 flex lg:justify-end">
                <div className="px-4 py-3 rounded-sm bg-mist border border-outline">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
                    Stage Deliverable
                  </p>
                  <p className="text-sm font-semibold text-forest mt-0.5">{stage.deliverable}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 8 — WHY LUMERIS */}
      <Reveal>
        <section className="bg-forest text-ivory py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-5">
              <span className="font-mono text-xs uppercase tracking-widest text-clay">
                Why Lumeris IT
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-tight text-ivory">
                Modern execution with senior human accountability.
              </h2>
              <p className="text-sm sm:text-base text-sage leading-relaxed">
                Operating remote-first from Australia across AEST/AWST and international time zones, we pair thoughtful engineering architecture with clear communication—via lumerisit.com.au, Fiverr, or Upwork.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {WHY_POINTS.map((item) => (
                  <div key={item.title} className="bg-forest-card border border-sage/20 rounded-md p-5">
                    <h3 className="font-title text-base font-bold text-white">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-sage mt-1.5 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-forest-card border border-sage/25 rounded-md p-2.5">
                <div className="overflow-hidden rounded-sm aspect-[4/3]">
                  <img
                    src="/images/global.jpg"
                    alt="Australian and international remote collaboration across digital workspaces"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SECTION 9 — TRUST & WORKING PRINCIPLES */}
      <Reveal>
        <section className="bg-ivory border-b border-outline py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-10">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-widest text-clay font-medium">
                Trust &amp; Governance
              </span>
              <h2 className="font-display text-3xl sm:text-4xl leading-tight text-charcoal mt-2">
                Working principles built on clarity, not hype.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WORKING_PRINCIPLES.map((p, idx) => (
                <div key={p.title} className="bg-surface border border-outline rounded-md p-6 flex flex-col gap-3">
                  <span className="font-mono text-xs text-clay">0{idx + 1}</span>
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
        <section className="bg-mist border-b border-outline py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <ScopeEstimator />
          </div>
        </section>
      </Reveal>

      {/* FAQ */}
      <Reveal>
        <section className="bg-ivory border-b border-outline py-16 lg:py-20">
          <div className="max-w-4xl mx-auto px-5 lg:px-10 flex flex-col gap-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-clay font-medium">
                Common Questions
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-charcoal mt-2">
                Frequently Asked Questions
              </h2>
            </div>
            <div className="border-t border-outline">
              {FAQS.map((item, idx) => (
                <details key={item.q} className="group border-b border-outline py-5" open={idx === 0}>
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-title text-base sm:text-lg font-semibold text-charcoal">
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

      {/* SECTION 10 — FINAL CTA */}
      <section className="bg-mist py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-5 text-center flex flex-col items-center gap-5">
          <span className="font-mono text-xs uppercase tracking-widest text-clay font-medium">
            Next Step
          </span>
          <h2 className="font-display text-4xl sm:text-5xl leading-tight text-charcoal">
            Let&apos;s make something meaningful.
          </h2>
          <p className="text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
            Whether you&apos;re building a business, improving your systems or creating your next digital experience, we&apos;d love to understand what you&apos;re working towards.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-sm bg-forest text-white font-label text-sm font-semibold hover:bg-forest-deep transition-colors mt-1"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4 text-lime" />
          </Link>
        </div>
      </section>
    </>
  );
}
