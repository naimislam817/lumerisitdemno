import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES, SERVICES, type EngagementType } from '../data/agency';

const ENGAGEMENTS: { id: EngagementType; subtitle: string }[] = [
  { id: 'Focused Remote Task', subtitle: 'Targeted fix, patch, or milestone' },
  { id: 'End-to-End Build', subtitle: 'Complete website, store, ERP, or network' },
  { id: 'Advisory & Audit', subtitle: 'Architecture, scoping & roadmap' },
  { id: 'Ongoing Partnership', subtitle: 'Continuous iteration & support' },
];

const OBJECTIVES = [
  'Launch Digital Presence',
  'Automate Manual Workflows',
  'Unify Inventory & Billing',
  'Modernise Legacy Tools',
  'Harden Cloud & Networks',
];

const TIMELINES = [
  'Discovery & Scoping First',
  'Targeted Near-Term Sprint',
  'Staged Multi-Phase Rollout',
  'Ongoing Monthly Rhythm',
];

export function ScopeEstimator() {
  const [engagement, setEngagement] = useState<EngagementType>('End-to-End Build');
  const [serviceSlug, setServiceSlug] = useState(SERVICES[0].slug);
  const [industrySlug, setIndustrySlug] = useState(INDUSTRIES[0].slug);
  const [channel, setChannel] = useState<'Direct (lumerisit.com.au)' | 'Fiverr' | 'Upwork'>('Direct (lumerisit.com.au)');
  const [objectives, setObjectives] = useState<string[]>(['Launch Digital Presence']);
  const [timeline, setTimeline] = useState(TIMELINES[0]);
  const [notes, setNotes] = useState('');

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.slug === serviceSlug) ?? SERVICES[0],
    [serviceSlug],
  );
  const selectedIndustry = useMemo(
    () => INDUSTRIES.find((i) => i.slug === industrySlug) ?? INDUSTRIES[0],
    [industrySlug],
  );

  const toggleObjective = (obj: string) => {
    setObjectives((prev) =>
      prev.includes(obj) ? (prev.length > 1 ? prev.filter((item) => item !== obj) : prev) : [...prev, obj],
    );
  };

  const composedBrief = useMemo(() => {
    const objText = objectives.join(', ');
    const extra = notes.trim() ? `\nNotes: ${notes.trim()}` : '';
    return `Engagement: ${engagement} via ${channel}\nService: ${selectedService.title}\nIndustry: ${selectedIndustry.name}\nObjectives: ${objText}\nTimeline Preference: ${timeline}${extra}`;
  }, [engagement, channel, selectedService, selectedIndustry, objectives, timeline, notes]);

  const contactHref = `/contact?tier=${encodeURIComponent(engagement)}&service=${encodeURIComponent(
    selectedService.title,
  )}&industry=${encodeURIComponent(selectedIndustry.name)}&channel=${encodeURIComponent(
    channel,
  )}&brief=${encodeURIComponent(composedBrief)}`;

  return (
    <div className="bg-surface border border-outline p-5 sm:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pb-6 sm:pb-8 border-b border-outline items-end">
        <div className="lg:col-span-7">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-clay-ink">
            Interactive Project Planner
          </span>
          <h3 className="font-display text-3xl sm:text-4xl text-charcoal mt-1">
            Shape your project brief.
          </h3>
        </div>
        <p className="lg:col-span-5 text-sm text-on-surface-variant leading-relaxed">
          Select your parameters to compose a structured brief for discovery—with zero automated pricing estimates or artificial guarantees.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div>
            <span className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-2.5">
              01 · Engagement Type
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ENGAGEMENTS.map((item) => {
                const active = engagement === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setEngagement(item.id)}
                    className={`text-left p-3.5 border transition-colors cursor-pointer ${
                      active
                        ? 'bg-forest text-white border-forest'
                        : 'bg-ivory/60 text-charcoal border-outline hover:border-forest'
                    }`}
                  >
                    <p className="text-sm font-semibold">{item.id}</p>
                    <p className={`text-xs mt-0.5 ${active ? 'text-sage' : 'text-on-surface-variant'}`}>
                      {item.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="plan-service" className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-1.5">
                02 · Required Service
              </label>
              <select
                id="plan-service"
                value={serviceSlug}
                onChange={(e) => setServiceSlug(e.target.value)}
                className="w-full min-h-[44px] border border-outline bg-ivory/60 px-3 py-2.5 text-base sm:text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
              >
                {SERVICES.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.num} — {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="plan-industry" className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-1.5">
                03 · Industry Context
              </label>
              <select
                id="plan-industry"
                value={industrySlug}
                onChange={(e) => setIndustrySlug(e.target.value)}
                className="w-full min-h-[44px] border border-outline bg-ivory/60 px-3 py-2.5 text-base sm:text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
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
            <span className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-2">
              04 · Project Objectives
            </span>
            <div className="flex flex-wrap gap-2">
              {OBJECTIVES.map((obj) => {
                const active = objectives.includes(obj);
                return (
                  <button
                    key={obj}
                    type="button"
                    onClick={() => toggleObjective(obj)}
                    className={`px-3.5 py-2 min-h-[38px] rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-lime text-charcoal border-forest'
                        : 'bg-surface text-on-surface-variant border-outline hover:border-forest'
                    }`}
                  >
                    {obj}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="plan-timeline" className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-1.5">
                05 · Expected Timeline
              </label>
              <select
                id="plan-timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full min-h-[44px] border border-outline bg-ivory/60 px-3 py-2.5 text-base sm:text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
              >
                {TIMELINES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="plan-channel" className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-1.5">
                06 · Hiring Channel
              </label>
              <select
                id="plan-channel"
                value={channel}
                onChange={(e) => setChannel(e.target.value as typeof channel)}
                className="w-full min-h-[44px] border border-outline bg-ivory/60 px-3 py-2.5 text-base sm:text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
              >
                <option value="Direct (lumerisit.com.au)">Direct (lumerisit.com.au)</option>
                <option value="Fiverr">Fiverr Milestone</option>
                <option value="Upwork">Upwork Contract</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="plan-notes" className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-1.5">
              07 · Additional Requirements
            </label>
            <textarea
              id="plan-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Existing systems, integrations (Xero, Shopify, POS), or branch requirements..."
              className="w-full border border-outline bg-ivory/60 px-3 py-2.5 text-base sm:text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
            />
          </div>
        </div>

        <div className="lg:col-span-5 bg-forest text-ivory p-7 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-sage/25 pb-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-lime">
                Live Project Brief
              </span>
              <span className="font-mono text-[11px] text-sage">{selectedService.num}</span>
            </div>

            <div className="flex flex-col gap-3.5 text-sm divide-y divide-sage/20">
              <div className="pb-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-sage">Engagement &amp; Channel</p>
                <p className="font-semibold text-ivory mt-0.5">{engagement} · {channel}</p>
              </div>
              <div className="pt-2 pb-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-sage">Focus Area</p>
                <p className="font-semibold text-ivory mt-0.5">{selectedService.title}</p>
                <p className="text-xs text-sage mt-0.5">Sector: {selectedIndustry.name}</p>
              </div>
              <div className="pt-2 pb-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-sage">Selected Objectives</p>
                <p className="text-xs text-ivory mt-1">{objectives.join(' · ')}</p>
              </div>
              <div className="pt-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-sage">Recommended Deliverables</p>
                <ul className="mt-1.5 flex flex-col gap-1 text-xs text-sage">
                  {selectedService.deliverables.map((d) => (
                    <li key={d}>— {d}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-3 border-t border-sage/25">
            <p className="text-[11px] text-sage">
              Scope, milestones, and investment are confirmed in writing after discovery.
            </p>
            <Link
              to={contactHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm bg-lime text-charcoal text-sm font-semibold hover:brightness-95 transition"
            >
              <span>Continue With This Brief</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
