import { useId } from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  inverted?: boolean;
}

/**
 * Vector recreation of the Lumeris IT luminous wordmark:
 * soft warm cream 'lumeris', radiant 4-point gold star over 'i', and cool steel-blue 'IT'.
 * Automatically switches between glowing dark-surface mode and crisp high-contrast light mode.
 */
export function BrandLogo({ size = 'lg', inverted = true }: BrandLogoProps) {
  const gradId = useId();
  const sizeClass =
    size === 'lg'
      ? 'text-[26px] sm:text-[30px]'
      : size === 'md'
        ? 'text-[23px] sm:text-[26px]'
        : 'text-[20px]';

  return (
    <span
      className="relative inline-flex items-baseline font-display font-bold tracking-[-0.03em] leading-none select-none whitespace-nowrap pt-[0.26em]"
      role="img"
      aria-label="Lumeris IT"
    >
      <span className={`${sizeClass} ${inverted ? 'logo-glow-cream' : 'text-[#0B1324]'}`}>
        lumer
      </span>
      <span
        className={`relative inline-block ${sizeClass} ${
          inverted ? 'logo-glow-cream' : 'text-[#0B1324]'
        }`}
      >
        &#305;
        <svg
          className="lr-twinkle absolute left-1/2 -translate-x-1/2 -top-[0.14em] w-[0.52em] h-[0.52em] overflow-visible pointer-events-none"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
          style={{
            filter: inverted
              ? 'drop-shadow(0 0 7px rgba(255, 220, 115, 0.9)) drop-shadow(0 0 14px rgba(245, 196, 81, 0.55))'
              : 'drop-shadow(0 0 4px rgba(217, 154, 38, 0.45))',
          }}
        >
          <defs>
            <linearGradient id={gradId} x1="15" y1="8" x2="85" y2="92" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={inverted ? '#FFF5C4' : '#F6C84C'} />
              <stop offset="52%" stopColor={inverted ? '#F8CB54' : '#DFA026'} />
              <stop offset="100%" stopColor={inverted ? '#E09F24' : '#B87B12'} />
            </linearGradient>
          </defs>
          <path
            d="M50 2C54.5 34 66 45.5 98 50C66 54.5 54.5 66 50 98C45.5 66 34 54.5 2 50C34 45.5 45.5 34 50 2Z"
            fill={`url(#${gradId})`}
          />
        </svg>
      </span>
      <span className={`${sizeClass} ${inverted ? 'logo-glow-cream' : 'text-[#0B1324]'}`}>
        s
      </span>
      <span
        className={`${sizeClass} font-extrabold tracking-[-0.02em] ml-[0.04em] ${
          inverted ? 'logo-glow-it' : 'text-[#2A5AA6]'
        }`}
      >
        IT
      </span>
    </span>
  );
}
