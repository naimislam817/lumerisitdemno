import type { ArtVariant } from '../data/agency';

interface EditorialArtProps {
  variant: ArtVariant;
  className?: string;
}

export function EditorialArt({ variant, className = '' }: EditorialArtProps) {
  return (
    <div
      className={`lr-panel relative w-full h-full overflow-hidden flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      {/* Subtle architectural grid lines */}
      <svg className="absolute inset-0 w-full h-full opacity-35" viewBox="0 0 400 250" preserveAspectRatio="none">
        <line x1="0" y1="62" x2="400" y2="62" stroke="var(--lumeris-sage)" strokeWidth="0.75" />
        <line x1="0" y1="188" x2="400" y2="188" stroke="var(--lumeris-sage)" strokeWidth="0.75" />
        <line x1="110" y1="0" x2="110" y2="250" stroke="var(--lumeris-sage)" strokeWidth="0.75" />
        <line x1="290" y1="0" x2="290" y2="250" stroke="var(--lumeris-sage)" strokeWidth="0.75" />
      </svg>

      {variant === 'web' || variant === 'boutique' ? (
        <svg className="relative w-4/5 max-w-[260px] h-auto" viewBox="0 0 260 160" fill="none">
          <rect x="18" y="16" width="224" height="128" rx="10" fill="var(--lumeris-white)" stroke="var(--lumeris-sage)" strokeWidth="1.2" />
          <rect x="32" y="30" width="84" height="100" rx="6" fill="var(--lumeris-forest)" />
          <circle cx="74" cy="70" r="22" fill="var(--lumeris-clay)" opacity="0.9" />
          <rect x="128" y="34" width="96" height="14" rx="3" fill="var(--lumeris-charcoal)" opacity="0.85" />
          <rect x="128" y="56" width="72" height="8" rx="2" fill="var(--lumeris-sage)" />
          <rect x="128" y="72" width="88" height="8" rx="2" fill="var(--lumeris-sage)" opacity="0.7" />
          <rect x="128" y="98" width="54" height="22" rx="4" fill="var(--lumeris-lime)" />
        </svg>
      ) : variant === 'pharmacy' ? (
        <svg className="relative w-4/5 max-w-[260px] h-auto" viewBox="0 0 260 160" fill="none">
          <circle cx="130" cy="80" r="58" fill="var(--lumeris-white)" stroke="var(--lumeris-sage)" strokeWidth="1.2" />
          <path d="M130 46V114M96 80H164" stroke="var(--lumeris-forest)" strokeWidth="14" strokeLinecap="round" />
          <circle cx="188" cy="46" r="14" fill="var(--lumeris-lime)" />
          <circle cx="72" cy="112" r="10" fill="var(--lumeris-clay)" opacity="0.85" />
        </svg>
      ) : variant === 'erp' ? (
        <svg className="relative w-4/5 max-w-[260px] h-auto" viewBox="0 0 260 160" fill="none">
          <rect x="24" y="24" width="64" height="48" rx="6" fill="var(--lumeris-forest)" />
          <rect x="98" y="24" width="138" height="48" rx="6" fill="var(--lumeris-white)" stroke="var(--lumeris-sage)" />
          <rect x="24" y="84" width="138" height="52" rx="6" fill="var(--lumeris-white)" stroke="var(--lumeris-sage)" />
          <rect x="172" y="84" width="64" height="52" rx="6" fill="var(--lumeris-lime)" />
          <path d="M40 116L68 98L96 112L138 92" stroke="var(--lumeris-clay)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : variant === 'networks' ? (
        <svg className="relative w-4/5 max-w-[260px] h-auto" viewBox="0 0 260 160" fill="none">
          <line x1="60" y1="80" x2="130" y2="38" stroke="var(--lumeris-forest)" strokeWidth="2" />
          <line x1="60" y1="80" x2="130" y2="122" stroke="var(--lumeris-forest)" strokeWidth="2" />
          <line x1="200" y1="80" x2="130" y2="38" stroke="var(--lumeris-forest)" strokeWidth="2" />
          <line x1="200" y1="80" x2="130" y2="122" stroke="var(--lumeris-forest)" strokeWidth="2" />
          <line x1="130" y1="38" x2="130" y2="122" stroke="var(--lumeris-clay)" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="60" cy="80" r="16" fill="var(--lumeris-forest)" />
          <circle cx="200" cy="80" r="16" fill="var(--lumeris-lime)" stroke="var(--lumeris-forest)" strokeWidth="2" />
          <circle cx="130" cy="38" r="14" fill="var(--lumeris-white)" stroke="var(--lumeris-forest)" strokeWidth="2" />
          <circle cx="130" cy="122" r="14" fill="var(--lumeris-clay)" />
        </svg>
      ) : variant === 'automation' ? (
        <svg className="relative w-4/5 max-w-[260px] h-auto" viewBox="0 0 260 160" fill="none">
          <rect x="26" y="54" width="56" height="52" rx="10" fill="var(--lumeris-white)" stroke="var(--lumeris-forest)" strokeWidth="1.5" />
          <rect x="102" y="42" width="56" height="76" rx="12" fill="var(--lumeris-forest)" />
          <rect x="178" y="54" width="56" height="52" rx="10" fill="var(--lumeris-lime)" stroke="var(--lumeris-forest)" strokeWidth="1.5" />
          <path d="M82 80H102M158 80H178" stroke="var(--lumeris-clay)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M130 62C131.5 72.5 137.5 78.5 148 80C137.5 81.5 131.5 87.5 130 98C128.5 87.5 122.5 81.5 112 80C122.5 78.5 128.5 72.5 130 62Z" fill="var(--lumeris-clay)" />
        </svg>
      ) : (
        <svg className="relative w-4/5 max-w-[260px] h-auto" viewBox="0 0 260 160" fill="none">
          <path d="M52 128C52 80 86 44 130 44C174 44 208 80 208 128H52Z" fill="var(--lumeris-forest)" opacity="0.92" />
          <circle cx="176" cy="52" r="24" fill="var(--lumeris-clay)" opacity="0.9" />
          <rect x="64" y="96" width="84" height="32" rx="16" fill="var(--lumeris-lime)" />
        </svg>
      )}
    </div>
  );
}
