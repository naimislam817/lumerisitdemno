import { Link } from 'react-router';
import { ArrowUp, Palette } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND, INDUSTRIES, SERVICES } from '../data/agency';

interface FooterProps {
  onOpenStudio?: () => void;
}

export function Footer({ onOpenStudio }: FooterProps) {
  return (
    <footer className="bg-forest text-ivory border-t border-sage/20">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 flex flex-col gap-4">
          <Link to="/" className="inline-flex items-center bg-ivory px-3.5 py-2 rounded-sm w-fit">
            <BrandLogo size="sm" />
          </Link>
          <p className="font-display text-lg text-ivory">{BRAND.tagline}</p>
          <p className="text-sm text-sage max-w-xs leading-relaxed">
            A human-centred technology and digital product studio. {BRAND.subTagline}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {BRAND.channels.map((ch) => (
              <span
                key={ch}
                className="px-2.5 py-1 rounded-sm bg-forest-card border border-sage/20 font-mono text-[11px] text-sage"
              >
                {ch}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2">
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-widest text-clay mb-1">
            Services
          </h3>
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              to={`/services#${s.slug}`}
              className="text-sm text-sage hover:text-lime transition-colors"
            >
              {s.title}
            </Link>
          ))}
        </div>

        <div className="lg:col-span-2 flex flex-col gap-2">
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-widest text-clay mb-1">
            Industries
          </h3>
          {INDUSTRIES.slice(0, 6).map((ind) => (
            <Link
              key={ind.slug}
              to={`/industries#${ind.slug}`}
              className="text-sm text-sage hover:text-lime transition-colors"
            >
              {ind.name}
            </Link>
          ))}
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2.5">
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-widest text-clay mb-1">
            Company &amp; Contact
          </h3>
          {[
            ['/', 'Home'],
            ['/work', 'Our Work'],
            ['/about', 'About & Process'],
            ['/partnerships', 'Partnerships & Investors'],
            ['/contact', 'Start a Conversation'],
          ].map(([to, label]) => (
            <Link key={to} to={to} className="text-sm text-sage hover:text-lime transition-colors">
              {label}
            </Link>
          ))}
          <a href={`mailto:${BRAND.email}`} className="text-sm text-ivory hover:text-lime pt-1">
            {BRAND.email}
          </a>
          <span className="font-mono text-xs text-sage">https://{BRAND.domain}</span>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-sage/30 text-xs text-ivory hover:border-lime hover:text-lime transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
            {onOpenStudio && (
              <button
                type="button"
                onClick={onOpenStudio}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-sage/30 text-xs text-sage hover:border-lime hover:text-lime transition-colors cursor-pointer"
              >
                <Palette className="w-3.5 h-3.5" />
                <span>Palette Studio</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-sage/20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-6 flex flex-col gap-3">
          <p className="text-xs text-sage leading-relaxed">
            Lumeris IT acknowledges the Traditional Custodians of Country throughout Australia and their connections to land, sea, and community. We pay our respect to Elders past and present.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sage">
            <p>© {new Date().getFullYear()} {BRAND.name} ({BRAND.domain}). All rights reserved.</p>
            <div className="flex items-center gap-5">
              <Link to="/about#governance" className="hover:text-lime">
                Data &amp; Handover Standards
              </Link>
              <Link to="/partnerships" className="hover:text-lime">
                Partnerships
              </Link>
              <Link to="/contact" className="hover:text-lime">
                Engagement Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
