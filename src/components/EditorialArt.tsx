import type { ArtVariant } from '../data/agency';

interface EditorialArtProps {
  variant: ArtVariant;
  className?: string;
}

/**
 * Luminous architectural diagrams styled with the Lumeris IT logo palette:
 * midnight navy plates, champagne gold glows, and steel/ice blue vectors.
 */
export function EditorialArt({ variant, className = '' }: EditorialArtProps) {
  return (
    <div
      className={`editorial-plate relative w-full h-full overflow-hidden flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg className="w-full h-full" viewBox="0 0 480 280" fill="none" preserveAspectRatio="xMidYMid slice">
        {/* Hairline celestial grid frame */}
        <line x1="48" y1="0" x2="48" y2="280" stroke="#8FB2E6" strokeOpacity="0.18" strokeWidth="1" />
        <line x1="432" y1="0" x2="432" y2="280" stroke="#8FB2E6" strokeOpacity="0.18" strokeWidth="1" />
        <line x1="0" y1="232" x2="480" y2="232" stroke="#8FB2E6" strokeOpacity="0.18" strokeWidth="1" />
        <line x1="0" y1="54" x2="480" y2="54" stroke="#8FB2E6" strokeOpacity="0.08" strokeWidth="1" />

        {variant === 'web' || variant === 'boutique' ? (
          <>
            <rect x="86" y="42" width="176" height="190" rx="10" stroke="#8FB2E6" strokeOpacity="0.55" strokeWidth="1.25" fill="#121E36" fillOpacity="0.72" />
            <circle cx="174" cy="128" r="52" fill="#F5C451" fillOpacity="0.16" stroke="#F5C451" strokeWidth="1.25" />
            <circle cx="174" cy="128" r="18" fill="#FFF4DA" fillOpacity="0.12" stroke="#FFF4DA" strokeOpacity="0.5" strokeWidth="1" />
            <rect x="284" y="76" width="112" height="156" rx="10" fill="#162849" stroke="#F5C451" strokeOpacity="0.5" strokeWidth="1.2" />
            <line x1="306" y1="112" x2="374" y2="112" stroke="#F5C451" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="306" y1="132" x2="358" y2="132" stroke="#8FB2E6" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="306" y1="150" x2="366" y2="150" stroke="#8FB2E6" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="340" cy="194" r="10" fill="#F5C451" className="lr-twinkle" />
          </>
        ) : variant === 'pharmacy' ? (
          <>
            <circle cx="240" cy="136" r="84" fill="#121E36" fillOpacity="0.7" stroke="#8FB2E6" strokeOpacity="0.6" strokeWidth="1.25" />
            <circle cx="240" cy="136" r="62" stroke="#F5C451" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="4 5" />
            <line x1="240" y1="88" x2="240" y2="184" stroke="#FFF4DA" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="192" y1="136" x2="288" y2="136" stroke="#FFF4DA" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="240" cy="136" r="22" fill="#F5C451" fillOpacity="0.25" stroke="#F5C451" strokeWidth="1.4" />
            <circle cx="352" cy="78" r="16" stroke="#F5C451" strokeOpacity="0.75" strokeWidth="1.25" fill="#F5C451" fillOpacity="0.1" />
          </>
        ) : variant === 'erp' ? (
          <>
            <rect x="76" y="54" width="108" height="178" rx="8" stroke="#8FB2E6" strokeOpacity="0.5" strokeWidth="1.25" fill="#121E36" fillOpacity="0.75" />
            <rect x="200" y="54" width="204" height="54" rx="8" stroke="#F5C451" strokeOpacity="0.6" strokeWidth="1.25" fill="#1A2C4E" />
            <rect x="200" y="124" width="204" height="108" rx="8" stroke="#8FB2E6" strokeOpacity="0.45" strokeWidth="1.25" fill="#0F1B33" fillOpacity="0.8" />
            <line x1="94" y1="88" x2="162" y2="88" stroke="#8FB2E6" strokeWidth="2" strokeLinecap="round" />
            <line x1="94" y1="110" x2="148" y2="110" stroke="#8FB2E6" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M222 198 L268 164 L314 182 L378 142" stroke="#F5C451" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="378" cy="142" r="5.5" fill="#FFF4DA" className="lr-twinkle" />
            <circle cx="268" cy="164" r="4" fill="#8FB2E6" />
          </>
        ) : variant === 'networks' ? (
          <>
            <circle cx="132" cy="140" r="56" stroke="#8FB2E6" strokeOpacity="0.65" strokeWidth="1.25" fill="#121E36" fillOpacity="0.45" />
            <circle cx="240" cy="140" r="56" stroke="#F5C451" strokeOpacity="0.8" strokeWidth="1.4" strokeDasharray="5 5" />
            <circle cx="348" cy="140" r="56" stroke="#8FB2E6" strokeOpacity="0.65" strokeWidth="1.25" fill="#121E36" fillOpacity="0.45" />
            <line x1="132" y1="140" x2="348" y2="140" stroke="#FFF4DA" strokeOpacity="0.22" strokeWidth="1" />
            <circle cx="186" cy="140" r="7" fill="#8FB2E6" />
            <circle cx="294" cy="140" r="7.5" fill="#F5C451" className="lr-twinkle" />
            <circle cx="240" cy="140" r="5" fill="#FFF4DA" />
          </>
        ) : variant === 'automation' ? (
          <>
            <path d="M84 196 C140 68, 220 68, 276 196" stroke="#8FB2E6" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M196 196 C252 68, 332 68, 388 196" stroke="#F5C451" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="236" cy="126" r="18" fill="#F5C451" fillOpacity="0.22" stroke="#F5C451" strokeWidth="1.4" />
            <circle cx="236" cy="126" r="6" fill="#FFF4DA" className="lr-twinkle" />
            <circle cx="84" cy="196" r="5" fill="#8FB2E6" />
            <circle cx="388" cy="196" r="5" fill="#F5C451" />
          </>
        ) : (
          <>
            <path d="M110 232 A130 130 0 0 1 370 232" stroke="#8FB2E6" strokeOpacity="0.65" strokeWidth="1.5" fill="#121E36" fillOpacity="0.55" />
            <line x1="240" y1="54" x2="240" y2="232" stroke="#F5C451" strokeOpacity="0.85" strokeWidth="1.4" />
            <circle cx="316" cy="108" r="22" fill="#F5C451" fillOpacity="0.22" stroke="#F5C451" strokeWidth="1.3" />
            <circle cx="316" cy="108" r="7" fill="#FFF4DA" className="lr-twinkle" />
          </>
        )}
      </svg>
    </div>
  );
}
