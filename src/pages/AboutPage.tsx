import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { BRAND, HUMAN_STORY_PILLARS, PROCESS_STAGES, TRUST_PILLARS } from '../data/agency';
import { PageHeroBanner, SpotlightCard, StarMark } from '../components/MotionPrimitives';
import { Reveal } from '../components/Reveal';

export default function AboutPage() {
  return (
    <>
      <PageHeroBanner
        eyebrow={`Our Studio · ${BRAND.domain}`}
        title={
          <>
            Technology is built by people.{' '}
            <span className="font-serif italic font-normal text-[1.12em] text-gradient-starlight">
              It should work for people.
            </span>
          </>
        }
        description="Too many businesses get caught between bloated agencies that overcomplicate straightforward jobs and anonymous freelancers who disappear after launch. Lumeris IT operates remotely from Australia so businesses and founders everywhere can work directly with calm, accountable engineers."
      />

      <section className="bg-ivory border-b border-outline py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="divide-y divide-outline border-y border-outline">
              {HUMAN_STORY_PILLARS.map((p) => (
                <div key={p.num} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <span className="sm:col-span-2 font-mono text-xs font-semibold text-sapphire">{p.num}</span>
                  <div className="sm:col-span-10">
                    <h2 className="font-display text-lg font-semibold text-charcoal">{p.title}</h2>
                    <p className="text-sm text-on-surface-variant mt-1 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5 lg:sticky lg:top-28">
            <div className="rounded-[24px] overflow-hidden border border-[#8fb2e6]/30 editorial-plate p-10 text-center flex flex-col items-center justify-center aspect-[4/4] shadow-2xl">
              <StarMark className="w-20 h-20 mb-6" />
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#fff8eb] leading-snug">
                {BRAND.promise}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#a3c0e8] mt-4">
                {BRAND.subTagline}
              </p>
            </div>

            <div className="rounded-[20px] bg-mist border border-outline p-6 flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-clay-ink">
                Leadership &amp; Founder Profile
              </span>
              <h2 className="font-display text-2xl font-semibold text-charcoal">Human Ownership</h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Every Lumeris IT engagement is overseen directly by engineering leadership—from initial scoping call through production handover. Approved founder portrait and biography will appear here once supplied.
              </p>
              <Link
                to="/partnerships"
                className="text-xs font-semibold text-sapphire hover:underline pt-1 w-fit"
              >
                View Company &amp; Partnerships Briefing →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Reveal>
        <section id="process" className="bg-mist border-b border-outline py-16 lg:py-24 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-sapphire font-medium">
                Delivery Framework
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal mt-2 tracking-tight">
                Five deliberate stages from discovery to support.
              </h2>
            </div>
            <div className="rounded-[22px] bg-surface border border-outline divide-y divide-outline overflow-hidden">
              {PROCESS_STAGES.map((s) => (
                <div key={s.num} className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                  <span className="md:col-span-2 font-mono text-xs font-semibold text-clay-ink pt-1">Stage {s.num}</span>
                  <h3 className="md:col-span-2 font-display text-2xl font-semibold text-charcoal">{s.title}</h3>
                  <div className="md:col-span-5 text-sm text-on-surface-variant leading-relaxed flex flex-col gap-1.5">
                    <p>{s.whatHappens}</p>
                    <p className="text-xs text-charcoal">
                      <strong>You contribute:</strong> {s.clientContributes}
                    </p>
                  </div>
                  <div className="md:col-span-3 md:text-right flex flex-col md:items-end gap-1.5">
                    <span className="font-mono text-[11px] font-semibold text-[#070d19] bg-lime px-3 py-1 rounded-full w-fit">
                      {s.lumerisDelivers}
                    </span>
                    <span className="text-xs text-on-surface-variant">{s.stayInformed}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <section id="governance" className="bg-ivory py-16 lg:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-8">
          <div className="max-w-3xl flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-sapphire font-medium">
              Trust, Ownership &amp; Handover
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-charcoal tracking-tight">
              Clear scopes, client-owned accounts, and clean documentation.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST_PILLARS.map((t, idx) => (
              <SpotlightCard
                key={t.title}
                className="rounded-[18px] bg-surface border border-outline p-6 flex flex-col gap-2"
              >
                <span className="font-mono text-xs font-semibold text-clay-ink">0{idx + 1}</span>
                <h3 className="font-display text-base font-semibold text-charcoal">{t.title}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">{t.desc}</p>
              </SpotlightCard>
            ))}
          </div>

          <div className="pt-4">
            <Link
              to="/contact"
              className="btn-shimmer inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-forest text-white text-sm font-semibold hover:bg-sapphire transition-colors shadow-md"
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
