import { Form, useActionData, useSearchParams, type ActionFunctionArgs } from 'react-router';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { BRAND, SERVICES } from '../data/agency';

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
  const tier = String(fd.get('tier') ?? 'Full Build');
  const channel = String(fd.get('channel') ?? 'Direct (.com.au)');
  const service = String(fd.get('service') ?? SERVICES[0].title);
  const details = String(fd.get('details') ?? '').trim();

  if (!name || !email.includes('@') || details.length < 10) {
    return { ok: false, error: 'Please provide your name, a valid email, and at least a short project brief.' };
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

  const defaultTier = params.get('tier') ?? 'Full Build';
  const defaultService = params.get('service') ?? SERVICES[0].title;
  const defaultChannel = params.get('channel') ?? 'Direct';
  const defaultIndustry = params.get('industry');

  return (
    <section className="bg-warm-white py-14 lg:py-20">
      <div className="max-w-5xl mx-auto px-5 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 flex flex-col gap-5">
          <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
            Start an Engagement
          </span>
          <h1 className="font-display text-4xl font-bold tracking-tight text-on-surface">
            Let&apos;s Ship Your Next Solution.
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            Share your task, storefront, ERP, or network goals. We reply with a clear next step within 1 business day (AEST/AWST).
          </p>

          <div className="bg-surface border border-outline rounded-md p-5 flex flex-col gap-3 text-sm">
            <div className="flex items-center gap-2 font-semibold text-on-surface">
              <Mail className="w-4 h-4 text-signature-gold" />
              <a href={`mailto:${BRAND.email}`} className="hover:underline">
                {BRAND.email}
              </a>
            </div>
            <p className="text-xs text-on-surface-variant">
              Available for direct Australian contracts ({BRAND.domain}), Fiverr milestones, and Upwork agency sprints.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-surface border border-outline rounded-md p-6 sm:p-8 shadow-sm">
          {actionData?.ok && actionData.summary ? (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2.5 text-on-surface">
                <CheckCircle2 className="w-6 h-6 text-signature-gold shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-on-surface-variant">
                    Brief Prepared · Ref {actionData.refId}
                  </p>
                  <h2 className="font-headline text-2xl font-bold">Ready for Kickoff</h2>
                </div>
              </div>
              <p className="text-sm text-on-surface-variant">
                Your structured brief has been validated locally. Click below to dispatch it directly via your email client, or copy your reference ID ({actionData.refId}) when messaging us on Fiverr or Upwork.
              </p>
              <div className="bg-warm-white border border-outline rounded-sm p-4 text-xs sm:text-sm flex flex-col gap-1.5">
                <p><strong>Mode:</strong> {actionData.summary.tier} ({actionData.summary.channel})</p>
                <p><strong>Capability:</strong> {actionData.summary.service}</p>
                <p><strong>Client:</strong> {actionData.summary.name} ({actionData.summary.email})</p>
                <p className="pt-1 text-on-surface-variant">{actionData.summary.details}</p>
              </div>
              <a
                href={`mailto:${BRAND.email}?subject=${encodeURIComponent(
                  `[${actionData.refId}] ${actionData.summary.tier}: ${actionData.summary.service}`,
                )}&body=${encodeURIComponent(
                  `Name: ${actionData.summary.name}\nChannel: ${actionData.summary.channel}\n\n${actionData.summary.details}`,
                )}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-section w-fit"
              >
                <Send className="w-4 h-4 text-signature-gold" />
                <span>Send via Email Client</span>
              </a>
            </div>
          ) : (
            <Form method="post" className="flex flex-col gap-4">
              {actionData?.error && (
                <p className="p-3 rounded-sm bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800">
                  {actionData.error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    placeholder="Alex Morgan"
                    className="w-full rounded-sm border border-outline bg-warm-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-signature-gold"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">
                    Work Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="alex@company.com.au"
                    className="w-full rounded-sm border border-outline bg-warm-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-signature-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="tier" className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">
                    Engagement Mode
                  </label>
                  <select
                    id="tier"
                    name="tier"
                    defaultValue={defaultTier}
                    className="w-full rounded-sm border border-outline bg-warm-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-signature-gold"
                  >
                    <option value="Quick Task">Quick Remote Task (24–72h)</option>
                    <option value="Full Build">Full Project Build (Fixed SOW)</option>
                    <option value="Retainer">Managed Monthly Retainer</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="channel" className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">
                    Preferred Channel
                  </label>
                  <select
                    id="channel"
                    name="channel"
                    defaultValue={defaultChannel}
                    className="w-full rounded-sm border border-outline bg-warm-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-signature-gold"
                  >
                    <option value="Direct">Direct (lumerisit.com.au)</option>
                    <option value="Fiverr">Fiverr Order / Custom Offer</option>
                    <option value="Upwork">Upwork Contract</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">
                  Primary Service / Solution
                </label>
                <input
                  id="service"
                  name="service"
                  defaultValue={
                    defaultIndustry ? `${defaultService} (${defaultIndustry})` : defaultService
                  }
                  className="w-full rounded-sm border border-outline bg-warm-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-signature-gold"
                />
              </div>

              <div>
                <label htmlFor="details" className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1">
                  Project or Task Brief
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  required
                  placeholder="Describe what you need built or fixed (e.g., boutique storefront + Shopify stock sync, pharmacy refill portal, custom ERP, office VPN/network, or urgent React bug fix)..."
                  className="w-full rounded-sm border border-outline bg-warm-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-signature-gold"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-section transition-colors cursor-pointer"
              >
                <span>Generate &amp; Submit Brief</span>
                <Send className="w-4 h-4 text-signature-gold" />
              </button>
            </Form>
          )}
        </div>
      </div>
    </section>
  );
}
