import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES, type EngagementType } from '../data/agency';
import { EditorialArt } from '../components/EditorialArt';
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
      <section className="bg-ivory border-b border-outline py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-5">
          <span className="font-mono text-xs uppercase tracking-widest text-clay font-medium">
            Capabilities · A to Z Delivery
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-charcoal max-w-3xl">
            Thoughtful engineering across every layer of your business.
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Available directly via lumerisit.com.au or as structured milestones on Fiverr and Upwork. Filter by engagement mode below.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  filter === f
                    ? 'bg-forest text-white border-forest'
                    : 'bg-surface text-on-surface-variant border-outline hover:border-forest'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-14 lg:py-20 border-b border-outline">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {visible.map((s) => (
            <article
              key={s.slug}
              id={s.slug}
              className="group bg-surface border border-outline rounded-md overflow-hidden flex flex-col justify-between hover:border-forest transition-colors scroll-mt-24"
            >
              <div>
                <div className="aspect-[16/8] border-b border-outline overflow-hidden">
                  <EditorialArt variant={s.art} className="editorial-image-drift" />
                </div>
                <div className="p-7 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-on-surface-variant">PRACTICE {s.num}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-lime text-charcoal font-mono text-[11px] font-semibold">
                      {s.engagement}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl text-charcoal">{s.title}</h2>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{s.description}</p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-xs sm:text-sm text-charcoal">
                        <Check className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-7 pb-7 pt-4 border-t border-outline flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {s.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-sm bg-ivory border border-outline font-mono text-[11px] text-on-surface-variant"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/contact?tier=${encodeURIComponent(s.engagement)}&service=${encodeURIComponent(s.title)}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline"
                >
                  <span>Request Scope</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ivory py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <ScopeEstimator />
        </div>
      </section>
    </>
  );
}
