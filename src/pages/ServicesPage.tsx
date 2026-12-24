import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { SERVICES, type EngagementType } from '../data/agency';
import { ScopeEstimator } from '../components/ScopeEstimator';
import { PageHeroBanner } from '../components/MotionPrimitives';
import { Reveal } from '../components/Reveal';

const FILTERS: ('All' | EngagementType)[] = [
  'All',
  'Focused Remote Task',
  'End-to-End Build',
  'Advisory & Audit',
  'Ongoing Partnership',
];

export default function ServicesPage() {
  const [filter, setFilter] = useState<'All' | EngagementType>('All');

  const visible = useMemo(
    () => (filter === 'All' ? SERVICES : SERVICES.filter((s) => s.engagement === filter)),
    [filter],
  );

  return (
    <>
      <PageHeroBanner
        eyebrow="Capabilities · A to Z Delivery"
        title={
          <>
            Thoughtful engineering across{' '}
            <span className="font-serif italic font-normal text-[1.12em] text-gradient-starlight">
              every layer
            </span>{' '}
            of your business.
          </>
        }
        description="Available directly via lumerisit.com.au or through structured milestones on Fiverr and Upwork. Filter practices by engagement mode below."
      >
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                filter === f
                  ? 'bg-gradient-to-r from-[#fff0be] via-[#f5c451] to-[#e5a932] text-[#070d19] border-[#fff0be] shadow-[0_0_20px_rgba(245,196,81,0.35)]'
                  : 'bg-white/[0.06] text-[#c2d4ef] border-white/15 hover:border-[#f5c451]/55 hover:text-[#fff8eb]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </PageHeroBanner>

      <section className="bg-mist border-b border-outline py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 divide-y divide-outline border-y border-outline">
          {visible.map((s) => (
            <Reveal key={s.slug}>
              <article
                id={s.slug}
                className="py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start scroll-mt-24"
              >
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-sapphire">PRACTICE {s.num}</span>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full border border-outline bg-surface font-mono text-[10px] text-on-surface-variant">
                        {s.bestFor}
                      </span>
                      <span className="px-3 py-0.5 rounded-full bg-lime text-[#070d19] font-mono text-[11px] font-semibold">
                        {s.engagement}
                      </span>
                    </div>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal leading-tight">
                    {s.title}
                  </h2>
                  <div className="group relative aspect-[4/3] rounded-[20px] border border-outline overflow-hidden mt-1 bg-forest shadow-lg">
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover ${s.objectPosition} transition-transform duration-700 group-hover:scale-105`}
                    />
                    <span className="absolute bottom-3 right-3 font-mono text-[10px] text-[#f6d57a] bg-[#070d19]/80 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-full">
                      {s.visualStatus}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col gap-6 lg:pt-6">
                  <p className="text-base sm:text-lg text-charcoal leading-relaxed">
                    {s.description}
                  </p>
                  <p className="text-sm text-on-surface-variant bg-surface rounded-r-xl border-l-2 border-clay px-4 py-3">
                    <strong className="text-charcoal font-semibold">Everyday scenario:</strong> {s.scenario}
                  </p>

                  <div className="border-t border-outline pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-sapphire mb-3">
                      Scope &amp; Deliverables
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {s.deliverables.map((d) => (
                        <li
                          key={d}
                          className="text-sm text-charcoal bg-surface border border-outline rounded-xl px-4 py-2.5"
                        >
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-outline flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {s.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-surface border border-outline font-mono text-[11px] text-charcoal"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/contact?tier=${encodeURIComponent(s.engagement)}&service=${encodeURIComponent(s.title)}`}
                      className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-white text-sm font-semibold hover:bg-sapphire transition-colors"
                    >
                      <span>Scope This Practice</span>
                      <ArrowRight className="w-4 h-4 text-lime" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <ScopeEstimator />
        </div>
      </section>
    </>
  );
}
