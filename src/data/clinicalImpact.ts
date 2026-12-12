export type ImpactCardId = 1 | 2 | 3 | 4 | 5;

export interface SocialOrbitPlatform {
  id: 'youtube' | 'instagram' | 'linkedin' | 'tiktok' | 'facebook';
  label: string;
  x: number;
  y: number;
  size: number;
  bobOffset: number;
  bobDuration: number;
  hoverOffsetX: number;
  hoverOffsetY: number;
}

export interface CommunityOrbitNode {
  id: string;
  angleDeg: number;
  radiusPx: number;
  sizePx: number;
  label: string;
  imageSrc: string;
  bgTint: string;
  variant: 'photo';
}

export const CLINICAL_IMPACT_HEADER = {
  headline: 'Verified Clinical Impact & Growth.',
  subline:
    'Measurable organic scale across patient acquisition, reach, and practice revenue.',
} as const;

export const SOCIAL_ORBIT_PLATFORMS: readonly SocialOrbitPlatform[] = [
  {
    id: 'youtube',
    label: 'YouTube',
    x: 40,
    y: 36,
    size: 38,
    bobOffset: 2.5,
    bobDuration: 3.1,
    hoverOffsetX: -5,
    hoverOffsetY: -4,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    x: 116,
    y: 28,
    size: 38,
    bobOffset: -2.4,
    bobDuration: 2.9,
    hoverOffsetX: 5,
    hoverOffsetY: -5,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    x: 78,
    y: 78,
    size: 46,
    bobOffset: 2.0,
    bobDuration: 3.5,
    hoverOffsetX: 0,
    hoverOffsetY: 0,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    x: 42,
    y: 120,
    size: 38,
    bobOffset: -2.5,
    bobDuration: 3.3,
    hoverOffsetX: -5,
    hoverOffsetY: 5,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    x: 118,
    y: 114,
    size: 38,
    bobOffset: 2.3,
    bobDuration: 2.8,
    hoverOffsetX: 5,
    hoverOffsetY: 4,
  },
] as const;

export const COMMUNITY_ORBIT_NODES: readonly CommunityOrbitNode[] = [
  {
    id: 'node-1',
    angleDeg: -90,
    radiusPx: 64,
    sizePx: 24,
    label: 'Specialist Physician',
    imageSrc: '/src/assets/images/hero_doctor_portrait_1796830345621.jpg',
    bgTint: '#DBEAFE',
    variant: 'photo',
  },
  {
    id: 'node-2',
    angleDeg: -38,
    radiusPx: 62,
    sizePx: 32,
    label: 'Dental Director',
    imageSrc: '/src/assets/images/hero_dentist_portrait_1796830346202.jpg',
    bgTint: '#EFF6FF',
    variant: 'photo',
  },
  {
    id: 'node-3',
    angleDeg: 14,
    radiusPx: 64,
    sizePx: 24,
    label: 'Patient Advocate',
    imageSrc: '/src/assets/images/orbit_patient_female_1796993000441.jpg',
    bgTint: '#E0F2FE',
    variant: 'photo',
  },
  {
    id: 'node-4',
    angleDeg: 58,
    radiusPx: 62,
    sizePx: 30,
    label: 'Senior Care Member',
    imageSrc: '/src/assets/images/orbit_patient_senior_1796993001191.jpg',
    bgTint: '#FEF3C7',
    variant: 'photo',
  },
  {
    id: 'node-5',
    angleDeg: 102,
    radiusPx: 64,
    sizePx: 22,
    label: 'Clinical Executive',
    imageSrc: '/src/assets/images/hero_csuite_portrait_1796830347251.jpg',
    bgTint: '#E0E7FF',
    variant: 'photo',
  },
  {
    id: 'node-6',
    angleDeg: 148,
    radiusPx: 62,
    sizePx: 34,
    label: 'Lead Clinician',
    imageSrc: '/src/assets/images/orbit_doctor_asian_1796993000605.jpg',
    bgTint: '#F1F5F9',
    variant: 'photo',
  },
  {
    id: 'node-7',
    angleDeg: 198,
    radiusPx: 64,
    sizePx: 24,
    label: 'Physiotherapy Lead',
    imageSrc: '/src/assets/images/hero_physio_portrait_1796830348636.jpg',
    bgTint: '#DBEAFE',
    variant: 'photo',
  },
] as const;

export function formatImpactMetric(
  value: number,
  options: {
    prefix?: string;
    suffix?: string;
    decimals?: number;
    useGrouping?: boolean;
  }
): string {
  const { prefix = '', suffix = '', decimals = 0, useGrouping = false } = options;
  const rounded = decimals > 0 ? Number(value.toFixed(decimals)) : Math.round(value);
  const formatted = useGrouping
    ? rounded.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    : decimals > 0
      ? rounded.toFixed(decimals)
      : rounded.toString();
  return `${prefix}${formatted}${suffix}`;
}

export function easeOutExpoImpact(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - Math.pow(2, -10 * t);
}
