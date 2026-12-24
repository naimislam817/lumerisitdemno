import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowRight, Search, X } from 'lucide-react';
import { INDUSTRIES, PROJECTS, SERVICES } from '../data/agency';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface CommandItem {
  label: string;
  group: string;
  to: string;
  keywords: string;
}

const ITEMS: CommandItem[] = [
  { label: 'Home — Lumeris IT Overview', group: 'Pages', to: '/', keywords: 'home agency australia' },
  { label: 'Services — A to Z IT & Remote Tasks', group: 'Pages', to: '/services', keywords: 'services tasks fiverr upwork' },
  { label: 'Industries — Boutique, Pharmacy, Retail & ERP', group: 'Pages', to: '/industries', keywords: 'industries boutique pharmacy retail' },
  { label: 'Our Work — Interactive Case Studies', group: 'Pages', to: '/work', keywords: 'portfolio projects demos' },
  { label: 'About & Process', group: 'Pages', to: '/about', keywords: 'about process governance story' },
  { label: 'Partnerships & Investors — Company Briefing', group: 'Pages', to: '/partnerships', keywords: 'partners investors company roadmap traction' },
  { label: 'Start a Project / Submit Brief', group: 'Pages', to: '/contact', keywords: 'contact quote brief hire' },
  ...SERVICES.map((s) => ({
    label: s.title,
    group: 'Services',
    to: `/services#${s.slug}`,
    keywords: `${s.short} ${s.stack.join(' ')}`,
  })),
  ...INDUSTRIES.map((i) => ({
    label: i.name,
    group: 'Industries',
    to: `/industries#${i.slug}`,
    keywords: i.summary,
  })),
  ...PROJECTS.map((p) => ({
    label: p.title,
    group: 'Work',
    to: `/work?project=${p.id}`,
    keywords: `${p.category} ${p.stack.join(' ')}`,
  })),
];

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ITEMS.slice(0, 8);
    return ITEMS.filter((item) =>
      `${item.label} ${item.group} ${item.keywords}`.toLowerCase().includes(q),
    ).slice(0, 10);
  }, [query]);

  if (!open) return null;

  const go = (to: string) => {
    onClose();
    navigate(to);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#050a14]/70 backdrop-blur-md flex items-start justify-center pt-20 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation"
    >
      <div
        className="modal-enter w-full max-w-xl rounded-2xl glass-dark border border-[#8fb2e6]/25 shadow-2xl overflow-hidden text-ivory"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/12 bg-white/[0.03]">
          <Search className="w-4 h-4 text-[#f6d57a] shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && results[0]) go(results[0].to);
            }}
            placeholder="Jump to a service (ERP, Pharmacy, Boutique, Networks, Tasks)..."
            className="w-full bg-transparent text-sm text-[#fff8eb] placeholder:text-[#8fb2e6]/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick jump"
            className="p-1.5 rounded-lg text-[#a3c0e8] hover:text-[#fff8eb] hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-white/8">
          {results.length === 0 ? (
            <p className="p-5 text-sm text-[#a3c0e8]">No matches found. Try &quot;ERP&quot;, &quot;Boutique&quot;, &quot;Pharmacy&quot;, or &quot;Networks&quot;.</p>
          ) : (
            results.map((item) => (
              <button
                key={`${item.group}-${item.label}`}
                type="button"
                onClick={() => go(item.to)}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-white/[0.07] transition-colors cursor-pointer"
              >
                <div>
                  <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#f6d57a]">
                    {item.group}
                  </span>
                  <p className="text-sm font-medium text-[#fff8eb]">{item.label}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#8fb2e6] shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
