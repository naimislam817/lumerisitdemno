import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { SERVICES, type EngagementType } from '../data/agency';
import { ScopeEstimator } from '../components/ScopeEstimator';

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
      <section className="bg-ivory border-b border-outline py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
            Capabilities · A to Z Delivery
          </span>
          <h1 className="font-display text-[38px] sm:text-6xl leading-[1.05] text-charcoal max-w-4xl">
            Thoughtful engineering across<br />every layer of your business.
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Available directly via lumerisit.com.au or through structured milestones on Fiverr and Upwork. Filter practices by engagement mode below.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                  filter === f
                    ? 'bg-forest text-white border-forest'
                    : 'bg-ivory text-on-surface-variant border-outline hover:border-forest'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Chapter Rows instead of repetitive card grid */}
      <section className="bg-mist border-b border-outline py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 divide-y divide-outline border-y border-outline">
          {visible.map((s) => (
            <article
              key={s.slug}
              id={s.slug}
              className="py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start scroll-mt-24"
            >
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-clay-ink">PRACTICE {s.num}</span>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 border border-outline bg-ivory font-mono text-[10px] text-on-surface-variant">
                      {s.bestFor}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-lime text-charcoal font-mono text-[11px] font-medium">
                      {s.engagement}
                    </span>
                  </div>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-charcoal leading-tight">
                  {s.title}
                </h2>
                <div className="relative aspect-[4/3] rounded-[18px] border border-outline overflow-hidden mt-1 bg-ivory">
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${s.objectPosition}`}
                  />
                  <span className="absolute bottom-3 right-3 font-mono text-[10px] text-ivory bg-charcoal/70 px-2.5 py-0.5 rounded-full">
                    {s.visualStatus}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-6 lg:pt-6">
                <p className="text-base sm:text-lg text-charcoal leading-relaxed">
                  {s.description}
                </p>
                <p className="text-sm text-on-surface-variant border-l-2 border-clay pl-3.5 py-0.5">
                  <strong className="text-charcoal font-semibold">Everyday scenario:</strong> {s.scenario}
                </p>

                <div className="border-t border-outline pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-3">
                    Scope &amp; Deliverables
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {s.deliverables.map((d) => (
                      <li key={d} className="text-sm text-charcoal border-l-2 border-clay pl-3">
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
                        className="px-2.5 py-1 bg-ivory border border-outline font-mono text-[11px] text-on-surface-variant"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/contact?tier=${encodeURIComponent(s.engagement)}&service=${encodeURIComponent(s.title)}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-forest border-b border-forest pb-0.5 hover:text-clay hover:border-clay"
                  >
                    <span>Scope This Practice</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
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
