import type { ArtVariant } from '../data/agency';

interface EditorialArtProps {
  variant: ArtVariant;
  className?: string;
}

/**
 * Minimal architectural line compositions that respond dynamically to the active brand tokens.
 */
export function EditorialArt({ variant, className = '' }: EditorialArtProps) {
  return (
    <div
      className={`editorial-plate relative w-full h-full overflow-hidden flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg className="w-full h-full" viewBox="0 0 480 280" fill="none" preserveAspectRatio="xMidYMid slice">
        {/* Architectural hairline frame */}
        <line x1="48" y1="0" x2="48" y2="280" stroke="var(--lumeris-sage)" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="432" y1="0" x2="432" y2="280" stroke="var(--lumeris-sage)" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="0" y1="232" x2="480" y2="232" stroke="var(--lumeris-sage)" strokeOpacity="0.45" strokeWidth="1" />

        {variant === 'web' || variant === 'boutique' ? (
          <>
            <rect x="86" y="42" width="176" height="190" stroke="var(--lumeris-forest)" strokeWidth="1.25" fill="var(--lumeris-white)" fillOpacity="0.55" />
            <circle cx="174" cy="128" r="52" fill="var(--lumeris-clay)" fillOpacity="0.22" stroke="var(--lumeris-clay)" strokeWidth="1.25" />
            <rect x="284" y="76" width="112" height="156" fill="var(--lumeris-forest)" />
            <line x1="306" y1="112" x2="374" y2="112" stroke="var(--lumeris-lime)" strokeWidth="2" />
            <line x1="306" y1="130" x2="358" y2="130" stroke="var(--lumeris-sage)" strokeWidth="1.2" />
          </>
        ) : variant === 'pharmacy' ? (
          <>
            <circle cx="240" cy="136" r="84" fill="var(--lumeris-white)" fillOpacity="0.65" stroke="var(--lumeris-forest)" strokeWidth="1.25" />
            <line x1="240" y1="88" x2="240" y2="184" stroke="var(--lumeris-forest)" strokeWidth="1.75" />
            <line x1="192" y1="136" x2="288" y2="136" stroke="var(--lumeris-forest)" strokeWidth="1.75" />
            <circle cx="240" cy="136" r="24" fill="var(--lumeris-lime)" fillOpacity="0.8" />
            <circle cx="348" cy="76" r="18" stroke="var(--lumeris-clay)" strokeWidth="1.25" />
          </>
        ) : variant === 'erp' ? (
          <>
            <rect x="76" y="54" width="108" height="124" stroke="var(--lumeris-forest)" strokeWidth="1.25" fill="var(--lumeris-white)" fillOpacity="0.55" />
            <rect x="200" y="54" width="204" height="54" stroke="var(--lumeris-forest)" strokeWidth="1.25" fill="var(--lumeris-forest)" />
            <rect x="200" y="124" width="204" height="108" stroke="var(--lumeris-sage)" strokeWidth="1.25" fill="var(--lumeris-white)" fillOpacity="0.45" />
            <path d="M222 198 L266 164 L310 182 L374 144" stroke="var(--lumeris-clay)" strokeWidth="2" />
          </>
        ) : variant === 'networks' ? (
          <>
            <circle cx="132" cy="140" r="54" stroke="var(--lumeris-forest)" strokeWidth="1.25" />
            <circle cx="240" cy="140" r="54" stroke="var(--lumeris-clay)" strokeWidth="1.25" strokeDasharray="4 4" />
            <circle cx="348" cy="140" r="54" stroke="var(--lumeris-forest)" strokeWidth="1.25" />
            <circle cx="186" cy="140" r="7" fill="var(--lumeris-forest)" />
            <circle cx="294" cy="140" r="7" fill="var(--lumeris-lime)" stroke="var(--lumeris-forest)" strokeWidth="1.5" />
          </>
        ) : variant === 'automation' ? (
          <>
            <path d="M84 196 C140 72, 220 72, 276 196" stroke="var(--lumeris-forest)" strokeWidth="1.5" />
            <path d="M196 196 C252 72, 332 72, 388 196" stroke="var(--lumeris-clay)" strokeWidth="1.5" />
            <circle cx="236" cy="128" r="14" fill="var(--lumeris-lime)" stroke="var(--lumeris-forest)" strokeWidth="1.25" />
          </>
        ) : (
          <>
            <path d="M110 232 A130 130 0 0 1 370 232" stroke="var(--lumeris-forest)" strokeWidth="1.5" fill="var(--lumeris-white)" fillOpacity="0.45" />
            <line x1="240" y1="54" x2="240" y2="232" stroke="var(--lumeris-clay)" strokeWidth="1.25" />
            <circle cx="316" cy="108" r="22" fill="var(--lumeris-lime)" fillOpacity="0.85" />
          </>
        )}
      </svg>
    </div>
  );
}
