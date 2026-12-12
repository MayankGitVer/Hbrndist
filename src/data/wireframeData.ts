export interface NavLinkItem {
  label: string;
  targetId: string;
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Growth Engine', targetId: '#connected-engine' },
  { label: 'Clinicians', targetId: '#trusted-clinicians' },
  { label: 'Impact', targetId: '#clinical-impact' },
  { label: 'Strategy Call', targetId: '#cta-strategy' },
] as const;

export type SpecialtyId = 'doctors' | 'dentists' | 'physios' | 'csuite';

export interface SpecialtyDeckItem {
  id: SpecialtyId;
  tabLabel: string;
  frameTag: string;
  roleTitle: string;
  bottleneckTag: string;
  outcomeMetricSlot: string;
  outcomeLabel: string;
  blueprintTag: string;
  blueprintModules: readonly string[];
}

export const SPECIALTY_DECK: readonly SpecialtyDeckItem[] = [
  {
    id: 'doctors',
    tabLabel: 'Doctors',
    frameTag: '[SPECIALTY_CARD // DOCTORS_01]',
    roleTitle: 'Specialist Physicians & Private Clinics',
    bottleneckTag: '[BOTTLENECK // REFERRAL_DEPENDENCY]',
    outcomeMetricSlot: '[METRIC_SLOT // +142% DIRECT_CONSULTS]',
    outcomeLabel: 'Direct Patient Consult Pipeline',
    blueprintTag: '[BLUEPRINT_UI // AUTHORITY_CLINIC_STACK]',
    blueprintModules: [
      '[MODULE_A // CLINICAL_SEARCH_AUTHORITY]',
      '[MODULE_B // PATIENT_TRUST_DOSSIER]',
      '[MODULE_C // CONSULT_BOOKING_ROUTING]',
    ],
  },
  {
    id: 'dentists',
    tabLabel: 'Dentists',
    frameTag: '[SPECIALTY_CARD // DENTISTS_02]',
    roleTitle: 'Cosmetic, Implant & Multi-Chair Dental Groups',
    bottleneckTag: '[BOTTLENECK // LOW_TICKET_AD_CHURN]',
    outcomeMetricSlot: '[METRIC_SLOT // 3.8x HIGH_CASE_ROI]',
    outcomeLabel: 'Full-Arch & Cosmetic Case Volume',
    blueprintTag: '[BLUEPRINT_UI // HIGH_VALUE_CASE_FUNNEL]',
    blueprintModules: [
      '[MODULE_A // CASE_VALUE_POSITIONING]',
      '[MODULE_B // LOCAL_INTENT_CAPTURE]',
      '[MODULE_C // CHAIR_UTILIZATION_SYNC]',
    ],
  },
  {
    id: 'physios',
    tabLabel: 'Physiotherapists',
    frameTag: '[SPECIALTY_CARD // PHYSIOS_03]',
    roleTitle: 'Sports Medicine & Rehab Practices',
    bottleneckTag: '[BOTTLENECK // SEASONAL_DROP_OFF]',
    outcomeMetricSlot: '[METRIC_SLOT // +94% RETENTION_RATE]',
    outcomeLabel: 'Recurring Care Plan Continuity',
    blueprintTag: '[BLUEPRINT_UI // REHAB_GROWTH_LOOP]',
    blueprintModules: [
      '[MODULE_A // INJURY_INTENT_CONTENT]',
      '[MODULE_B // CLINICIAN_BRAND_SYSTEM]',
      '[MODULE_C // PLAN_COMPLETION_NURTURE]',
    ],
  },
  {
    id: 'csuite',
    tabLabel: 'Medical C-Suite',
    frameTag: '[SPECIALTY_CARD // MED_CSUITE_04]',
    roleTitle: 'Hospital Systems, MedTech & Multi-Site Leaders',
    bottleneckTag: '[BOTTLENECK // FRAGMENTED_BRAND_EQUITY]',
    outcomeMetricSlot: '[METRIC_SLOT // $2.8M ENTERPRISE_PIPELINE]',
    outcomeLabel: 'Institutional Authority & Deal Velocity',
    blueprintTag: '[BLUEPRINT_UI // ENTERPRISE_COMPLIANCE_GRID]',
    blueprintModules: [
      '[MODULE_A // EXECUTIVE_THOUGHT_LEADERSHIP]',
      '[MODULE_B // MULTI_LOCATION_BRAND_ARCH]',
      '[MODULE_C // REGULATORY_SAFE_CONVERSION]',
    ],
  },
] as const;

export type WhyHealthcareMode = 'friction' | 'system';

export interface PipelineNode {
  nodeId: string;
  slotTag: string;
  title: string;
  detailSlot: string;
  metricBadge: string;
}

export interface WhyHealthcareState {
  mode: WhyHealthcareMode;
  stageTag: string;
  nodes: readonly PipelineNode[];
  summaryLabel: string;
  summaryMetric: string;
}

