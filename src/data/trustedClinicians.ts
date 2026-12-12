export type ClinicianMetricIconId = 'calendar-check' | 'user-plus' | 'video-trend';

export interface ClinicianMetricItem {
  id: string;
  icon: ClinicianMetricIconId;
  label: string;
}

export interface ClinicianTestimonialProfile {
  id: string;
  name: string;
  role: string;
  quote: string;
  portraitSrc: string;
  portraitAlt: string;
  metrics: readonly [ClinicianMetricItem, ClinicianMetricItem, ClinicianMetricItem];
}

export const TRUSTED_CLINICIANS_HEADER = {
  headline: 'Trusted by Leading Clinicians.',
  subline:
    'How specialized practices turn clinical authority into predictable patient growth.',
} as const;

export const TRUSTED_CLINICIANS_PROFILES: readonly ClinicianTestimonialProfile[] = [
  {
    id: 'elena-rostova',
    name: 'Dr. Elena Rostova, DO',
    role: 'Founder & Medical Director, Lumina Dermatology Clinic',
    quote:
      'Healthcarebrandist transformed our clinic from word-of-mouth referrals into the #1 ranked dermatology & aesthetic practice in our metro—without running a single paid ad.',
    portraitSrc: '/src/assets/images/clinician_elena_cutout.png',
    portraitAlt:
      'Dr. Elena Rostova smiling in a crisp white medical coat over navy scrubs holding a cobalt clipboard',
    metrics: [
      { id: 'rostova-appts', icon: 'calendar-check', label: '+1,420 Appointments Booked' },
      { id: 'rostova-followers', icon: 'user-plus', label: '+84,500 New Followers' },
      { id: 'rostova-views', icon: 'video-trend', label: '4.6M+ Social Media Views' },
    ],
  },
  {
    id: 'marcus-vance',
    name: 'Dr. Marcus Vance, MD',
    role: 'Chief Orthopedic Spine Surgeon, Apex Spine & Joint Institute',
    quote:
      'Within six months of launching our patient education Reels and local SEO overhaul, surgical consultations doubled and we dominated #1 rankings across 14 regional keywords.',
    portraitSrc: '/src/assets/images/clinician_marcus_cutout.png',
    portraitAlt:
      'Dr. Marcus Vance wearing a crisp white medical lab coat with stethoscope',
    metrics: [
      { id: 'vance-appts', icon: 'calendar-check', label: '+2,180 Appointments Booked' },
      { id: 'vance-followers', icon: 'user-plus', label: '+112,000 New Followers' },
      { id: 'vance-views', icon: 'video-trend', label: '6.8M+ Social Media Views' },
    ],
  },
  {
    id: 'aris-thorne',
    name: 'Dr. Aris Thorne, MD',
    role: 'Director of Preventive Cardiology, Meridian Heart Center',
    quote:
      'Finally a growth partner that protects clinical credibility. Patients arrive at their first appointment already educated by our videos and trusting our medical team.',
    portraitSrc: '/src/assets/images/clinician_aris_cutout.png',
    portraitAlt:
      'Dr. Aris Thorne smiling warmly in a crisp white lab coat and tailored shirt',
    metrics: [
      { id: 'thorne-appts', icon: 'calendar-check', label: '+980 Appointments Booked' },
      { id: 'thorne-followers', icon: 'user-plus', label: '+63,400 New Followers' },
      { id: 'thorne-views', icon: 'video-trend', label: '3.9M+ Social Media Views' },
    ],
  },
  {
    id: 'maya-lin',
    name: 'Dr. Maya Lin, DDS',
    role: 'Lead Cosmetic & Restorative Dentist, Verve Dental Studio',
    quote:
      'Our organic content engine consistently fills our high-value implant and smile-design schedule weeks in advance—with zero reliance on discounted ad funnels.',
    portraitSrc: '/src/assets/images/clinician_maya_cutout.png',
    portraitAlt:
      'Dr. Maya Lin smiling in a modern clinical white lab coat over cobalt scrubs',
    metrics: [
      { id: 'lin-appts', icon: 'calendar-check', label: '+1,760 Appointments Booked' },
      { id: 'lin-followers', icon: 'user-plus', label: '+95,200 New Followers' },
      { id: 'lin-views', icon: 'video-trend', label: '5.4M+ Social Media Views' },
    ],
  },
] as const;

export function getAdjacentClinicianIndex(
  currentIndex: number,
  delta: number,
  total: number = TRUSTED_CLINICIANS_PROFILES.length
): number {
  if (total <= 0) return 0;
  return (((currentIndex + delta) % total) + total) % total;
}
