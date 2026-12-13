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
  detailMetric: string;
  detailSummary: string;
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
        detailMetric: '+184% inbound patient consults in 90 days',
        detailSummary: 'Organic educational Reels & procedure-specific landing funnels.',
      },
      {
        id: 'doctor-authority',
        label: 'Authority Brand',
        icon: 'badge',
        anchor: 'upper-chest',
        detailMetric: '3.8x higher consultation show-up rate',
        detailSummary: 'Cohesive clinical identity built around physician credibility.',
      },
      {
        id: 'doctor-podcast',
        label: 'Podcast Feature',
        icon: 'waveform',
        anchor: 'mid-torso',
        detailMetric: '14 national clinical podcast & press features',
        detailSummary: 'Executive media placement reaching high-intent local patients.',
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
        detailMetric: '+142% high-case-value implant inquiries',
        detailSummary: 'Targeted before/after education & local search capture.',
      },
      {
        id: 'dentist-brand',
        label: '3D Identity Systems',
        icon: 'badge',
        anchor: 'upper-chest',
        detailMetric: '2.9x higher cosmetic treatment acceptance',
        detailSummary: 'Modern digital patient experience from search to chairside.',
      },
      {
        id: 'dentist-seo',
        label: 'Google Dominance',
        icon: 'search',
        anchor: 'mid-torso',
        detailMetric: '#1 map pack rank across 18 metro zip codes',
        detailSummary: 'Zero ad spend required for top-of-funnel implant demand.',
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
        detailMetric: '640+ recurring monthly bookings across 3 clinics',
        detailSummary: 'Automated diagnostic triage feeding direct calendar slots.',
      },
      {
        id: 'physio-social',
        label: 'Video Marketing',
        icon: 'video',
        anchor: 'upper-chest',
        detailMetric: '4.2M+ organic mobility & rehab video views',
        detailSummary: 'Short-form clinician explainers converting active athletes.',
      },
      {
        id: 'physio-authority',
        label: 'Authority Platform',
        icon: 'star',
        anchor: 'mid-torso',
        detailMetric: '4.9-star reputation engine & referral loop',
        detailSummary: 'Pre-educated patients arriving ready for full care plans.',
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
        detailMetric: '12 multi-location practices unified under 1 system',
        detailSummary: 'Standardized clinical branding & scalable local SEO playbooks.',
      },
      {
        id: 'csuite-advisory',
        label: 'Thought Leadership',
        icon: 'podium',
        anchor: 'upper-chest',
        detailMetric: 'Keynote & peer-reviewed medical media footprint',
        detailSummary: 'Positioning medical directors as regional category authorities.',
      },
      {
        id: 'csuite-roi',
        label: 'Patient Lifetime ROI',
        icon: 'chart',
        anchor: 'mid-torso',
        detailMetric: '+312% average attributed organic pipeline return',
        detailSummary: 'Compounding equity vs. rising paid acquisition costs.',
      },
    ],
  },
] as const;

export function getNextSlideIndex(currentIndex: number, total: number = HERO_SLIDES.length): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}
