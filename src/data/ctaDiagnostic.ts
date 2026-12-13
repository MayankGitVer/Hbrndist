export type DiagnosticSpecialtyId =
  | 'surgical-orthopedics'
  | 'dermatology-aesthetics'
  | 'cardiology-specialty';

export type DiagnosticSpecialtyIconId = 'check' | 'droplet' | 'heart-pulse';

export interface DiagnosticSpecialtyOption {
  id: DiagnosticSpecialtyId;
  label: string;
  icon: DiagnosticSpecialtyIconId;
  liftPercent: number;
  arcPathLength: number;
  sparklinePath: string;
  arrowPoints: string;
  blueprintFocus: string;
}

export const CTA_HERO_COPY = {
  badge: 'FREE CLINICAL GROWTH AUDIT',
  headline: 'Ready to Become the #1 Authority in Your Specialty?',
  subline:
    'Claim your custom organic content, local SEO, and patient acquisition blueprint.',
  ctaLabel: 'Book Your Strategy Call',
  reassurance: '30-min 1:1 clinical review • No ad spend required',
} as const;

export const CTA_DIAGNOSTIC_COPY = {
  title: 'Clinical Authority Diagnostic',
  subtitle: 'Interactive Roadmap Generator',
  metricLabel: 'Projected Organic Lift',
  gaugeCaption: 'Avg. Authority Growth',
  availabilityLabel: '4 Partner Slots Open This Month',
} as const;

export const DIAGNOSTIC_SPECIALTIES: readonly DiagnosticSpecialtyOption[] = [
  {
    id: 'surgical-orthopedics',
    label: 'Surgical & Orthopedics',
    icon: 'check',
    liftPercent: 312,
    arcPathLength: 0.78,
    sparklinePath: 'M 72 120 C 88 119 96 112 108 114 C 120 116 131 106 144 98',
    arrowPoints: '149,95 140,96.5 145,103.5',
    blueprintFocus: 'High-case-value surgical consult funnels & regional #1 SEO dominance',
  },
  {
    id: 'dermatology-aesthetics',
    label: 'Dermatology & Aesthetics',
    icon: 'droplet',
    liftPercent: 285,
    arcPathLength: 0.72,
    sparklinePath: 'M 72 120 C 86 117 98 115 110 111 C 122 108 133 105 144 100',
    arrowPoints: '149,97.5 140,98.5 144.5,105.5',
    blueprintFocus: 'Patient education Reels engine & self-pay aesthetic consult bookings',
  },
  {
    id: 'cardiology-specialty',
    label: 'Cardiology & Specialty',
    icon: 'heart-pulse',
    liftPercent: 264,
    arcPathLength: 0.68,
    sparklinePath: 'M 72 121 C 87 118 99 116 111 112 C 123 109 133 106 144 102',
    arrowPoints: '149,100 140,100.5 144,107.5',
    blueprintFocus: 'Medical press features, executive podcasts & pre-educated referrals',
  },
] as const;

export const DEFAULT_DIAGNOSTIC_SPECIALTY_ID: DiagnosticSpecialtyId =
  'surgical-orthopedics';

export const CTA_BOOKING_SLOTS = [
  'Tue · 10:00 AM EST',
  'Wed · 2:30 PM EST',
  'Thu · 11:00 AM EST',
  'Fri · 9:30 AM EST',
] as const;

export interface StrategyCallBookingInput {
  specialty: string;
  slot: string;
  fullName: string;
  email: string;
  practiceName: string;
}

export interface StrategyCallBookingValidation {
  valid: boolean;
  errors: Partial<Record<keyof StrategyCallBookingInput, string>>;
}

export function getDiagnosticSpecialty(
  id: DiagnosticSpecialtyId
): DiagnosticSpecialtyOption {
  return (
    DIAGNOSTIC_SPECIALTIES.find((item) => item.id === id) ??
    DIAGNOSTIC_SPECIALTIES[0]
  );
}

export const MIN_MONTHLY_CONSULTS = 15;
export const MAX_MONTHLY_CONSULTS = 120;
export const DEFAULT_MONTHLY_CONSULTS = 35;

export interface DiagnosticProjectionResult {
  monthlyConsults: number;
  adjustedLiftPercent: number;
  adjustedArcPathLength: number;
  addedMonthlyConsults: number;
  projectedMonthlyConsults: number;
}

export function calculateProjectedDiagnosticMetrics(
  specialty: DiagnosticSpecialtyOption,
  monthlyConsults: number
): DiagnosticProjectionResult {
  const safeConsults = Number.isFinite(monthlyConsults)
    ? Math.min(MAX_MONTHLY_CONSULTS, Math.max(MIN_MONTHLY_CONSULTS, Math.round(monthlyConsults)))
    : DEFAULT_MONTHLY_CONSULTS;

  const deltaFromBaseline = safeConsults - DEFAULT_MONTHLY_CONSULTS;
  const scaleOffset = Math.round(deltaFromBaseline * 0.32);
  const adjustedLiftPercent = Math.max(180, specialty.liftPercent + scaleOffset);

  const arcDelta = deltaFromBaseline * 0.0011;
  const adjustedArcPathLength = Number(
    Math.min(0.92, Math.max(0.54, specialty.arcPathLength + arcDelta)).toFixed(3)
  );

  const addedMonthlyConsults = Math.round(
    safeConsults * (adjustedLiftPercent / 100)
  );

  return {
    monthlyConsults: safeConsults,
    adjustedLiftPercent,
    adjustedArcPathLength,
    addedMonthlyConsults,
    projectedMonthlyConsults: safeConsults + addedMonthlyConsults,
  };
}

export function validateStrategyCallBooking(
  values: StrategyCallBookingInput
): StrategyCallBookingValidation {
  const errors: Partial<Record<keyof StrategyCallBookingInput, string>> = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid clinical or work email.';
  }
  if (!values.practiceName.trim()) {
    errors.practiceName = 'Please enter your practice or organization name.';
  }
  if (!values.slot.trim()) {
    errors.slot = 'Please choose a preferred 30-min slot.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
