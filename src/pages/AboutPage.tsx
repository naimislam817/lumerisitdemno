import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { BRAND, PROCESS_STAGES } from '../data/agency';

export default function AboutPage() {
  return (
    <>
      <section className="bg-surface border-b border-outline py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
              Philosophy · {BRAND.domain}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-on-surface">
              Technology Should Work for People.
            </h1>
            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
              Lumeris IT is an Australian-based, remote-first technology consultancy serving clients globally through direct contracts, Fiverr, and Upwork—combining senior human ownership with AI-powered execution speed.
            </p>
            <div className="border-t border-outline pt-5 flex flex-col gap-4">
              {[
                ['Human-Led Expertise', 'Senior consultants own architecture, security, network design, QA, and every client call.'],
                ['AI-Powered Execution', 'AI accelerates scaffolding and automation workflows while humans verify every line.'],
                ['Outcome-Focused Delivery', 'From 2-hour remote fixes to enterprise ERPs, every engagement targets measurable clarity.'],
              ].map(([title, desc]) => (
                <div key={title} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-signature-gold mt-2 shrink-0" />
                  <div>
                    <h2 className="font-title text-base font-semibold text-on-surface">{title}</h2>
                    <p className="text-sm text-on-surface-variant">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-warm-white border border-outline rounded-md p-2">
              <div className="lr-panel aspect-video rounded-sm relative flex flex-col items-center justify-center p-8 text-center overflow-hidden">
                <svg className="lr-twinkle w-28 h-28 opacity-90 mb-3" viewBox="0 0 100 100" aria-hidden="true">
                  <path
                    d="M50 0C54 36 64 46 100 50C64 54 54 64 50 100C46 64 36 54 0 50C36 46 46 36 50 0Z"
                    fill="#D6A83D"
                  />
                </svg>
                <p className="font-title text-lg sm:text-xl font-semibold text-on-surface">
                  {BRAND.subTagline}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="bg-warm-white border-b border-outline py-14 lg:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-8">
          <div>
            <h2 className="font-headline text-3xl font-bold text-on-surface">Five-Stage Delivery Framework</h2>
            <p className="text-sm sm:text-base text-on-surface-variant mt-1">
              Every project or remote retainer follows the same transparent engineering rhythm.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {PROCESS_STAGES.map((s) => (
              <div key={s.num} className="bg-surface border border-outline rounded-md p-5 flex flex-col justify-between gap-3">
                <div>
                  <span className="text-[11px] uppercase tracking-widest font-semibold text-on-surface-variant">
                    Stage {s.num}
                  </span>
                  <h3 className="font-title text-lg font-semibold text-on-surface mt-1">{s.title}</h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant mt-2">{s.summary}</p>
                </div>
                <span className="text-[11px] font-semibold text-on-gold-tint bg-gold-tint px-2.5 py-1 rounded-full w-fit">
                  {s.output}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="governance" className="bg-surface py-14 lg:py-20 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-5 lg:px-10 flex flex-col gap-6">
          <h2 className="font-headline text-3xl font-bold text-on-surface">Australian &amp; Global Governance</h2>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            Lumeris IT aligns engagements with the Australian Privacy Principles (APPs), documented Statements of Work (SOWs), strict source-code ownership transfer on completion, and clear AEST/AWST + international async collaboration windows.
          </p>
          <div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-section"
            >
              <span>Book a Discovery Call</span>
              <ArrowRight className="w-4 h-4 text-signature-gold" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
