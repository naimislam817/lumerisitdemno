import { Link } from 'react-router';
import { ArrowUp, Palette } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND, INDUSTRIES, SERVICES } from '../data/agency';
import { AuroraBackdrop } from './MotionPrimitives';

interface FooterProps {
  onOpenStudio?: () => void;
}

export function Footer({ onOpenStudio }: FooterProps) {
  return (
    <footer className="relative bg-[#050a14] text-ivory border-t border-white/10 overflow-hidden">
      <AuroraBackdrop intensity="subtle" showGrid={false} />

      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 flex flex-col gap-4">
          <Link to="/" className="inline-flex items-center w-fit -mt-1.5">
            <BrandLogo size="lg" inverted />
          </Link>
          <p className="font-display text-lg font-medium text-[#fff4da]">{BRAND.tagline}</p>
          <p className="text-sm text-[#9ab5dc] max-w-xs leading-relaxed">
            A human-centred technology and digital product studio. {BRAND.subTagline}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {BRAND.channels.map((ch) => (
              <span
                key={ch}
                className="px-3 py-1 rounded-full bg-white/[0.05] border border-[#8fb2e6]/25 font-mono text-[11px] text-[#b8cef0]"
              >
                {ch}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2.5">
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#f6d57a] mb-1">
            Services
          </h3>
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              to={`/services#${s.slug}`}
              className="text-sm text-[#9ab5dc] hover:text-[#fff4da] transition-colors"
            >
              {s.title}
            </Link>
          ))}
        </div>

        <div className="lg:col-span-2 flex flex-col gap-2.5">
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#f6d57a] mb-1">
            Industries
          </h3>
          {INDUSTRIES.slice(0, 6).map((ind) => (
            <Link
              key={ind.slug}
              to={`/industries#${ind.slug}`}
              className="text-sm text-[#9ab5dc] hover:text-[#fff4da] transition-colors"
            >
              {ind.name}
            </Link>
          ))}
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2.5">
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#f6d57a] mb-1">
            Company &amp; Contact
          </h3>
          {[
            ['/', 'Home'],
            ['/work', 'Our Work'],
            ['/about', 'About & Process'],
            ['/partnerships', 'Partnerships & Investors'],
            ['/contact', 'Start a Conversation'],
          ].map(([to, label]) => (
            <Link key={to} to={to} className="text-sm text-[#9ab5dc] hover:text-[#fff4da] transition-colors">
              {label}
            </Link>
          ))}
          <a href={`mailto:${BRAND.email}`} className="text-sm text-[#fff8eb] hover:text-[#f6d57a] pt-1 transition-colors">
            {BRAND.email}
          </a>
          <span className="font-mono text-xs text-[#8fb2e6]">https://{BRAND.domain}</span>

          <div className="flex flex-wrap items-center gap-2 pt-3">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.04] text-xs text-[#fff8eb] hover:border-[#f5c451]/60 hover:text-[#f6d57a] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
            {onOpenStudio && (
              <button
                type="button"
                onClick={onOpenStudio}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#8fb2e6]/30 bg-white/[0.04] text-xs text-[#b8cef0] hover:border-[#f5c451]/60 hover:text-[#f6d57a] transition-colors cursor-pointer"
              >
                <Palette className="w-3.5 h-3.5" />
                <span>Palette Studio</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-6 flex flex-col gap-3">
          <p className="text-xs text-[#8fb2e6]/80 leading-relaxed">
            Lumeris IT acknowledges the Traditional Custodians of Country throughout Australia and their connections to land, sea, and community. We pay our respect to Elders past and present.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8fb2e6]/80">
            <p>© {new Date().getFullYear()} {BRAND.name} ({BRAND.domain}). All rights reserved.</p>
            <div className="flex items-center gap-5">
              <Link to="/about#governance" className="hover:text-[#f6d57a] transition-colors">
                Data &amp; Handover Standards
              </Link>
              <Link to="/partnerships" className="hover:text-[#f6d57a] transition-colors">
                Partnerships
              </Link>
              <Link to="/contact" className="hover:text-[#f6d57a] transition-colors">
                Engagement Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
