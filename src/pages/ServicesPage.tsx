import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES, type EngagementTier } from '../data/agency';
import { ScopeEstimator } from '../components/ScopeEstimator';

const FILTERS: ('All' | EngagementTier)[] = ['All', 'Quick Task', 'Full Build', 'Retainer'];

export default function ServicesPage() {
  const [filter, setFilter] = useState<'All' | EngagementTier>('All');

  const visible = useMemo(
    () => (filter === 'All' ? SERVICES : SERVICES.filter((s) => s.tier === filter)),
    [filter],
  );

  return (
    <>
      <section className="bg-warm-white border-b border-outline py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-6">
          <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
            A–Z Technology &amp; Remote Services
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-on-surface max-w-3xl">
            From 24-Hour Remote Tasks to Enterprise ERP &amp; Networks.
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl">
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
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface text-on-surface-variant border-outline hover:border-primary'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-14 lg:py-20 border-b border-outline">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {visible.map((s) => (
            <article
              key={s.slug}
              id={s.slug}
              className="bg-warm-white border border-outline rounded-md p-7 flex flex-col justify-between gap-6 hover:border-primary transition-colors scroll-mt-24"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-on-surface-variant">PRACTICE {s.num}</span>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-surface border border-outline text-[11px] font-semibold text-on-surface">
                      {s.tier}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-gold-tint text-on-gold-tint text-[11px] font-semibold">
                      {s.timeline}
                    </span>
                  </div>
                </div>
                <h2 className="font-title text-2xl font-semibold text-on-surface">{s.title}</h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">{s.description}</p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs sm:text-sm text-on-surface">
                      <Check className="w-4 h-4 text-signature-gold shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-outline flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {s.stack.map((tech) => (
                    <span key={tech} className="px-2 py-0.5 rounded bg-surface border border-outline text-[11px] text-on-surface-variant">
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/contact?tier=${encodeURIComponent(s.tier)}&service=${encodeURIComponent(s.title)}`}
                  className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-on-surface hover:underline"
                >
                  <span>Request Scope</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-warm-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <ScopeEstimator />
        </div>
      </section>
    </>
  );
}
