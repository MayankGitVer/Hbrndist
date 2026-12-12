import type { SpecialtyId } from '@/src/data/wireframeData';

export type MicroCardIconType =
  | 'funnel'
  | 'badge'
  | 'waveform'
  | 'dental'
  | 'search'
  | 'calendar'
  | 'video'
  | 'star'
  | 'network'
  | 'podium'
  | 'chart';

export type MicroCardAnchorSide = 'left-shoulder' | 'upper-chest' | 'mid-torso';

export interface HeroMicroCard {
  id: string;
  label: string;
  badgeText?: string;
  icon: MicroCardIconType;
  anchor: MicroCardAnchorSide;
}

export interface HeroSlide {
  id: SpecialtyId;
  indexLabel: string;
  roleLabel: string;
  portraitSrc: string;
  portraitAlt: string;
  microCards: readonly [HeroMicroCard, HeroMicroCard, HeroMicroCard];
}

export const HERO_CASE_STUDY = {
  eyebrow: 'Results we are proud of',
  thumbSrc: '/src/assets/images/hero_case_study_thumb_1796830348332.jpg',
  thumbAlt: 'Modern boutique medical clinic consultation lounge',
  videoTitle: 'Private Clinic Organic Demand Transformation',
  videoSummary:
    'How a multi-physician specialty practice scaled direct organic patient consultations by +214% in 6 months without paid ad dependency.',
  metrics: [
    { value: '+214%', label: 'Patient Leads' },
    { value: '3.8x', label: 'Brand Authority' },
    { value: '100%', label: 'Healthcare Only' },
  ] as const,
} as const;

export const HERO_CAROUSEL_INTERVAL_MS = 4500;

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 'doctors',
    indexLabel: '01',
    roleLabel: 'Private Practice Doctor',
    portraitSrc: '/src/assets/images/hero_doctor_cutout.png',
    portraitAlt: 'Private practice female physician in white lab coat with stethoscope',
    microCards: [
      {
        id: 'doctor-lead-gen',
        label: 'Lead Gen',
        badgeText: '+184%',
        icon: 'funnel',
        anchor: 'left-shoulder',
      },
      {
        id: 'doctor-authority',
        label: 'Authority Brand',
        icon: 'badge',
        anchor: 'upper-chest',
      },
      {
        id: 'doctor-podcast',
        label: 'Podcast Feature',
        icon: 'waveform',
        anchor: 'mid-torso',
      },
    ],
  },
  {
    id: 'dentists',
    indexLabel: '02',
    roleLabel: 'Dental & Orthodontic Specialist',
    portraitSrc: '/src/assets/images/hero_dentist_cutout.png',
    portraitAlt: 'Dental and orthodontic specialist in clinical coat holding tablet',
    microCards: [
      {
        id: 'dentist-implants',
        label: 'Implant Leads',
        badgeText: '+142% Volume',
        icon: 'dental',
        anchor: 'left-shoulder',
      },
      {
        id: 'dentist-brand',
        label: '3D Identity Systems',
        icon: 'badge',
        anchor: 'upper-chest',
      },
      {
        id: 'dentist-seo',
        label: 'Google Dominance',
        icon: 'search',
        anchor: 'mid-torso',
      },
    ],
  },
  {
    id: 'physios',
    indexLabel: '03',
    roleLabel: 'Physiotherapist & Rehab Director',
    portraitSrc: '/src/assets/images/hero_physio_cutout.png',
    portraitAlt: 'Sports medicine physiotherapist and rehab director with digital tablet',
    microCards: [
      {
        id: 'physio-pipeline',
        label: 'Local Patient Flow',
        icon: 'calendar',
        anchor: 'left-shoulder',
      },
      {
        id: 'physio-social',
        label: 'Video Marketing',
        icon: 'video',
        anchor: 'upper-chest',
      },
      {
        id: 'physio-authority',
        label: 'Authority Platform',
        icon: 'star',
        anchor: 'mid-torso',
      },
    ],
  },
  {
    id: 'csuite',
    indexLabel: '04',
    roleLabel: 'Healthcare C-Suite Executive',
    portraitSrc: '/src/assets/images/hero_csuite_cutout.png',
    portraitAlt: 'Healthcare C-suite executive holding clinical analytics tablet',
    microCards: [
      {
        id: 'csuite-network',
        label: 'Clinic Network Scale',
        icon: 'network',
        anchor: 'left-shoulder',
      },
      {
        id: 'csuite-advisory',
        label: 'Thought Leadership',
        icon: 'podium',
        anchor: 'upper-chest',
      },
      {
        id: 'csuite-roi',
        label: 'Patient Lifetime ROI',
        icon: 'chart',
        anchor: 'mid-torso',
      },
    ],
  },
] as const;

export function getNextSlideIndex(currentIndex: number, total: number = HERO_SLIDES.length): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}
