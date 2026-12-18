import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, CheckCircle2, Clock, Layers } from 'lucide-react';
import { SERVICES, INDUSTRIES, type EngagementTier } from '../data/agency';

const TIERS: { id: EngagementTier; label: string; note: string }[] = [
  { id: 'Quick Task', label: 'Quick Remote Task', note: '24–72h rapid fix / sprint' },
  { id: 'Full Build', label: 'Full Project Build', note: 'Fixed-price A–Z delivery' },
  { id: 'Retainer', label: 'Managed Retainer', note: 'Ongoing IT & dev partner' },
];

export function ScopeEstimator() {
  const [tier, setTier] = useState<EngagementTier>('Full Build');
  const [serviceSlug, setServiceSlug] = useState(SERVICES[0].slug);
  const [industrySlug, setIndustrySlug] = useState(INDUSTRIES[0].slug);
  const [channel, setChannel] = useState<'Direct' | 'Fiverr' | 'Upwork'>('Direct');

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.slug === serviceSlug) ?? SERVICES[0],
    [serviceSlug],
  );

  const estimate = useMemo(() => {
    if (tier === 'Quick Task') return { window: '24 – 72 Hours', model: 'Fixed Sprint / Hourly', handoff: 'Rapid PR + Loom Walkthrough' };
    if (tier === 'Retainer') return { window: 'Monthly SLA', model: 'Dedicated Capacity', handoff: 'Weekly Releases + 24/7 Monitoring' };
    return { window: selectedService.timeline, model: 'Milestone SOW', handoff: 'Full Source + Docs + Deployment' };
  }, [tier, selectedService]);

  const contactQuery = `/contact?tier=${encodeURIComponent(tier)}&service=${encodeURIComponent(
    selectedService.title,
  )}&industry=${encodeURIComponent(industrySlug)}&channel=${encodeURIComponent(channel)}`;

  return (
    <div className="bg-surface border border-outline rounded-md p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-outline">
        <div>
          <span className="font-label text-[11px] uppercase tracking-widest text-on-surface-variant">
            Interactive Scope Estimator
          </span>
          <h3 className="font-title text-xl font-semibold text-on-surface mt-0.5">
            Configure Your Engagement
          </h3>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-gold-tint text-on-gold-tint font-label text-xs font-semibold">
          A–Z Remote Delivery
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div>
            <label className="block font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-2">
              1. Engagement Mode
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {TIERS.map((t) => {
                const active = tier === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTier(t.id)}
                    className={`text-left p-3 rounded-sm border transition-colors cursor-pointer ${
                      active
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-warm-white text-on-surface border-outline hover:border-primary'
                    }`}
                  >
                    <p className="font-label text-sm font-semibold">{t.label}</p>
                    <p className={`text-xs mt-0.5 ${active ? 'text-dark-muted' : 'text-on-surface-variant'}`}>
                      {t.note}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="est-service" className="block font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1.5">
                2. Primary Capability
              </label>
              <select
                id="est-service"
                value={serviceSlug}
                onChange={(e) => setServiceSlug(e.target.value)}
                className="w-full rounded-sm border border-outline bg-warm-white px-3 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-signature-gold"
              >
                {SERVICES.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.num} — {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="est-industry" className="block font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1.5">
                3. Industry / Vertical
              </label>
              <select
                id="est-industry"
                value={industrySlug}
                onChange={(e) => setIndustrySlug(e.target.value)}
                className="w-full rounded-sm border border-outline bg-warm-white px-3 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-signature-gold"
              >
                {INDUSTRIES.map((ind) => (
                  <option key={ind.slug} value={ind.slug}>
                    {ind.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <span className="block font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-2">
              4. Preferred Hiring Channel
            </span>
            <div className="flex flex-wrap gap-2">
              {(['Direct', 'Fiverr', 'Upwork'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setChannel(c)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    channel === c
                      ? 'bg-gold-tint text-on-gold-tint border-signature-gold'
                      : 'bg-surface text-on-surface-variant border-outline hover:border-primary'
                  }`}
                >
                  {c === 'Direct' ? 'Direct (lumerisit.com.au)' : `${c} Milestone`}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-dark-section text-on-dark-section rounded-md p-6 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label text-xs uppercase tracking-widest text-signature-gold">
                Estimated Delivery Plan
              </span>
              <span className="text-xs text-dark-muted">{channel}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 border-y border-white/10 py-4">
              <div>
                <p className="text-xs text-dark-muted flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-signature-gold" /> Turnaround
                </p>
                <p className="font-title text-base font-semibold mt-0.5">{estimate.window}</p>
              </div>
              <div>
                <p className="text-xs text-dark-muted flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-signature-gold" /> Governance
                </p>
                <p className="font-title text-base font-semibold mt-0.5">{estimate.model}</p>
              </div>
            </div>

            <ul className="flex flex-col gap-2 text-xs text-dark-muted">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-signature-gold shrink-0 mt-0.5" />
                <span>{estimate.handoff}</span>
              </li>
              {selectedService.deliverables.slice(0, 2).map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-signature-gold shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            to={contactQuery}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-signature-gold text-on-signature-gold font-label text-sm font-semibold hover:brightness-105 transition"
          >
            <span>Lock This Brief & Start</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
