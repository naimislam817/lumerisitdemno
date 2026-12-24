import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { ArrowRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { INDUSTRIES, SERVICES } from '../data/agency';

interface HeaderProps {
  onOpenCommand: () => void;
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative font-label text-sm font-semibold py-1.5 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-gradient-to-r after:from-[#f5c451] after:to-[#8fb2e6] after:origin-left after:transition-transform after:duration-300 after:ease-out ${
    isActive
      ? 'text-[#fff4da] after:scale-x-100'
      : 'text-[#a8c0e4] hover:text-[#fff8eb] after:scale-x-0 hover:after:scale-x-100'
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
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#060b16]/90 backdrop-blur-xl border-white/12 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.85)]'
          : 'bg-[#060b16]/96 backdrop-blur-md border-white/8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-10 h-20 flex items-center justify-between gap-5">
        <Link
          to="/"
          aria-label="Lumeris IT Home"
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c451] rounded-sm -mt-1.5"
        >
          <BrandLogo size="lg" inverted />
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
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'services' ? 'rotate-180 text-[#f5c451]' : ''
                }`}
              />
            </NavLink>
            {openMenu === 'services' && (
              <div className="panel-fade absolute left-0 top-full pt-3 w-80 z-50">
                <div className="rounded-2xl glass-dark shadow-2xl p-2 flex flex-col gap-0.5 border border-white/15">
                  <Link
                    to="/services"
                    onClick={() => setOpenMenu(null)}
                    className="px-3.5 py-2.5 rounded-xl hover:bg-white/[0.07] font-mono text-[11px] font-medium uppercase tracking-wider text-[#f6d57a]"
                  >
                    All Services Overview →
                  </Link>
                  <div className="border-t border-white/10 my-1" />
                  {SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services#${s.slug}`}
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl hover:bg-white/[0.07] text-sm text-[#c2d4ef] hover:text-[#fff8eb] transition-colors"
                    >
                      <span>{s.title}</span>
                      <span className="font-mono text-[10px] text-[#f5c451]/70">{s.num}</span>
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
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'industries' ? 'rotate-180 text-[#f5c451]' : ''
                }`}
              />
            </NavLink>
            {openMenu === 'industries' && (
              <div className="panel-fade absolute left-0 top-full pt-3 w-64 z-50">
                <div className="rounded-2xl glass-dark shadow-2xl p-2 flex flex-col gap-0.5 border border-white/15">
                  <Link
                    to="/industries"
                    onClick={() => setOpenMenu(null)}
                    className="px-3.5 py-2.5 rounded-xl hover:bg-white/[0.07] font-mono text-[11px] font-medium uppercase tracking-wider text-[#f6d57a]"
                  >
                    All 8 Industries →
                  </Link>
                  <div className="border-t border-white/10 my-1" />
                  {INDUSTRIES.map((ind) => (
                    <Link
                      key={ind.slug}
                      to={`/industries#${ind.slug}`}
                      onClick={() => setOpenMenu(null)}
                      className="px-3.5 py-2 rounded-xl hover:bg-white/[0.07] text-sm text-[#c2d4ef] hover:text-[#fff8eb] transition-colors"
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
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.05] text-xs text-[#b8cef0] hover:border-[#f5c451]/55 hover:text-[#fff8eb] transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 shrink-0" />
            <kbd className="font-mono text-[10px] font-medium tracking-wide">⌘K</kbd>
          </button>

          <Link
            to="/contact"
            className="btn-shimmer inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#fff0be] via-[#f5c451] to-[#e5a932] text-[#070d19] font-title text-sm font-bold shadow-[0_0_20px_rgba(245,196,81,0.28)] hover:shadow-[0_0_28px_rgba(245,196,81,0.5)] transition-all"
          >
            <span>Book a Call</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Quick search"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.05] text-[#e3ecf9]"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.05] text-[#e3ecf9]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="panel-fade lg:hidden bg-[#070d19]/98 backdrop-blur-xl border-t border-white/10 px-5 py-5 flex flex-col gap-1.5">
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
                `min-h-[44px] flex items-center py-2.5 px-3 rounded-lg font-label text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-[#f6d57a] bg-white/[0.07] border-l-2 border-[#f5c451]'
                    : 'text-[#b8cef0] hover:text-[#fff8eb]'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-full bg-gradient-to-r from-[#fff0be] via-[#f5c451] to-[#e5a932] text-[#070d19] font-title text-sm font-bold mt-3"
          >
            <span>Book a Discovery Call</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
