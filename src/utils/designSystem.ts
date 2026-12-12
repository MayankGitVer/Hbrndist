export type MeshVariant = 'luminous-cobalt' | 'sculpted-light';
export type OrbColor = 'cobalt' | 'green' | 'purple';

export interface DesignTokenEntry {
  cssVar: string;
  label: string;
  hex: string;
  role: string;
}

export const DESIGN_TOKENS: readonly DesignTokenEntry[] = [
  {
    cssVar: '--bg-canvas',
    label: 'Primary Canvas',
    hex: '#FFFFFF',
    role: 'Primary pure white viewport ground',
  },
  {
    cssVar: '--bg-recessed',
    label: 'Recessed Surface',
    hex: '#F4F6FA',
    role: '32px-rounded architectural container depth',
  },
  {
    cssVar: '--text-primary',
    label: 'Display Ink',
    hex: '#0B1220',
    role: 'Primary headline and focal contrast',
  },
  {
    cssVar: '--text-secondary',
    label: 'Body Ink',
    hex: '#475569',
    role: 'Editorial prose and muted descriptors',
  },
  {
    cssVar: '--accent-cobalt',
    label: 'Clinical Cobalt',
    hex: '#2563EB',
    role: 'Primary action and interactive focal anchor',
  },
  {
    cssVar: '--accent-green',
    label: 'Vitality Emerald',
    hex: '#10B981',
    role: 'Growth telemetry and secondary biological accent',
  },
  {
    cssVar: '--accent-purple',
    label: 'Precision Violet',
    hex: '#7C3AED',
    role: 'Executive brand depth and spectral transition',
  },
] as const;

export const LAYOUT_TOKENS = {
  containerClass: 'max-w-[1360px] mx-auto px-6 md:px-10',
  sectionRhythmClass: 'py-14 lg:py-16',
  recessedRadiusPx: 32,
  microGridSizePx: 24,
} as const;

export interface MeshSurfaceConfig {
  label: string;
  tone: 'dark' | 'light';
  summary: string;
}

export function getMeshSurfaceConfig(variant: MeshVariant): MeshSurfaceConfig {
  switch (variant) {
    case 'luminous-cobalt':
      return {
        label: 'Luminous Cobalt · Jewel Depth',
        tone: 'dark',
        summary:
          'Saturated #1D4ED8 → #2563EB → #5B21B6 radial depth with emerald edge refraction and 12% white contour line art.',
      };
    case 'sculpted-light':
      return {
        label: 'Sculpted Light · Architectural Elevation',
        tone: 'light',
        summary:
          'Pure #FFFFFF surface with #F1F5F9 recessed wells, 1px #E2E8F0 border, and multi-layered architectural shadow.',
      };
  }
}

export interface CellularOrbStyleSpec {
  sizePx: number;
  centerFill: string;
  rimColorHex: string;
  insetHighlightShadow: string;
  backdropBlurPx: number;
  label: string;
}

export function getCellularOrbStyles(
  color: OrbColor,
  size: number = 96
): CellularOrbStyleSpec {
  const safeSize = Math.max(24, Math.min(480, Math.round(size)));

  switch (color) {
    case 'cobalt':
      return {
        sizePx: safeSize,
        centerFill: 'rgba(255, 255, 255, 0.06)',
        rimColorHex: '#2563EB',
        insetHighlightShadow:
          'inset 2px 3px 6px rgba(255, 255, 255, 0.85), inset -3px -4px 10px rgba(37, 99, 235, 0.45)',
        backdropBlurPx: 8,
        label: 'Cobalt liquid-glass orb',
      };
    case 'green':
      return {
        sizePx: safeSize,
        centerFill: 'rgba(255, 255, 255, 0.06)',
        rimColorHex: '#10B981',
        insetHighlightShadow:
          'inset 2px 3px 6px rgba(255, 255, 255, 0.85), inset -3px -4px 10px rgba(16, 185, 129, 0.45)',
        backdropBlurPx: 8,
        label: 'Emerald liquid-glass orb',
      };
    case 'purple':
      return {
        sizePx: safeSize,
        centerFill: 'rgba(255, 255, 255, 0.06)',
        rimColorHex: '#7C3AED',
        insetHighlightShadow:
          'inset 2px 3px 6px rgba(255, 255, 255, 0.85), inset -3px -4px 10px rgba(124, 58, 237, 0.45)',
        backdropBlurPx: 8,
        label: 'Violet liquid-glass orb',
      };
  }
}

export function clampMagneticOffset(
  deltaX: number,
  deltaY: number,
  maxOffset: number = 8
): { x: number; y: number } {
  const safeMax = Math.max(0, maxOffset);
  const clamp = (val: number) => Math.max(-safeMax, Math.min(safeMax, val));
  return {
    x: Number(clamp(deltaX).toFixed(2)),
    y: Number(clamp(deltaY).toFixed(2)),
  };
}
