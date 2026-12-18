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
  { key: 'forest', label: 'Primary Brand', role: 'Deep anchor, CTAs & dark sections' },
  { key: 'sage', label: 'Secondary Brand', role: 'Muted copy on dark & subtle borders' },
  { key: 'ivory', label: 'Main Background', role: 'Primary page canvas' },
  { key: 'charcoal', label: 'Primary Text', role: 'Body copy & headlines' },
  { key: 'clay', label: 'Warm Accent', role: 'Highlights, active indicators & mark' },
  { key: 'lime', label: 'Interactive Highlight', role: 'Badges, active tags & dark CTA' },
  { key: 'white', label: 'Card Background', role: 'Elevated cards & panels' },
  { key: 'mist', label: 'Soft Section', role: 'Alternating editorial bands' },
];

export const PALETTE_PRESETS: PalettePreset[] = [
  {
    id: 'botanical-intelligence',
    name: 'Botanical Intelligence',
    subtitle: 'Default · Forest, sage, ivory, clay & soft lime',
    colors: {
      forest: '#183D35',
      sage: '#A7B9A5',
      ivory: '#F6F3EA',
      charcoal: '#202923',
      clay: '#C58D70',
      lime: '#D4E5A5',
      white: '#FFFFFF',
      mist: '#E8EEE7',
    },
  },
  {
    id: 'oceanic-modern',
    name: 'Oceanic Modern',
    subtitle: 'Deep ocean blue, muted aqua, soft white & warm sand',
    colors: {
      forest: '#0F3547',
      sage: '#8CB4BC',
      ivory: '#F5F8F9',
      charcoal: '#16242B',
      clay: '#C9A47E',
      lime: '#C9E6E1',
      white: '#FFFFFF',
      mist: '#E6EFF1',
    },
  },
  {
    id: 'terracotta-organic',
    name: 'Terracotta Organic',
    subtitle: 'Earth brown, terracotta, cream, olive & muted peach',
    colors: {
      forest: '#4A2E24',
      sage: '#8F966D',
      ivory: '#F8F3EC',
      charcoal: '#29201D',
      clay: '#B86548',
      lime: '#F0CFB8',
      white: '#FFFFFF',
      mist: '#EFE6DC',
    },
  },
  {
    id: 'midnight-luxury',
    name: 'Midnight Luxury',
    subtitle: 'Deep navy, muted lavender, ivory & soft silver',
    colors: {
      forest: '#161E35',
      sage: '#A9A4C7',
      ivory: '#F6F5F9',
      charcoal: '#191C28',
      clay: '#C7AE84',
      lime: '#DCE1EE',
      white: '#FFFFFF',
      mist: '#EAE9F2',
    },
  },
  {
    id: 'minimal-monochrome',
    name: 'Minimal Monochrome',
    subtitle: 'Charcoal, white, warm grey & muted stone',
    colors: {
      forest: '#1A1C1B',
      sage: '#9CA19C',
      ivory: '#F4F4F1',
      charcoal: '#151716',
      clay: '#7D776F',
      lime: '#E1E3DC',
      white: '#FFFFFF',
      mist: '#EAEBE7',
    },
  },
];

export const DEFAULT_PALETTE = PALETTE_PRESETS[0].colors;
export const STORAGE_KEY = 'lumeris-palette-v1';

function hexToRgb(hex: string) {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return null;
  const num = parseInt(clean, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function darkenHex(hex: string, factor = 0.22): string {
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
  root.style.setProperty('--lumeris-forest-deep', darkenHex(p.forest, 0.22));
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
