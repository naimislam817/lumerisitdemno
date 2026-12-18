import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { BRAND, PROCESS_STAGES, WORKING_PRINCIPLES } from '../data/agency';

export default function AboutPage() {
  return (
    <>
      <section className="bg-ivory border-b border-outline py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
              Our Studio · {BRAND.domain}
            </span>
            <h1 className="font-display text-[38px] sm:text-6xl leading-[1.06] text-charcoal">
              Technology should feel clear,<br />never exhausting.
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Too many businesses end up stuck between bloated agencies that overcomplicate simple jobs and anonymous freelancers who disappear after launch. We started Lumeris IT in Australia to offer a steadier alternative—remote-first engineers you can reach directly via lumerisit.com.au, Fiverr, or Upwork.
            </p>
            <div className="border-t border-outline divide-y divide-outline pt-2">
              {WORKING_PRINCIPLES.map((p, idx) => (
                <div key={p.title} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <span className="sm:col-span-2 font-mono text-xs text-clay-ink">0{idx + 1}</span>
                  <div className="sm:col-span-10">
                    <h2 className="font-title text-base font-bold text-charcoal">{p.title}</h2>
                    <p className="text-sm text-on-surface-variant mt-1">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-outline p-2 bg-surface">
              <div className="editorial-plate aspect-[4/5] flex flex-col items-center justify-center p-8 text-center">
                <svg className="lr-twinkle w-24 h-24 opacity-90 mb-5" viewBox="0 0 100 100" aria-hidden="true">
                  <path
                    d="M50 0C54 36 64 46 100 50C64 54 54 64 50 100C46 64 36 54 0 50C36 46 46 36 50 0Z"
                    fill="var(--lumeris-clay)"
                  />
                </svg>
                <p className="font-display text-2xl sm:text-3xl text-charcoal leading-snug">
                  {BRAND.subTagline}
                </p>
              </div>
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
              <div key={s.num} className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <span className="md:col-span-2 font-mono text-xs text-clay-ink">Stage {s.num}</span>
                <h3 className="md:col-span-3 font-display text-2xl text-charcoal">{s.title}</h3>
                <p className="md:col-span-4 text-sm text-on-surface-variant leading-relaxed">{s.summary}</p>
                <div className="md:col-span-3 md:text-right">
                  <span className="font-mono text-[11px] font-semibold text-charcoal bg-lime px-3 py-1 rounded-full">
                    {s.deliverable}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="governance" className="bg-ivory py-16 lg:py-24 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-5 lg:px-10 flex flex-col gap-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
            Governance &amp; Privacy
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-charcoal">
            Australian Privacy Principles &amp; Clear SOW Ownership
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            Lumeris IT structures engagements around documented Statements of Work, least-privilege credential hygiene, alignment with the Australian Privacy Principles (APPs), and clean source-code and infrastructure handover upon completion.
          </p>
          <div>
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
