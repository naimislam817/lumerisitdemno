import { useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, Send } from 'lucide-react';
import { BRAND, SERVICES } from '../data/agency';

interface QuickReceipt {
  refId: string;
  topic: string;
  email: string;
  summary: string;
}

export function QuickContactForm() {
  const [topic, setTopic] = useState(SERVICES[0].title);
  const [email, setEmail] = useState('');
  const [summary, setSummary] = useState('');
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<QuickReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    const cleanSummary = summary.trim();
    if (!cleanEmail.includes('@') || cleanSummary.length < 10) {
      setError('Please enter a valid business email and a short note (at least 10 characters).');
      return;
    }
    setError('');
    setReceipt({
      refId: `LMR-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      topic,
      email: cleanEmail,
      summary: cleanSummary,
    });
  };

  const copyBrief = async () => {
    if (!receipt) return;
    const text = `[${receipt.refId}] Help with: ${receipt.topic}\nEmail: ${receipt.email}\n\n${receipt.summary}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard ignored */
    }
  };

  if (receipt) {
    return (
      <div className="panel-fade bg-surface border border-outline rounded-[18px] p-6 sm:p-8 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-6 h-6 text-forest shrink-0" />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-clay-ink">
              Brief Prepared · Ref {receipt.refId}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl text-charcoal">Ready to Send</h3>
          </div>
        </div>
        <p className="text-sm text-on-surface-variant leading-relaxed">
          Your quick brief is formatted below. Dispatch it via your email app, or copy it to paste into Fiverr, Upwork, or webmail.
        </p>
        <div className="bg-mist border border-outline p-4 rounded-sm text-xs sm:text-sm flex flex-col gap-1">
          <p><strong>Need help with:</strong> {receipt.topic}</p>
          <p><strong>Business email:</strong> {receipt.email}</p>
          <p className="pt-1 text-on-surface-variant">{receipt.summary}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${BRAND.email}?subject=${encodeURIComponent(
              `[${receipt.refId}] ${receipt.topic}`,
            )}&body=${encodeURIComponent(`From: ${receipt.email}\n\n${receipt.summary}`)}`}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-sm bg-forest text-white text-sm font-semibold hover:bg-forest-deep"
          >
            <Send className="w-4 h-4 text-lime" />
            <span>Open in Email Client</span>
          </a>
          <button
            type="button"
            onClick={copyBrief}
            className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] rounded-sm border border-outline bg-ivory text-charcoal text-sm font-semibold hover:border-forest cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-forest" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy Brief'}</span>
          </button>
          <button
            type="button"
            onClick={() => setReceipt(null)}
            className="text-xs font-semibold text-on-surface-variant hover:text-charcoal underline ml-auto cursor-pointer"
          >
            Edit Note
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface border border-outline rounded-[18px] p-6 sm:p-8 flex flex-col gap-4">
      {error && (
        <p className="p-3 rounded-sm bg-red-50 border border-red-200 text-xs sm:text-sm text-red-900">
          {error}
        </p>
      )}

      <div>
        <label htmlFor="quick-topic" className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-1.5">
          1. What do you need help with?
        </label>
        <select
          id="quick-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full min-h-[44px] border border-outline bg-ivory/60 px-3 py-2.5 text-base sm:text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
        >
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Small Remote Task / Urgent Fix">Small Remote Task / Urgent Fix</option>
          <option value="Partnership / Strategic Enquiry">Partnership / Strategic Enquiry</option>
        </select>
      </div>

      <div>
        <label htmlFor="quick-email" className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-1.5">
          2. Business email
        </label>
        <input
          id="quick-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com.au"
          className="w-full min-h-[44px] border border-outline bg-ivory/60 px-3 py-2.5 text-base sm:text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
        />
      </div>

      <div>
        <label htmlFor="quick-summary" className="block font-mono text-[11px] uppercase tracking-wider text-on-surface-variant mb-1.5">
          3. Brief project description
        </label>
        <textarea
          id="quick-summary"
          rows={3}
          required
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Tell us what you are building, fixing, or integrating..."
          className="w-full border border-outline bg-ivory/60 px-3 py-2.5 text-base sm:text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-clay"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-sm bg-forest text-white text-sm font-semibold hover:bg-forest-deep transition-colors cursor-pointer w-full sm:w-auto"
        >
          <span>Prepare Quick Brief</span>
          <Send className="w-4 h-4 text-lime" />
        </button>
        <a
          href="#project-planner"
          className="text-xs font-semibold text-forest hover:underline"
        >
          Need to specify scope &amp; industry? Use Detailed Planner ↓
        </a>
      </div>
    </form>
  );
}