export const WHY_HEALTHCARE_STATES: Record<WhyHealthcareMode, WhyHealthcareState> = {
  friction: {
    mode: 'friction',
    stageTag: '[STAGE_STATE // GENERIC_AGENCY_FRICTION]',
    nodes: [
      {
        nodeId: 'Node 01',
        slotTag: '[NODE_01 // BRIEFING]',
        title: 'Generalist Onboarding',
        detailSlot: '[TEMPLATE_COPY // NON_CLINICAL]',
        metricBadge: '4–6 Weeks Lag',
      },
      {
        nodeId: 'Node 02',
        slotTag: '[NODE_02 // COMPLIANCE]',
        title: 'Regulatory Rework',
        detailSlot: '[COMPLIANCE_ERROR // AD_REJECTIONS]',
        metricBadge: 'High Review Churn',
      },
      {
        nodeId: 'Node 03',
        slotTag: '[NODE_03 // TRAFFIC]',
        title: 'Paid Click Dependency',
        detailSlot: '[RISING_CAC // UNQUALIFIED_LEADS]',
        metricBadge: '0% Compounding Asset',
      },
      {
        nodeId: 'Node 04',
        slotTag: '[NODE_04 // OUTCOME]',
        title: 'No-Show Consults',
        detailSlot: '[LEAKY_INTAKE // LOW_TRUST]',
        metricBadge: 'Unpredictable ROI',
      },
    ],
    summaryLabel: '[SUMMARY_BAR // FRICTION_DIAGNOSTIC]',
    summaryMetric: 'Generic playbooks erode clinical authority and reset pipeline every month.',
  },
  system: {
    mode: 'system',
    stageTag: '[STAGE_STATE // HEALTHCAREBRANDIST_SYSTEM]',
    nodes: [
      {
        nodeId: 'Node 01',
        slotTag: '[NODE_01 // DIAGNOSTIC]',
        title: 'Clinical Positioning',
        detailSlot: '[SPECIALTY_DNA // PEER_AUTHORITY]',
        metricBadge: 'Days 1–7 Sprint',
      },
      {
        nodeId: 'Node 02',
        slotTag: '[NODE_02 // ARCHITECTURE]',
        title: 'Compliant Brand System',
        detailSlot: '[MEDICAL_GRADE // ZERO_FRICTION]',
        metricBadge: '100% Claim-Safe',
      },
      {
        nodeId: 'Node 03',
        slotTag: '[NODE_03 // ENGINE]',
        title: 'Organic Search Capture',
        detailSlot: '[HIGH_INTENT // COMPOUND_FLOW]',
        metricBadge: '+148% Inbound Growth',
      },
      {
        nodeId: 'Node 04',
        slotTag: '[NODE_04 // CONVERSION]',
        title: 'Pre-Qualified Bookings',
        detailSlot: '[HIGH_TRUST // DIRECT_SCHEDULE]',
        metricBadge: '3.4x Organic ROI',
      },
    ],
    summaryLabel: '[SUMMARY_BAR // SYSTEM_OUTPUT]',
    summaryMetric: 'Healthcare-native brand authority + organic lead architecture that compounds.',
  },
};

export interface ProcessStepItem {
  stepTag: string;
  timeframe: string;
  title: string;
  descriptor: string;
  previewTag: string;
}

export const PROCESS_STEPS: readonly ProcessStepItem[] = [
  {
    stepTag: 'Step 01',
    timeframe: 'Days 1–7',
    title: 'Clinical Brand & Demand Audit',
    descriptor: '[DESCRIPTOR_SLOT // SPECIALTY_GAP_AND_SEARCH_MAPPING]',
    previewTag: '[MINI_PREVIEW_01 // AUDIT_MATRIX]',
  },
  {
    stepTag: 'Step 02',
    timeframe: 'Days 8–21',
    title: 'Authority Identity & Funnel Build',
    descriptor: '[DESCRIPTOR_SLOT // VISUAL_SYSTEM_AND_CONVERSION_STAGE]',
    previewTag: '[MINI_PREVIEW_02 // SYSTEM_BLUEPRINT]',
  },
  {
    stepTag: 'Step 03',
    timeframe: 'Day 22+',
    title: 'Compounding Organic Lead Engine',
    descriptor: '[DESCRIPTOR_SLOT // CONTINUOUS_PATIENT_AND_C_SUITE_FLOW]',
    previewTag: '[MINI_PREVIEW_03 // GROWTH_TELEMETRY]',
  },
] as const;

export const AUDIT_ROLES = [
  'Doctor',
  'Dentist',
  'Physiotherapist',
  'Medical C-Suite',
] as const;

export const AUDIT_GOALS = [
  'Organic Patient Leads',
  'Authority Rebrand',
  'High-Value Case Volume',
  'Enterprise Pipeline',
] as const;

export interface AuditFormValues {
  role: string;
  goal: string;
  fullName: string;
  email: string;
  practiceName: string;
}

export interface AuditValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof AuditFormValues, string>>;
}

export function getSpecialtyById(id: SpecialtyId): SpecialtyDeckItem {
  return SPECIALTY_DECK.find((item) => item.id === id) ?? SPECIALTY_DECK[0];
}

export function validateAuditSubmission(values: AuditFormValues): AuditValidationResult {
  const errors: Partial<Record<keyof AuditFormValues, string>> = {};

  if (!values.role.trim()) {
    errors.role = 'Please select your clinical or executive role.';
  }
  if (!values.goal.trim()) {
    errors.goal = 'Please select your primary growth objective.';
  }
  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }

  const emailTrimmed = values.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailTrimmed)) {
    errors.email = 'Enter a valid work email address.';
  }

  if (values.practiceName.trim().length < 2) {
    errors.practiceName = 'Enter your clinic or organization name.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
