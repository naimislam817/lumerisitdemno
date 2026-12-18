import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { INDUSTRIES, SERVICES } from '../data/agency';

interface HeaderProps {
  onOpenCommand: () => void;
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `font-label text-[15px] font-semibold py-1 transition-colors ${
    isActive
      ? 'text-on-surface border-b-2 border-signature-gold'
      : 'text-on-surface-variant hover:text-on-surface'
  }`;

export function Header({ onOpenCommand }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'services' | 'industries' | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-surface/95 backdrop-blur-xs border-b border-outline transition-shadow ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-10 h-20 flex items-center justify-between gap-6">
        <Link
          to="/"
          aria-label="Lumeris IT Home"
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signature-gold rounded-sm"
        >
          <BrandLogo size="lg" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('services')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `inline-flex items-center gap-1 ${navLinkClass({ isActive })}`
              }
            >
              <span>Services</span>
              <ChevronDown className="w-4 h-4" />
            </NavLink>
            {openMenu === 'services' && (
              <div className="absolute left-0 top-full pt-2 w-80 z-50">
                <div className="bg-surface border border-outline rounded-md shadow-lg p-2 flex flex-col gap-0.5">
                  <Link
                    to="/services"
                    onClick={() => setOpenMenu(null)}
                    className="px-3 py-2 rounded-sm hover:bg-warm-white text-xs font-semibold uppercase tracking-wider text-on-surface"
                  >
                    All Services & Scope Estimator →
                  </Link>
                  <div className="border-t border-outline my-1" />
                  {SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services#${s.slug}`}
                      onClick={() => setOpenMenu(null)}
                      className="px-3 py-2 rounded-sm hover:bg-warm-white text-sm text-on-surface-variant hover:text-on-surface"
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('industries')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <NavLink
              to="/industries"
              className={({ isActive }) =>
                `inline-flex items-center gap-1 ${navLinkClass({ isActive })}`
              }
            >
              <span>Industries</span>
              <ChevronDown className="w-4 h-4" />
            </NavLink>
            {openMenu === 'industries' && (
              <div className="absolute left-0 top-full pt-2 w-64 z-50">
                <div className="bg-surface border border-outline rounded-md shadow-lg p-2 flex flex-col gap-0.5">
                  <Link
                    to="/industries"
                    onClick={() => setOpenMenu(null)}
                    className="px-3 py-2 rounded-sm hover:bg-warm-white text-xs font-semibold uppercase tracking-wider text-on-surface"
                  >
                    All 8 Sectors →
                  </Link>
                  <div className="border-t border-outline my-1" />
                  {INDUSTRIES.slice(0, 6).map((ind) => (
                    <Link
                      key={ind.slug}
                      to={`/industries#${ind.slug}`}
                      onClick={() => setOpenMenu(null)}
                      className="px-3 py-2 rounded-sm hover:bg-warm-white text-sm text-on-surface-variant hover:text-on-surface"
                    >
                      {ind.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/work" className={navLinkClass}>
            Our Work
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Quick search (Ctrl+K)"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-sm border border-outline bg-warm-white text-xs text-on-surface-variant hover:border-primary hover:text-on-surface transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Quick Jump</span>
            <kbd className="px-1.5 py-0.5 rounded bg-surface border border-outline text-[10px] font-semibold">
              ⌘K
            </kbd>
          </button>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-primary text-on-primary font-label text-sm font-semibold hover:bg-dark-section transition-colors"
          >
            Book a Discovery Call
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Quick search"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-outline text-on-surface"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-outline text-on-surface"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-surface border-t border-outline px-5 py-5 flex flex-col gap-3">
          {[
            ['/', 'Home'],
            ['/services', 'Services & Scope Estimator'],
            ['/industries', 'Industries'],
            ['/work', 'Our Work'],
            ['/about', 'About & Process'],
            ['/contact', 'Contact'],
          ].map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `py-2 font-label text-sm font-semibold ${
                  isActive ? 'text-on-surface border-l-2 border-signature-gold pl-3' : 'text-on-surface-variant'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center justify-center px-5 py-3 rounded-sm bg-primary text-on-primary font-label text-sm font-semibold mt-1"
          >
            Book a Discovery Call
          </Link>
        </div>
      )}
    </header>
  );
}
