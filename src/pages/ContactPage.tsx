import { useState } from 'react';
import { Form, useActionData, useSearchParams, type ActionFunctionArgs } from 'react-router';
import { Check, CheckCircle2, Copy, Mail, Send } from 'lucide-react';
import { BRAND, SERVICES } from '../data/agency';
import { PageHeroBanner } from '../components/MotionPrimitives';

interface BriefReceipt {
  ok: boolean;
  refId?: string;
  error?: string;
  summary?: {
    name: string;
    email: string;
    tier: string;
    channel: string;
    service: string;
    details: string;
  };
}

export async function contactAction({ request }: ActionFunctionArgs): Promise<BriefReceipt> {
  const fd = await request.formData();
  const name = String(fd.get('name') ?? '').trim();
  const email = String(fd.get('email') ?? '').trim();
  const tier = String(fd.get('tier') ?? 'End-to-End Build');
  const channel = String(fd.get('channel') ?? 'Direct (lumerisit.com.au)');
  const service = String(fd.get('service') ?? SERVICES[0].title);
  const details = String(fd.get('details') ?? '').trim();

  if (!name || !email.includes('@') || details.length < 10) {
    return {
      ok: false,
      error: 'Please enter your name, a valid email address, and a brief note on what you are building.',
    };
  }

  const refId = `LMR-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  return {
    ok: true,
    refId,
    summary: { name, email, tier, channel, service, details },
  };
}

export default function ContactPage() {
  const [params] = useSearchParams();
  const actionData = useActionData() as BriefReceipt | undefined;
  const [copied, setCopied] = useState(false);

  const defaultTier = params.get('tier') ?? 'End-to-End Build';
  const defaultService = params.get('service') ?? SERVICES[0].title;
  const defaultChannel = params.get('channel') ?? 'Direct (lumerisit.com.au)';
  const defaultIndustry = params.get('industry');
  const defaultAudience = params.get('audience');
  const defaultBrief =
    params.get('brief') ??
    (defaultAudience ? `Pathway: ${defaultAudience}\n` : '');

  const copyBrief = async () => {
    if (!actionData?.summary || !actionData.refId) return;
    const text = `[${actionData.refId}] ${actionData.summary.tier} via ${actionData.summary.channel}\nCapability: ${actionData.summary.service}\nFrom: ${actionData.summary.name} (${actionData.summary.email})\n\n${actionData.summary.details}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore clipboard error */
    }
  };

  return (
    <>
      <PageHeroBanner
        eyebrow="Start a Conversation"
        title={
          <>
            Let&apos;s make something{' '}
            <span className="font-serif italic font-normal text-[1.12em] text-gradient-starlight">
              meaningful.
            </span>
          </>
        }
        description="Tell us what is slowing your week down or what you want to launch next—whether it is a quick remote fix, a boutique or pharmacy site, a custom ERP, or an office network. A real engineer reads and replies to every note."
      />

      <section className="bg-ivory py-14 lg:py-24">
        <div className="max-w-5xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-[20px] bg-surface border border-outline p-6 flex flex-col gap-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-sapphire font-semibold">
                What Happens Next
              </p>
              <ol className="flex flex-col gap-3.5 text-xs sm:text-sm text-on-surface-variant">
                <li>
                  <strong className="text-charcoal">1. Plain-English review:</strong> We read your brief and reply with clarifying questions or practical options—no obligation.
                </li>
                <li>
                  <strong className="text-charcoal">2. Right-sized engagement:</strong> Start with a single remote task, a Fiverr/Upwork milestone, or a fixed-scope SOW.
                </li>
                <li>
                  <strong className="text-charcoal">3. Direct engineer access:</strong> Work with the person building your system across AEST/AWST or async global updates.
                </li>
              </ol>
            </div>

            <div className="rounded-[20px] bg-mist border border-outline p-6 flex flex-col gap-2.5 text-sm">
              <div className="flex items-center gap-2 font-semibold text-charcoal">
                <Mail className="w-4 h-4 text-clay" />
                <a href={`mailto:${BRAND.email}`} className="hover:underline">
                  {BRAND.email}
                </a>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Australian remote-first studio ({BRAND.domain}) · Direct, Fiverr &amp; Upwork.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-[24px] bg-surface border border-outline p-6 sm:p-10 shadow-[0_20px_52px_-24px_rgba(11,19,36,0.18)]">
            {actionData?.ok && actionData.summary ? (
              <div className="panel-fade flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-sapphire shrink-0" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-clay-ink">
                      Brief Prepared · Ref {actionData.refId}
                    </p>
                    <h2 className="font-display text-3xl font-semibold text-charcoal">Ready to Send</h2>
                  </div>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Send your formatted brief via your email app below, or copy it in one click to paste into Fiverr, Upwork, or webmail with reference{' '}
                  <span className="font-mono font-semibold text-charcoal">{actionData.refId}</span>.
                </p>
                <div className="bg-mist border border-outline rounded-xl p-4 text-xs sm:text-sm flex flex-col gap-1.5">
                  <p><strong>Engagement:</strong> {actionData.summary.tier} ({actionData.summary.channel})</p>
                  <p><strong>Capability:</strong> {actionData.summary.service}</p>
                  <p><strong>Contact:</strong> {actionData.summary.name} ({actionData.summary.email})</p>
                  <p className="pt-1 whitespace-pre-line text-on-surface-variant">{actionData.summary.details}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${BRAND.email}?subject=${encodeURIComponent(
                      `[${actionData.refId}] ${actionData.summary.tier}: ${actionData.summary.service}`,
                    )}&body=${encodeURIComponent(
                      `Name: ${actionData.summary.name}\nChannel: ${actionData.summary.channel}\n\n${actionData.summary.details}`,
                    )}`}
                    className="btn-shimmer inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-forest text-white text-sm font-semibold hover:bg-sapphire transition-colors"
                  >
                    <Send className="w-4 h-4 text-lime" />
                    <span>Open in Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyBrief}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-outline bg-ivory text-charcoal text-sm font-semibold hover:border-sapphire cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-sapphire" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied Brief' : 'Copy Brief'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <Form method="post" className="flex flex-col gap-4">
                {actionData?.error && (
                  <p className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-900">
                    {actionData.error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-1">
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      placeholder="Alex Morgan"
                      className="w-full min-h-[46px] rounded-xl border border-outline bg-ivory/70 px-3.5 py-2.5 text-base sm:text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-1">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="alex@company.com.au"
                      className="w-full min-h-[46px] rounded-xl border border-outline bg-ivory/70 px-3.5 py-2.5 text-base sm:text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="tier" className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-1">
                      Engagement Type
                    </label>
                    <select
                      id="tier"
                      name="tier"
                      defaultValue={defaultTier}
                      className="w-full min-h-[46px] rounded-xl border border-outline bg-ivory/70 px-3.5 py-2.5 text-base sm:text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
                    >
                      <option value="Focused Remote Task">Focused Remote Task</option>
                      <option value="End-to-End Build">End-to-End Build</option>
                      <option value="Advisory & Audit">Advisory &amp; Audit</option>
                      <option value="Ongoing Partnership">Ongoing Partnership</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="channel" className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-1">
                      Preferred Channel
                    </label>
                    <select
                      id="channel"
                      name="channel"
                      defaultValue={defaultChannel}
                      className="w-full min-h-[46px] rounded-xl border border-outline bg-ivory/70 px-3.5 py-2.5 text-base sm:text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
                    >
                      <option value="Direct (lumerisit.com.au)">Direct (lumerisit.com.au)</option>
                      <option value="Fiverr">Fiverr Milestone</option>
                      <option value="Upwork">Upwork Contract</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-1">
                    Primary Service / Focus
                  </label>
                  <input
                    id="service"
                    name="service"
                    defaultValue={
                      defaultIndustry ? `${defaultService} (${defaultIndustry})` : defaultService
                    }
                    className="w-full min-h-[46px] rounded-xl border border-outline bg-ivory/70 px-3.5 py-2.5 text-base sm:text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
                  />
                </div>

                <div>
                  <label htmlFor="details" className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-1">
                    Project Brief
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={5}
                    required
                    defaultValue={defaultBrief}
                    placeholder="Tell us about your goals, current systems, or what you'd like to build or fix..."
                    className="w-full rounded-xl border border-outline bg-ivory/70 px-3.5 py-2.5 text-base sm:text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-shimmer inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-forest text-white text-sm font-semibold hover:bg-sapphire transition-colors cursor-pointer shadow-md"
                >
                  <span>Prepare &amp; Submit Brief</span>
                  <Send className="w-4 h-4 text-lime" />
                </button>
              </Form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
