import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Check, FileText } from 'lucide-react';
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
    <div className="bg-surface border border-outline rounded-md p-6 sm:p-10 shadow-xs">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-outline">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-clay font-medium">
            Interactive Project Planner
          </span>
          <h3 className="font-display text-3xl sm:text-4xl text-charcoal mt-1">
            Shape Your Project Brief
          </h3>
        </div>
        <p className="text-sm text-on-surface-variant max-w-md">
          Configure your priorities to generate a structured brief you can send straight into our discovery workflow—no automated quotes or inflated claims.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-7">
        {/* Left: Planner Controls */}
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
                    className={`text-left p-3.5 rounded-sm border transition-colors cursor-pointer ${
                      active
                        ? 'bg-forest text-white border-forest'
                        : 'bg-ivory/70 text-charcoal border-outline hover:border-forest'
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
                className="w-full rounded-sm border border-outline bg-ivory/60 px-3 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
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
                className="w-full rounded-sm border border-outline bg-ivory/60 px-3 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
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
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-lime text-charcoal border-forest'
                        : 'bg-surface text-on-surface-variant border-outline hover:border-forest'
                    }`}
                  >
                    {active && <Check className="w-3 h-3 text-forest" />}
                    <span>{obj}</span>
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
                className="w-full rounded-sm border border-outline bg-ivory/60 px-3 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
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
                className="w-full rounded-sm border border-outline bg-ivory/60 px-3 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
              >
                <option value="Direct (lumerisit.com.au)">Direct (lumerisit.com.au)</option>
                <option value="Fiverr">Fiverr Milestone</option>
                <option value="Upwork">Upwork Contract</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="plan-notes" className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-1.5">
              07 · Additional Requirements (Optional)
            </label>
            <textarea
              id="plan-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Existing tools, integrations (Xero, Shopify, POS), or branch requirements..."
              className="w-full rounded-sm border border-outline bg-ivory/60 px-3 py-2 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
            />
          </div>
        </div>

        {/* Right: Live Dynamic Project Brief */}
        <div className="lg:col-span-5 bg-forest text-ivory rounded-md p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-sage/25 pb-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-lime flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> Live Project Brief
              </span>
              <span className="font-mono text-[11px] text-sage">{selectedService.num}</span>
            </div>

            <div className="flex flex-col gap-3 text-sm">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-sage">Engagement &amp; Channel</p>
                <p className="font-semibold text-ivory mt-0.5">{engagement} · {channel}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-sage">Focus Area</p>
                <p className="font-semibold text-ivory mt-0.5">{selectedService.title}</p>
                <p className="text-xs text-sage mt-0.5">Sector: {selectedIndustry.name}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-sage">Key Objectives</p>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {objectives.map((o) => (
                    <span key={o} className="px-2 py-0.5 rounded-full bg-forest-card border border-sage/30 text-[11px] text-ivory">
                      {o}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-sage">Recommended Deliverables</p>
                <ul className="mt-1.5 flex flex-col gap-1 text-xs text-sage">
                  {selectedService.deliverables.map((d) => (
                    <li key={d}>• {d}</li>
                  ))}
                </ul>
              </div>
              {notes.trim() && (
                <div className="p-3 rounded-sm bg-forest-card border border-sage/20 text-xs text-ivory/90">
                  {notes.trim()}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-2 border-t border-sage/25">
            <p className="text-[11px] text-sage">
              Timeline and investment are scoped transparently in writing following discovery.
            </p>
            <Link
              to={contactHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-lime text-charcoal text-sm font-semibold hover:brightness-95 transition"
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
