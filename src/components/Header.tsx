import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { INDUSTRIES, SERVICES } from '../data/agency';

interface HeaderProps {
  onOpenCommand: () => void;
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative font-label text-sm font-semibold py-1.5 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-clay after:origin-left after:transition-transform after:duration-300 after:ease-out ${
    isActive
      ? 'text-forest after:scale-x-100'
      : 'text-on-surface-variant hover:text-forest after:scale-x-0 hover:after:scale-x-100'
  }`;

export function Header({ onOpenCommand }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'services' | 'industries' | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setOpenMenu(null);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-ivory/95 backdrop-blur-xs border-b border-outline transition-shadow ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-10 h-20 flex items-center justify-between gap-5">
        <Link
          to="/"
          aria-label="Lumeris IT Home"
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay rounded-sm"
        >
          <BrandLogo size="lg" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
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
              <ChevronDown className="w-3.5 h-3.5" />
            </NavLink>
            {openMenu === 'services' && (
              <div className="panel-fade absolute left-0 top-full pt-2 w-80 z-50">
                <div className="bg-surface border border-outline rounded-md shadow-lg p-2 flex flex-col gap-0.5">
                  <Link
                    to="/services"
                    onClick={() => setOpenMenu(null)}
                    className="px-3 py-2 rounded-sm hover:bg-mist font-mono text-[11px] font-medium uppercase tracking-wider text-forest"
                  >
                    All Services Overview →
                  </Link>
                  <div className="border-t border-outline my-1" />
                  {SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services#${s.slug}`}
                      onClick={() => setOpenMenu(null)}
                      className="px-3 py-2 rounded-sm hover:bg-ivory text-sm text-on-surface-variant hover:text-charcoal"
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
              <ChevronDown className="w-3.5 h-3.5" />
            </NavLink>
            {openMenu === 'industries' && (
              <div className="panel-fade absolute left-0 top-full pt-2 w-64 z-50">
                <div className="bg-surface border border-outline rounded-md shadow-lg p-2 flex flex-col gap-0.5">
                  <Link
                    to="/industries"
                    onClick={() => setOpenMenu(null)}
                    className="px-3 py-2 rounded-sm hover:bg-mist font-mono text-[11px] font-medium uppercase tracking-wider text-forest"
                  >
                    All 8 Industries →
                  </Link>
                  <div className="border-t border-outline my-1" />
                  {INDUSTRIES.map((ind) => (
                    <Link
                      key={ind.slug}
                      to={`/industries#${ind.slug}`}
                      onClick={() => setOpenMenu(null)}
                      className="px-3 py-2 rounded-sm hover:bg-ivory text-sm text-on-surface-variant hover:text-charcoal"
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
          <NavLink to="/partnerships" className={navLinkClass}>
            Partnerships
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Quick search (Ctrl+K)"
            className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-sm border border-outline bg-surface text-xs text-on-surface-variant hover:border-forest hover:bg-mist transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 shrink-0" />
            <kbd className="font-mono text-[10px] font-medium tracking-wide">⌘K</kbd>
          </button>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-forest text-white font-label text-sm font-semibold hover:bg-forest-deep transition-colors"
          >
            Book a Discovery Call
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Quick search"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-outline bg-surface text-charcoal"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-outline bg-surface text-charcoal"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-surface border-t border-outline px-5 py-5 flex flex-col gap-2">
          {[
            ['/', 'Home'],
            ['/services', 'Services'],
            ['/industries', 'Industries'],
            ['/work', 'Our Work'],
            ['/about', 'About'],
            ['/partnerships', 'Partnerships & Investors'],
            ['/contact', 'Contact'],
          ].map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `min-h-[44px] flex items-center py-2.5 font-label text-sm font-semibold ${
                  isActive ? 'text-forest border-l-2 border-clay pl-3' : 'text-on-surface-variant'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 rounded-sm bg-forest text-white font-label text-sm font-semibold mt-2"
          >
            Book a Discovery Call
          </Link>
        </div>
      )}
    </header>
  );
}
