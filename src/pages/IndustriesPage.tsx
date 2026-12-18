import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { INDUSTRIES } from '../data/agency';
import { EditorialArt } from '../components/EditorialArt';

export default function IndustriesPage() {
  const [selected, setSelected] = useState(INDUSTRIES[0]);

  return (
    <>
      <section className="bg-ivory border-b border-outline py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-4">
          <span className="font-mono text-xs uppercase tracking-widest text-clay font-medium">
            Sector Playbooks
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-charcoal max-w-3xl">
            Digital infrastructure tailored to how your industry actually works.
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Whether you run an independent boutique, a community pharmacy, an international e-commerce storefront, or a multi-site warehouse, we design systems around your operational reality.
          </p>
        </div>
      </section>

      <section className="bg-mist py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {INDUSTRIES.map((ind) => {
              const active = selected.slug === ind.slug;
              return (
                <button
                  key={ind.slug}
                  id={ind.slug}
                  type="button"
                  onClick={() => setSelected(ind)}
                  className={`text-left p-5 rounded-md border transition-all cursor-pointer scroll-mt-24 ${
                    active
                      ? 'bg-forest text-white border-forest shadow-sm'
                      : 'bg-surface text-charcoal border-outline hover:border-forest'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] uppercase tracking-widest ${
                      active ? 'text-lime' : 'text-clay'
                    }`}
                  >
                    Sector
                  </span>
                  <h2 className="font-title text-lg font-bold mt-1">{ind.name}</h2>
                  <p className={`text-xs sm:text-sm mt-1.5 leading-relaxed ${active ? 'text-sage' : 'text-on-surface-variant'}`}>
                    {ind.summary}
                  </p>
                </button>
              );
            })}
          </div>

          <aside className="lg:col-span-5 bg-forest text-ivory rounded-md overflow-hidden lg:sticky lg:top-28 border border-sage/25">
            <div className="aspect-[16/9] border-b border-sage/20">
              <EditorialArt variant={selected.art} />
            </div>
            <div className="p-7 flex flex-col gap-5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-lime">
                  Active Sector Focus
                </span>
                <h3 className="font-display text-3xl text-ivory mt-1">{selected.name}</h3>
                <p className="text-sm text-sage mt-2 leading-relaxed">{selected.focus}</p>
              </div>
              <div className="border-t border-sage/20 pt-4 flex flex-col gap-2.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-sage">
                  Typical Scope Areas
                </p>
                {selected.outcomes.map((o) => (
                  <div key={o} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                    <span>{o}</span>
                  </div>
                ))}
              </div>
              <Link
                to={`/contact?industry=${encodeURIComponent(selected.name)}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-lime text-charcoal text-sm font-semibold hover:brightness-95 transition mt-1"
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
