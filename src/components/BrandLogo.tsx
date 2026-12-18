import { useId } from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'lg';
  inverted?: boolean;
  showSwoosh?: boolean;
}

export function BrandLogo({ size = 'lg', inverted = false, showSwoosh = true }: BrandLogoProps) {
  const gradId = useId();
  const isLg = size === 'lg';

  return (
    <span
      className={`relative inline-flex flex-col select-none leading-none ${
        inverted ? 'text-on-dark-section' : 'text-primary'
      }`}
      role="img"
      aria-label="Lumeris IT"
    >
      <span
        className={`relative inline-flex items-baseline font-script font-bold whitespace-nowrap ${
          isLg ? 'text-[34px] sm:text-[40px] pt-[0.26em]' : 'text-[28px] pt-[0.26em]'
        }`}
      >
        <span>Lumer</span>
        <span className="relative inline-block w-[0.19em]">
          &#305;
          <svg
            className="lr-twinkle absolute left-[0.06em] top-[0.14em] w-[0.38em] h-[0.38em] overflow-visible drop-shadow-[0_0_6px_rgba(214,168,61,0.55)]"
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFE17D" />
                <stop offset="55%" stopColor="#D6A83D" />
                <stop offset="100%" stopColor="#B9800F" />
              </linearGradient>
            </defs>
            <path
              d="M50 0C54 36 64 46 100 50C64 54 54 64 50 100C46 64 36 54 0 50C36 46 46 36 50 0Z"
              fill={`url(#${gradId})`}
            />
          </svg>
        </span>
        <span>s</span>
        <span className="ml-[0.1em]">IT</span>
      </span>

      {showSwoosh && (
        <svg
          className={`self-end -mt-1 ${isLg ? 'w-[94px] sm:w-[110px]' : 'w-[78px]'}`}
          viewBox="0 0 160 22"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 17C42 8 92 3 118 5C130 6 102 14 78 17C96 17 132 10 156 5"
            stroke="currentColor"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  );
}
