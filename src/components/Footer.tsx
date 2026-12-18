import { Link } from 'react-router';
import { ArrowUp } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND, SERVICES } from '../data/agency';

export function Footer() {
  return (
    <footer className="bg-dark-section text-on-dark-section border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 flex flex-col gap-4">
          <Link to="/" className="inline-flex items-center bg-surface px-3.5 py-2 rounded-sm w-fit">
            <BrandLogo size="sm" />
          </Link>
          <p className="text-sm text-dark-muted max-w-xs leading-relaxed">
            {BRAND.tagline} {BRAND.subTagline}
          </p>
          <p className="text-xs text-dark-muted">
            Australian-based, remote-first agency delivering via direct SOW, Fiverr &amp; Upwork worldwide.
          </p>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2">
          <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-signature-gold mb-1">
            Services
          </h3>
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              to={`/services#${s.slug}`}
              className="text-sm text-dark-muted hover:text-on-dark-section transition-colors"
            >
              {s.title}
            </Link>
          ))}
        </div>

        <div className="lg:col-span-2 flex flex-col gap-2">
          <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-signature-gold mb-1">
            Company
          </h3>
          {[
            ['/', 'Home'],
            ['/industries', 'Industries'],
            ['/work', 'Our Work'],
            ['/about', 'About & Process'],
            ['/contact', 'Start a Project'],
          ].map(([to, label]) => (
            <Link
              key={to}
              to={to}
              className="text-sm text-dark-muted hover:text-on-dark-section transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2.5">
          <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-signature-gold mb-1">
            Get in Touch
          </h3>
          <a href={`mailto:${BRAND.email}`} className="text-sm text-dark-muted hover:text-on-dark-section">
            {BRAND.email}
          </a>
          <span className="text-sm text-dark-muted">https://{BRAND.domain}</span>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {BRAND.channels.map((ch) => (
              <span
                key={ch}
                className="px-2 py-0.5 rounded bg-dark-surface-card border border-white/10 text-[11px] text-dark-muted"
              >
                {ch}
              </span>
            ))}
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-white/20 text-xs text-on-dark-section hover:border-signature-gold transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to top</span>
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 py-6 flex flex-col gap-3">
          <p className="text-xs text-dark-muted">
            Lumeris IT acknowledges the Traditional Custodians of Country throughout Australia and their connections to land, sea, and community. We pay our respect to Elders past and present.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-dark-muted">
            <p>© {new Date().getFullYear()} {BRAND.name} ({BRAND.domain}). All rights reserved.</p>
            <div className="flex items-center gap-5">
              <Link to="/about#governance" className="hover:text-on-dark-section">
                Australian Privacy Principles
              </Link>
              <Link to="/contact" className="hover:text-on-dark-section">
                Project Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
