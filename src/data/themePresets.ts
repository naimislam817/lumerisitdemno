export interface BrandPalette {
  forest: string;
  sage: string;
  ivory: string;
  charcoal: string;
  clay: string;
  lime: string;
  white: string;
  mist: string;
}

export interface PalettePreset {
  id: string;
  name: string;
  subtitle: string;
  colors: BrandPalette;
}

export const TOKEN_META: { key: keyof BrandPalette; label: string; role: string }[] = [
  { key: 'forest', label: 'Primary Brand', role: 'Midnight navy anchor, CTAs & dark sections' },
  { key: 'sage', label: 'Logo Steel Blue', role: 'Luminous IT blue, muted text on dark & borders' },
  { key: 'ivory', label: 'Main Background', role: 'Crisp alabaster page canvas' },
  { key: 'charcoal', label: 'Primary Text', role: 'High-contrast ink & headlines' },
  { key: 'clay', label: 'Logo Gold Accent', role: 'Warm gold highlights, beams & active marks' },
  { key: 'lime', label: 'Starlight Highlight', role: 'Luminous champagne badges & dark CTAs' },
  { key: 'white', label: 'Card Background', role: 'Elevated cards & glass panels' },
  { key: 'mist', label: 'Soft Section', role: 'Alternating cool pearl bands' },
];

export const PALETTE_PRESETS: PalettePreset[] = [
  {
    id: 'lumeris-starlight',
    name: 'Lumeris Starlight',
    subtitle: 'Logo Default · Midnight obsidian, champagne gold & ice steel blue',
    colors: {
      forest: '#0B1324',
      sage: '#A3C0E8',
      ivory: '#F6F7FB',
      charcoal: '#0B1324',
      clay: '#D9A032',
      lime: '#F6D57A',
      white: '#FFFFFF',
      mist: '#EAEDF6',
    },
  },
  {
    id: 'sapphire-aurora',
    name: 'Sapphire Aurora',
    subtitle: 'Royal cobalt, glacier blue, crisp porcelain & radiant amber',
    colors: {
      forest: '#0D2149',
      sage: '#8BB8F0',
      ivory: '#F4F7FC',
      charcoal: '#0A162D',
      clay: '#E09F24',
      lime: '#FBE08B',
      white: '#FFFFFF',
      mist: '#E5ECF8',
    },
  },
  {
    id: 'champagne-noir',
    name: 'Champagne Noir',
    subtitle: 'Obsidian ink, warm ivory, brushed gold & cool platinum',
    colors: {
      forest: '#111216',
      sage: '#B4BCC9',
      ivory: '#F8F7F3',
      charcoal: '#101216',
      clay: '#C8922E',
      lime: '#F4DC9A',
      white: '#FFFFFF',
      mist: '#ECEBE5',
    },
  },
  {
    id: 'twilight-horizon',
    name: 'Twilight Horizon',
    subtitle: 'Deep indigo, periwinkle glow, pearl white & honey gold',
    colors: {
      forest: '#131736',
      sage: '#9EB1E6',
      ivory: '#F5F5FB',
      charcoal: '#12152E',
      clay: '#D49A3A',
      lime: '#F2D68A',
      white: '#FFFFFF',
      mist: '#E8EAF5',
    },
  },
  {
    id: 'arctic-slate',
    name: 'Arctic Slate',
    subtitle: 'Graphite slate, steel sky, snow canvas & soft lemon gold',
    colors: {
      forest: '#141D29',
      sage: '#8FAAC9',
      ivory: '#F4F7FA',
      charcoal: '#111924',
      clay: '#C9983A',
      lime: '#EFE09D',
      white: '#FFFFFF',
      mist: '#E6ECF2',
    },
  },
];

export const DEFAULT_PALETTE = PALETTE_PRESETS[0].colors;
export const STORAGE_KEY = 'lumeris-palette-v2';

function hexToRgb(hex: string) {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return null;
  const num = parseInt(clean, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function darkenHex(hex: string, factor = 0.3): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const toHex = (n: number) => Math.max(0, Math.round(n * (1 - factor))).toString(16).padStart(2, '0');
  return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
}

function lightenHex(hex: string, amount = 0.08): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const toHex = (n: number) => Math.min(255, Math.round(n + (255 - n) * amount)).toString(16).padStart(2, '0');
  return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
}

export function applyPaletteToDocument(p: BrandPalette) {
  const root = document.documentElement;
  root.style.setProperty('--lumeris-forest', p.forest);
  root.style.setProperty('--lumeris-forest-deep', darkenHex(p.forest, 0.38));
  root.style.setProperty('--lumeris-forest-card', lightenHex(p.forest, 0.07));
  root.style.setProperty('--lumeris-sage', p.sage);
  root.style.setProperty('--lumeris-ivory', p.ivory);
  root.style.setProperty('--lumeris-charcoal', p.charcoal);
  root.style.setProperty('--lumeris-clay', p.clay);
  root.style.setProperty('--lumeris-lime', p.lime);
  root.style.setProperty('--lumeris-white', p.white);
  root.style.setProperty('--lumeris-mist', p.mist);
}

export function loadSavedPalette(): BrandPalette {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PALETTE;
    const parsed = JSON.parse(raw) as Partial<BrandPalette>;
    return { ...DEFAULT_PALETTE, ...parsed };
  } catch {
    return DEFAULT_PALETTE;
  }
}
