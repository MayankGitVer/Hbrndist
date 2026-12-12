export type EngineStageId = 1 | 2 | 3;

export interface ReelDeckCard {
  id: string;
  src: string;
  alt: string;
  role: string;
  tiltDeg: number;
  hoverTiltDeg: number;
  hoverX: number;
}

export interface FunnelSignalDot {
  id: string;
  startX: number;
  delay: number;
}

export const CONNECTED_ENGINE_HEADER = {
  headline: 'Connected Organic Branding Engine.',
  subline: 'A continuous clinical pipeline from patient awareness to category prestige.',
} as const;

export const REEL_DECK_CARDS: readonly ReelDeckCard[] = [
  {
    id: 'reel-left',
    src: '/src/assets/images/hero_physio_portrait_1796830348636.jpg',
    alt: 'Physiotherapist filming patient mobility tip reel',
    role: 'Physiotherapist',
    tiltDeg: -8,
    hoverTiltDeg: -14,
    hoverX: -8,
  },
  {
    id: 'reel-center',
    src: '/src/assets/images/hero_dentist_portrait_1796830346202.jpg',
    alt: 'Clinician presenting patient education video on Reels',
    role: 'Primary Reel',
    tiltDeg: 0,
    hoverTiltDeg: 0,
    hoverX: 0,
  },
  {
    id: 'reel-right',
    src: '/src/assets/images/hero_doctor_portrait_1796830345621.jpg',
    alt: 'Physician recording diagnostic explainer short video',
    role: 'Physician',
    tiltDeg: 8,
    hoverTiltDeg: 14,
    hoverX: 8,
  },
] as const;

export const FUNNEL_SIGNAL_DOTS: readonly FunnelSignalDot[] = [
  { id: 'sig-1', startX: 28, delay: 0 },
  { id: 'sig-2', startX: 46, delay: 0.7 },
  { id: 'sig-3', startX: 64, delay: 1.4 },
] as const;

export const MODULE_02_ASSETS = {
  browserDoctorSrc: '/src/assets/images/hero_doctor_portrait_1796830345621.jpg',
  browserDoctorAlt: 'Physician in white lab coat featured on clinical practice website',
  pressThumbSrc: '/src/assets/images/hero_csuite_portrait_1796830347251.jpg',
  pressThumbAlt: 'Clinical executive featured in respected medical journal article',
} as const;

export const MODULE_03_ASSETS = {
  studioBackdropSrc: '/src/assets/images/hero_case_study_thumb_1796830348332.jpg',
  studioBackdropAlt: 'Modern architectural studio interior for executive video broadcast',
  guestCutoutSrc: '/src/assets/images/hero_dentist_cutout.png',
  hostCutoutSrc: '/src/assets/images/hero_csuite_cutout.png',
} as const;

export const PODCAST_WAVEFORM_BARS: readonly number[] = [
  22, 34, 52, 38, 68, 86, 46, 74, 94, 58, 42, 80, 96, 66,
  48, 84, 72, 40, 64, 88, 54, 36, 70, 50, 32, 44, 28, 22,
] as const;

export function formatCountUpValue(
  value: number,
  options: { prefix?: string; suffix?: string; decimals?: number }
): string {
  const { prefix = '', suffix = '', decimals = 0 } = options;
  const formatted =
    decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
  return `${prefix}${formatted}${suffix}`;
}

export function easeOutExpo(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - Math.pow(2, -10 * t);
}
