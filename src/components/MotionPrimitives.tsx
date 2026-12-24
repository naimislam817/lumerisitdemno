import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from 'react';

/**
 * Ultra-thin luminous gold-to-ice scroll progress bar at top of viewport.
 */
export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-50 h-[2.5px] bg-transparent pointer-events-none"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-[#fff3ce] via-[#f5c451] to-[#8fb2e6] shadow-[0_0_12px_rgba(245,196,81,0.75)] transition-transform duration-75"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

/**
 * Signature 4-point Lumeris golden sparkle emblem.
 */
export function StarMark({
  className = 'w-5 h-5',
  glow = true,
  animate = true,
}: {
  className?: string;
  glow?: boolean;
  animate?: boolean;
}) {
  const id = useId();
  return (
    <svg
      className={`${className} ${animate ? 'lr-twinkle' : ''} ${
        glow ? 'drop-shadow-[0_0_10px_rgba(245,196,81,0.72)]' : ''
      } overflow-visible shrink-0`}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF5CC" />
          <stop offset="48%" stopColor="#F5C451" />
          <stop offset="100%" stopColor="#D69620" />
        </linearGradient>
      </defs>
      <path
        d="M50 2C54.5 34 66 45.5 98 50C66 54.5 54.5 66 50 98C45.5 66 34 54.5 2 50C34 45.5 45.5 34 50 2Z"
        fill={`url(#${id})`}
      />
    </svg>
  );
}

/**
 * Animated dual-tone aurora backdrop inspired by the Lumeris IT logo glow (gold + ice blue).
 */
export function AuroraBackdrop({
  intensity = 'medium',
  showGrid = true,
  showStars = true,
}: {
  intensity?: 'subtle' | 'medium' | 'strong';
  showGrid?: boolean;
  showStars?: boolean;
}) {
  const opacity =
    intensity === 'strong' ? 'opacity-45' : intensity === 'subtle' ? 'opacity-20' : 'opacity-32';

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {/* Drifting warm champagne-gold nebula */}
      <div
        className={`lr-aurora-gold absolute -top-24 -left-24 w-[440px] h-[440px] sm:w-[640px] sm:h-[640px] rounded-full blur-[110px] ${opacity}`}
        style={{
          background:
            'radial-gradient(circle, rgba(245,196,81,0.52) 0%, rgba(255,244,218,0.18) 42%, transparent 72%)',
        }}
      />
      {/* Drifting luminous ice-blue nebula */}
      <div
        className={`lr-aurora-blue absolute -bottom-28 -right-24 w-[460px] h-[460px] sm:w-[680px] sm:h-[680px] rounded-full blur-[120px] ${opacity}`}
        style={{
          background:
            'radial-gradient(circle, rgba(143,178,230,0.55) 0%, rgba(42,90,166,0.22) 48%, transparent 74%)',
        }}
      />
      {showGrid && <div className="absolute inset-0 bg-starlight-grid opacity-70" />}
      {showStars && (
        <>
          <span className="lr-twinkle absolute top-[18%] left-[12%] w-1 h-1 rounded-full bg-[#fff4da] shadow-[0_0_8px_#f5c451]" />
          <span className="lr-twinkle-slow absolute top-[28%] right-[18%] w-1.5 h-1.5 rounded-full bg-[#bdd3f4] shadow-[0_0_10px_#8fb2e6]" />
          <span className="lr-twinkle absolute bottom-[22%] left-[26%] w-1 h-1 rounded-full bg-[#f5c451] shadow-[0_0_8px_#f5c451]" />
          <span className="lr-twinkle-slow absolute bottom-[34%] right-[32%] w-1 h-1 rounded-full bg-[#fff4da] shadow-[0_0_8px_#fff4da]" />
        </>
      )}
    </div>
  );
}

/**
 * Interactive pointer-tracking spotlight surface with smooth radial gold/ice sheen.
 */
export function SpotlightCard({
  children,
  className = '',
  dark = false,
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      className={`spotlight-card ${dark ? 'spotlight-card-dark' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Seamless infinite marquee ribbon with gold sparkle separators.
 */
export function InfiniteMarquee({
  items,
  reverse = false,
  tone = 'dark',
}: {
  items: string[];
  reverse?: boolean;
  tone?: 'dark' | 'light';
}) {
  const doubled = [...items, ...items];
  const isDark = tone === 'dark';

  return (
    <div
      className={`lr-marquee-wrap relative overflow-hidden py-4 select-none ${
        isDark
          ? 'bg-[#080f1e] border-y border-white/10 text-[#d8e5f8]'
          : 'bg-mist border-y border-outline text-charcoal'
      }`}
    >
      {/* Edge fades */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r ${
          isDark ? 'from-[#080f1e]' : 'from-mist'
        } to-transparent`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l ${
          isDark ? 'from-[#080f1e]' : 'from-mist'
        } to-transparent`}
      />

      <div className={reverse ? 'lr-marquee-track-reverse' : 'lr-marquee-track'}>
        {doubled.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-6 pr-6 whitespace-nowrap">
            <span className="font-mono text-xs sm:text-[13px] tracking-[0.16em] uppercase font-medium">
              {item}
            </span>
            <StarMark className="w-3 h-3" glow={isDark} animate={false} />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Cohesive dark celestial hero header for inner pages.
 */
export function PageHeroBanner({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative bg-forest-deep text-ivory overflow-hidden border-b border-white/10 py-16 sm:py-20 lg:py-24">
      <AuroraBackdrop intensity="medium" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-10 flex flex-col gap-5 sm:gap-6">
        <span className="inline-flex items-center gap-2.5 w-fit px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-[#f5c451]/30 font-mono text-[11px] uppercase tracking-[0.2em] text-[#f6d57a]">
          <StarMark className="w-3 h-3" />
          <span>{eyebrow}</span>
        </span>
        <h1 className="font-display text-[36px] sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-tight text-[#fff8eb] max-w-4xl">
          {title}
        </h1>
        <p className="text-base sm:text-lg text-[#a3c0e8] max-w-2xl leading-relaxed">
          {description}
        </p>
        {children && <div className="pt-2">{children}</div>}
      </div>
    </section>
  );
}
