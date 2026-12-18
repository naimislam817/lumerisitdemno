import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { INDUSTRIES } from '../data/agency';

export default function IndustriesPage() {
  const [selected, setSelected] = useState(INDUSTRIES[0]);

  return (
    <>
      <section className="bg-warm-white border-b border-outline py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-4">
          <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
            Sector Blueprints
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-on-surface max-w-3xl">
            Tailored Digital Infrastructure for Your Industry.
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl">
            Whether you run an independent boutique, a multi-branch pharmacy, an international e-commerce brand, or a logistics network, we engineer systems that fit your daily reality.
          </p>
        </div>
      </section>

      <section className="bg-surface py-14 lg:py-20">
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
                      ? 'bg-primary text-on-primary border-primary shadow-sm'
                      : 'bg-warm-white text-on-surface border-outline hover:border-primary'
                  }`}
                >
                  <h2 className="font-title text-lg font-semibold">{ind.name}</h2>
                  <p className={`text-xs sm:text-sm mt-1.5 leading-relaxed ${active ? 'text-dark-muted' : 'text-on-surface-variant'}`}>
                    {ind.summary}
                  </p>
                </button>
              );
            })}
          </div>

          <aside className="lg:col-span-5 bg-dark-section text-on-dark-section rounded-md p-7 lg:sticky lg:top-28 flex flex-col gap-5">
            <span className="font-label text-xs uppercase tracking-widest text-signature-gold">
              Active Sector Playbook
            </span>
            <div>
              <h3 className="font-headline text-2xl font-bold">{selected.name}</h3>
              <p className="text-sm text-dark-muted mt-2 leading-relaxed">{selected.focus}</p>
            </div>
            <div className="border-t border-white/10 pt-4 flex flex-col gap-3">
              <p className="text-xs uppercase tracking-wider text-dark-muted font-semibold">
                Key Deliverables
              </p>
              {selected.outcomes.map((o) => (
                <div key={o} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-signature-gold shrink-0 mt-0.5" />
                  <span>{o}</span>
                </div>
              ))}
            </div>
            <Link
              to={`/contact?industry=${encodeURIComponent(selected.slug)}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-signature-gold text-on-signature-gold font-label text-sm font-semibold hover:brightness-105 transition mt-2"
            >
              <span>Scope a {selected.name} Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
