import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '../data/agency';
import { EditorialArt } from '../components/EditorialArt';
import { PageHeroBanner } from '../components/MotionPrimitives';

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
      <PageHeroBanner
        eyebrow="Sector Playbooks"
        title={
          <>
            Digital infrastructure tailored to{' '}
            <span className="font-serif italic font-normal text-[1.12em] text-gradient-starlight">
              how your industry works.
            </span>
          </>
        }
        description="Whether you run an independent boutique, a community pharmacy, an international e-commerce storefront, or a multi-site warehouse, we design systems around your daily reality."
      />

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
                    className={`w-full text-left py-5 sm:py-6 px-4 rounded-xl transition-all cursor-pointer flex items-start justify-between gap-4 min-h-[56px] ${
                      active ? 'bg-surface shadow-sm' : 'hover:bg-surface/60'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span className={`font-mono text-xs pt-1.5 ${active ? 'text-clay font-semibold' : 'text-on-surface-variant'}`}>
                        0{idx + 1}
                      </span>
                      <div>
                        <h2 className={`font-display text-2xl sm:text-3xl font-semibold ${active ? 'text-sapphire' : 'text-charcoal'}`}>
                          {ind.name}
                        </h2>
                        <p className="text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                          {ind.summary}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className={`w-4 h-4 shrink-0 mt-2 transition-transform ${active ? 'text-clay translate-x-1' : 'text-on-surface-variant/40'}`} />
                  </button>

                  {active && (
                    <div className="lg:hidden panel-fade rounded-2xl bg-forest-deep text-ivory p-6 mt-2 mb-4 flex flex-col gap-4 border border-[#8fb2e6]/25">
                      <p className="text-sm text-[#a3c0e8] leading-relaxed">{ind.focus}</p>
                      <div className="flex flex-col gap-2">
                        {ind.outcomes.map((o) => (
                          <p key={o} className="text-xs sm:text-sm text-[#fff8eb] border-l-2 border-[#f5c451] pl-3">
                            {o}
                          </p>
                        ))}
                      </div>
                      <Link
                        to={`/contact?industry=${encodeURIComponent(ind.name)}`}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-gradient-to-r from-[#fff0be] via-[#f5c451] to-[#e5a932] text-[#070d19] text-sm font-bold w-full sm:w-fit"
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

          <aside
            key={selected.slug}
            className="hidden lg:block panel-fade lg:col-span-5 lg:col-start-8 rounded-[24px] overflow-hidden bg-forest-deep text-ivory lg:sticky lg:top-28 border border-[#8fb2e6]/25 shadow-2xl"
          >
            <div className="aspect-[16/9] border-b border-white/10">
              <EditorialArt variant={selected.art} />
            </div>
            <div className="p-8 flex flex-col gap-5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#f6d57a]">
                  Active Sector Focus
                </span>
                <h3 className="font-display text-3xl font-semibold text-[#fff8eb] mt-1">{selected.name}</h3>
                <p className="text-sm text-[#a3c0e8] mt-2 leading-relaxed">{selected.focus}</p>
              </div>
              <div className="border-t border-white/12 pt-4 flex flex-col gap-2.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#8fb2e6]">
                  Typical Scope Areas
                </p>
                {selected.outcomes.map((o) => (
                  <p key={o} className="text-sm text-[#fff8eb] border-l-2 border-[#f5c451] pl-3">
                    {o}
                  </p>
                ))}
              </div>
              <Link
                to={`/contact?industry=${encodeURIComponent(selected.name)}`}
                className="btn-shimmer inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-[#fff0be] via-[#f5c451] to-[#e5a932] text-[#070d19] text-sm font-bold transition mt-2"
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
