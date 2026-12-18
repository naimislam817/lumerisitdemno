import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { BRAND, PROCESS_STAGES, WORKING_PRINCIPLES } from '../data/agency';

export default function AboutPage() {
  return (
    <>
      <section className="bg-ivory border-b border-outline py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-mono text-xs uppercase tracking-widest text-clay font-medium">
              Philosophy · {BRAND.domain}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-charcoal">
              Technology should serve people, not complicate work.
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
              Lumeris IT is an Australian-based, remote-first technology studio serving clients locally and globally via direct engagements, Fiverr, and Upwork—pairing senior human ownership with AI-accelerated engineering.
            </p>
            <div className="border-t border-outline pt-5 flex flex-col gap-4">
              {WORKING_PRINCIPLES.map((p) => (
                <div key={p.title} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-clay mt-2 shrink-0" />
                  <div>
                    <h2 className="font-title text-base font-bold text-charcoal">{p.title}</h2>
                    <p className="text-sm text-on-surface-variant">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-surface border border-outline rounded-md p-2.5">
              <div className="lr-panel aspect-[16/10] rounded-sm relative flex flex-col items-center justify-center p-8 text-center overflow-hidden">
                <svg className="lr-twinkle w-24 h-24 opacity-90 mb-3" viewBox="0 0 100 100" aria-hidden="true">
                  <path
                    d="M50 0C54 36 64 46 100 50C64 54 54 64 50 100C46 64 36 54 0 50C36 46 46 36 50 0Z"
                    fill="var(--lumeris-clay)"
                  />
                </svg>
                <p className="font-display text-2xl text-charcoal">{BRAND.subTagline}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="bg-mist border-b border-outline py-14 lg:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-clay font-medium">
              Delivery Framework
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-charcoal mt-1">
              Five transparent stages from discovery to support.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {PROCESS_STAGES.map((s) => (
              <div key={s.num} className="bg-surface border border-outline rounded-md p-5 flex flex-col justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-on-surface-variant">
                    Stage {s.num}
                  </span>
                  <h3 className="font-title text-lg font-bold text-charcoal mt-1">{s.title}</h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant mt-2 leading-relaxed">{s.summary}</p>
                </div>
                <span className="font-mono text-[11px] font-semibold text-charcoal bg-lime px-2.5 py-1 rounded-full w-fit">
                  {s.deliverable}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="governance" className="bg-ivory py-14 lg:py-20 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-5 lg:px-10 flex flex-col gap-6">
          <span className="font-mono text-xs uppercase tracking-widest text-clay font-medium">
            Governance &amp; Privacy
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-charcoal">
            Australian Privacy Principles &amp; Clear SOW Ownership
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            Lumeris IT structures client engagements around documented Statements of Work, least-privilege credential hygiene, alignment with the Australian Privacy Principles (APPs), and straightforward source-code and infrastructure handover upon completion.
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
