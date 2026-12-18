import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '../data/agency';
import { EditorialArt } from '../components/EditorialArt';

export default function IndustriesPage() {
  const { hash } = useLocation();
  const [selected, setSelected] = useState(() => {
    const slug = hash.replace('#', '');
    return INDUSTRIES.find((i) => i.slug === slug) ?? INDUSTRIES[0];
  });

  useEffect(() => {
    const slug = hash.replace('#', '');
    const match = INDUSTRIES.find((i) => i.slug === slug);
    if (match) setSelected(match);
  }, [hash]);

  return (
    <>
      <section className="bg-ivory border-b border-outline py-14 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-5">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
            Sector Playbooks
          </span>
          <h1 className="font-display text-[38px] sm:text-6xl leading-[1.06] text-charcoal max-w-4xl">
            Digital infrastructure tailored to<br />how your industry works.
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Whether you run an independent boutique, a community pharmacy, an international e-commerce storefront, or a multi-site warehouse, we design systems around your daily reality.
          </p>
        </div>
      </section>

      <section className="bg-mist py-14 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 border-t border-outline divide-y divide-outline">
            {INDUSTRIES.map((ind, idx) => {
              const active = selected.slug === ind.slug;
              return (
                <div key={ind.slug} id={ind.slug} className="scroll-mt-24">
                  <button
                    type="button"
                    onClick={() => setSelected(ind)}
                    aria-expanded={active}
                    className={`w-full text-left py-5 sm:py-6 px-3 transition-colors cursor-pointer flex items-start justify-between gap-4 min-h-[56px] ${
                      active ? 'bg-ivory' : 'hover:bg-ivory/50'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-xs text-clay-ink pt-1.5">0{idx + 1}</span>
                      <div>
                        <h2 className={`font-display text-2xl sm:text-3xl ${active ? 'text-forest italic' : 'text-charcoal'}`}>
                          {ind.name}
                        </h2>
                        <p className="text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                          {ind.summary}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className={`w-4 h-4 shrink-0 mt-2 ${active ? 'text-clay' : 'text-on-surface-variant/50'}`} />
                  </button>

                  {active && (
                    <div className="lg:hidden panel-fade bg-forest text-ivory p-6 flex flex-col gap-4 border-t border-sage/20">
                      <p className="text-sm text-sage leading-relaxed">{ind.focus}</p>
                      <div className="flex flex-col gap-2">
                        {ind.outcomes.map((o) => (
                          <p key={o} className="text-xs sm:text-sm text-ivory border-l-2 border-lime pl-3">
                            {o}
                          </p>
                        ))}
                      </div>
                      <Link
                        to={`/contact?industry=${encodeURIComponent(ind.name)}`}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-sm bg-lime text-charcoal text-sm font-semibold w-full sm:w-fit"
                      >
                        <span>Scope a {ind.name} Project</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <aside key={selected.slug} className="hidden lg:block panel-fade lg:col-span-5 lg:col-start-8 bg-forest text-ivory lg:sticky lg:top-28 border border-sage/25">
            <div className="aspect-[16/9] border-b border-sage/20">
              <EditorialArt variant={selected.art} />
            </div>
            <div className="p-8 flex flex-col gap-5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-lime">
                  Active Sector Focus
                </span>
                <h3 className="font-display text-3xl text-ivory mt-1">{selected.name}</h3>
                <p className="text-sm text-sage mt-2 leading-relaxed">{selected.focus}</p>
              </div>
              <div className="border-t border-sage/25 pt-4 flex flex-col gap-2.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-sage">
                  Typical Scope Areas
                </p>
                {selected.outcomes.map((o) => (
                  <p key={o} className="text-sm text-ivory border-l-2 border-lime pl-3">
                    {o}
                  </p>
                ))}
              </div>
              <Link
                to={`/contact?industry=${encodeURIComponent(selected.name)}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-lime text-charcoal text-sm font-semibold hover:brightness-95 transition mt-2"
              >
                <span>Scope a {selected.name} Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
