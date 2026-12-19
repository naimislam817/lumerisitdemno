import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { BRAND, HUMAN_STORY_PILLARS, PROCESS_STAGES, TRUST_PILLARS } from '../data/agency';

export default function AboutPage() {
  return (
    <>
      <section className="bg-ivory border-b border-outline py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
              Our Studio · {BRAND.domain}
            </span>
            <h1 className="font-display text-[38px] sm:text-6xl leading-[1.06] text-charcoal">
              Technology is built by people. It should work for people.
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Too many businesses get caught between bloated agencies that overcomplicate straightforward jobs and anonymous freelancers who disappear after launch. Lumeris IT operates remotely from Australia so businesses and founders everywhere can work directly with calm, accountable engineers.
            </p>
            <div className="border-t border-outline divide-y divide-outline pt-2">
              {HUMAN_STORY_PILLARS.map((p) => (
                <div key={p.num} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <span className="sm:col-span-2 font-mono text-xs text-clay-ink">{p.num}</span>
                  <div className="sm:col-span-10">
                    <h2 className="font-title text-base font-bold text-charcoal">{p.title}</h2>
                    <p className="text-sm text-on-surface-variant mt-1">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="border border-outline p-2 bg-surface">
              <div className="editorial-plate aspect-[4/4] flex flex-col items-center justify-center p-8 text-center">
                <svg className="lr-twinkle w-24 h-24 opacity-90 mb-5" viewBox="0 0 100 100" aria-hidden="true">
                  <path
                    d="M50 0C54 36 64 46 100 50C64 54 54 64 50 100C46 64 36 54 0 50C36 46 46 36 50 0Z"
                    fill="var(--lumeris-clay)"
                  />
                </svg>
                <p className="font-display text-2xl sm:text-3xl text-charcoal leading-snug">
                  {BRAND.promise}
                </p>
              </div>
            </div>

            <div className="bg-mist border border-outline p-6 flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-clay-ink">
                Leadership &amp; Founder Profile
              </span>
              <h2 className="font-display text-2xl text-charcoal">Human Ownership</h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Every Lumeris IT engagement is overseen directly by engineering leadership—from initial scoping call through production handover. Approved founder portrait and biography will appear here once supplied.
              </p>
              <Link
                to="/partnerships"
                className="text-xs font-semibold text-forest hover:underline pt-1 w-fit"
              >
                View Company &amp; Partnerships Briefing →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="bg-mist border-b border-outline py-16 lg:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
              Delivery Framework
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-charcoal mt-2">
              Five deliberate stages from discovery to support.
            </h2>
          </div>
          <div className="border-t border-outline divide-y divide-outline">
            {PROCESS_STAGES.map((s) => (
              <div key={s.num} className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                <span className="md:col-span-2 font-mono text-xs text-clay-ink pt-1">Stage {s.num}</span>
                <h3 className="md:col-span-2 font-display text-2xl text-charcoal">{s.title}</h3>
                <div className="md:col-span-5 text-sm text-on-surface-variant leading-relaxed flex flex-col gap-1.5">
                  <p>{s.whatHappens}</p>
                  <p className="text-xs text-charcoal">
                    <strong>You contribute:</strong> {s.clientContributes}
                  </p>
                </div>
                <div className="md:col-span-3 md:text-right flex flex-col md:items-end gap-1.5">
                  <span className="font-mono text-[11px] font-semibold text-charcoal bg-lime px-3 py-1 rounded-full w-fit">
                    {s.lumerisDelivers}
                  </span>
                  <span className="text-xs text-on-surface-variant">{s.stayInformed}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="governance" className="bg-ivory py-16 lg:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-8">
          <div className="max-w-3xl flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
              Trust, Ownership &amp; Handover
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-charcoal">
              Clear scopes, client-owned accounts, and clean documentation.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-outline pt-8">
            {TRUST_PILLARS.map((t) => (
              <div key={t.title} className="flex flex-col gap-1.5">
                <h3 className="font-title text-base font-bold text-charcoal">{t.title}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-forest text-white text-sm font-semibold hover:bg-forest-deep"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4 text-lime" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
