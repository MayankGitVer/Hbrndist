export interface BrandStatementAvatar {
  id: string;
  src: string;
  alt: string;
  role: string;
  hoverOffsetX: number;
}

export interface BrandStatementSegment {
  id: string;
  words: readonly string[];
}

export const BRAND_STATEMENT_SEGMENTS: readonly [
  BrandStatementSegment,
  BrandStatementSegment,
  BrandStatementSegment,
] = [
  {
    id: 'professionals',
    words: [
      'Healthcarebrandist',
      'enhances',
      'brand',
      'value',
      'of',
      'healthcare',
      'professionals',
    ],
  },
  {
    id: 'businesses',
    words: ['&', 'businesses'],
  },
  {
    id: 'growth-engine',
    words: ['with', 'a', 'compliant', '360°', 'growth', 'engine.'],
  },
] as const;

export const BRAND_STATEMENT_AVATARS: readonly BrandStatementAvatar[] = [
  {
    id: 'doctor',
    src: '/src/assets/images/hero_doctor_portrait_1796830345621.jpg',
    alt: 'Private practice physician',
    role: 'Doctor',
    hoverOffsetX: -7,
  },
  {
    id: 'dentist',
    src: '/src/assets/images/hero_dentist_portrait_1796830346202.jpg',
    alt: 'Dental and orthodontic specialist',
    role: 'Dentist',
    hoverOffsetX: 0,
  },
  {
    id: 'csuite',
    src: '/src/assets/images/hero_csuite_portrait_1796830347251.jpg',
    alt: 'Medical C-suite leader',
    role: 'Medical Executive',
    hoverOffsetX: 7,
  },
] as const;

export const BRAND_STATEMENT_CLINIC_PREVIEW = {
  src: '/src/assets/images/hero_case_study_thumb_1796830348332.jpg',
  alt: 'Healthcare clinical team consulting inside modern practice',
} as const;

export function getTotalStatementWords(
  segments: readonly BrandStatementSegment[] = BRAND_STATEMENT_SEGMENTS
): number {
  return segments.reduce((sum, segment) => sum + segment.words.length, 0);
}

/**
 * Computes strictly ascending [start, peak, end] scroll-progress checkpoints
 * in [0, 1] so each word smoothly transitions from muted slate (#94A3B8)
 * through a Cobalt focus glow (#2563EB) into crisp charcoal ink (#0B1220).
 */
export function getWordScrollWindow(
  wordIndex: number,
  totalWords: number
): readonly [number, number, number] {
  const safeTotal = Math.max(1, totalWords);
  const clampedIndex = Math.max(0, Math.min(safeTotal - 1, wordIndex));

  const sweepWindow = 0.78;
  const wordBand = Math.min(0.2, (1 - sweepWindow) * 0.95);
  const step = safeTotal > 1 ? sweepWindow / (safeTotal - 1) : 0;

  const start = Number((clampedIndex * step).toFixed(4));
  const end = Number(Math.min(1, start + wordBand).toFixed(4));
  const peak = Number(((start + end) / 2).toFixed(4));

  return [start, peak, end];
}
