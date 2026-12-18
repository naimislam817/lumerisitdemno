import { useEffect, useState } from 'react';
import { Check, Copy, Palette, RotateCcw, Save, X } from 'lucide-react';
import {
  applyPaletteToDocument,
  DEFAULT_PALETTE,
  loadSavedPalette,
  PALETTE_PRESETS,
  STORAGE_KEY,
  TOKEN_META,
  type BrandPalette,
} from '../data/themePresets';

interface ThemeCustomizerProps {
  open: boolean;
  onClose: () => void;
}

export function ThemeCustomizer({ open, onClose }: ThemeCustomizerProps) {
  const [palette, setPalette] = useState<BrandPalette>(() => loadSavedPalette());
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    applyPaletteToDocument(palette);
  }, [palette]);

  if (!open) return null;

  const updateColor = (key: keyof BrandPalette, value: string) => {
    const normalized = value.startsWith('#') ? value : `#${value}`;
    setPalette((prev) => ({ ...prev, [key]: normalized }));
  };

  const applyPreset = (colors: BrandPalette) => {
    setPalette(colors);
  };

  const resetDefault = () => {
    setPalette(DEFAULT_PALETTE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore storage restrictions */
    }
  };

  const saveConfig = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(palette));
      setSaved(true);
      setTimeout(() => setSaved(false), 1800);
    } catch {
      /* ignore */
    }
  };

  const copyHex = async () => {
    const text = TOKEN_META.map((t) => `${t.label}: ${palette[t.key].toUpperCase()}`).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard fallback ignored */
    }
  };

  return (
    <aside
      aria-label="Design System Colour Customiser"
      className="fixed bottom-4 right-4 z-50 w-[min(94vw,410px)] max-h-[86vh] overflow-y-auto bg-surface border border-outline rounded-md shadow-2xl p-5 flex flex-col gap-4"
    >
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-outline">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-clay" />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant">
              Studio Customiser
            </p>
            <h2 className="font-title text-sm font-bold text-charcoal">Brand Colour System</h2>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close colour customiser"
          className="p-1.5 rounded-sm border border-outline text-on-surface-variant hover:text-charcoal cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Presets */}
      <div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant mb-2">
          Predefined Palettes
        </p>
        <div className="grid grid-cols-1 gap-1.5">
          {PALETTE_PRESETS.map((preset) => {
            const active = JSON.stringify(preset.colors) === JSON.stringify(palette);
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.colors)}
                className={`flex items-center justify-between gap-3 px-3 py-2 rounded-sm border text-left transition-colors cursor-pointer ${
                  active ? 'border-forest bg-mist' : 'border-outline bg-ivory/60 hover:border-forest'
                }`}
              >
                <div>
                  <p className="text-xs font-semibold text-charcoal">{preset.name}</p>
                  <p className="text-[10px] text-on-surface-variant">{preset.subtitle}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {[preset.colors.forest, preset.colors.sage, preset.colors.ivory, preset.colors.clay, preset.colors.lime].map(
                    (c, idx) => (
                      <span
                        key={idx}
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: c }}
                      />
                    ),
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Individual Pickers */}
      <div>
        <p className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant mb-2">
          Token Editor
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          {TOKEN_META.map((t) => (
            <label
              key={t.key}
              className="flex flex-col gap-1 p-2 rounded-sm border border-outline bg-ivory/50"
            >
              <span className="text-[11px] font-semibold text-charcoal">{t.label}</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={/^#[0-9a-fA-F]{6}$/.test(palette[t.key]) ? palette[t.key] : '#183D35'}
                  onChange={(e) => updateColor(t.key, e.target.value)}
                  className="w-7 h-7 rounded border border-outline cursor-pointer bg-transparent shrink-0"
                />
                <input
                  type="text"
                  value={palette[t.key]}
                  onChange={(e) => updateColor(t.key, e.target.value)}
                  maxLength={7}
                  className="w-full font-mono text-xs bg-surface border border-outline rounded-sm px-2 py-1 text-charcoal uppercase"
                />
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Mini Component Preview */}
      <div className="rounded-sm border border-outline p-3 bg-ivory flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
            Live Component Preview
          </span>
          <span className="px-2 py-0.5 rounded-full bg-lime text-charcoal text-[10px] font-semibold">
            Highlight Pill
          </span>
        </div>
        <div className="bg-surface border border-outline rounded-sm p-3">
          <p className="font-display text-base text-charcoal">Editorial Heading</p>
          <p className="text-xs text-on-surface-variant mt-0.5">
            Body copy on card surface with warm accent divider.
          </p>
          <div className="flex items-center gap-2 mt-2.5">
            <span className="px-3 py-1 rounded-sm bg-forest text-white text-[11px] font-semibold">
              Primary CTA
            </span>
            <span className="px-3 py-1 rounded-sm border border-outline text-charcoal text-[11px] font-semibold">
              Secondary
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          onClick={saveConfig}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm bg-forest text-white text-xs font-semibold hover:bg-forest-deep cursor-pointer"
        >
          {saved ? <Check className="w-3.5 h-3.5 text-lime" /> : <Save className="w-3.5 h-3.5" />}
          <span>{saved ? 'Saved' : 'Save'}</span>
        </button>
        <button
          type="button"
          onClick={copyHex}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-outline bg-surface text-charcoal text-xs font-semibold hover:border-forest cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-forest" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied HEX' : 'Copy All HEX'}</span>
        </button>
        <button
          type="button"
          onClick={resetDefault}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-outline bg-mist text-charcoal text-xs font-semibold hover:border-forest cursor-pointer ml-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>
    </aside>
  );
}
