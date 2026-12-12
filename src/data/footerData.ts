export interface FooterLinkItem {
  label: string;
  targetId?: string;
  legalDocId?: FooterLegalDocId;
}

export interface FooterNavColumn {
  id: string;
  heading: string;
  links: readonly FooterLinkItem[];
}

export type FooterSocialId = 'linkedin' | 'instagram' | 'youtube' | 'x';

export interface FooterSocialItem {
  id: FooterSocialId;
  label: string;
  handle: string;
  channelTitle: string;
  description: string;
}

export type FooterLegalDocId = 'privacy' | 'terms' | 'ethics';

export interface FooterLegalDoc {
  id: FooterLegalDocId;
  title: string;
  updatedLabel: string;
  summary: string;
  points: readonly string[];
}

export const FOOTER_BRAND = {
  name: 'Healthcarebrandist',
  displayWordmark: 'healthcarebrandist',
  tagline:
    'The organic authority & patient acquisition engine for leading clinical practices.',
  copyright: '© 2026 Healthcarebrandist. All rights reserved.',
} as const;

export const FOOTER_SOCIAL_LINKS: readonly FooterSocialItem[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: '@healthcarebrandist',
    channelTitle: 'Healthcarebrandist on LinkedIn',
    description:
      'Executive brand architecture briefings, physician thought-leadership systems, and clinical growth benchmarks.',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@healthcarebrandist',
    channelTitle: 'Healthcarebrandist on Instagram',
    description:
      'Short-form doctor reels breakdowns, high-trust clinic identity studies, and patient education carousels.',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@healthcarebrandist',
    channelTitle: 'Healthcarebrandist on YouTube',
    description:
      'Full clinician podcast episodes, local SEO walkthroughs, and multi-specialty organic acquisition case studies.',
  },
  {
    id: 'x',
    label: 'X',
    handle: '@hcbrandist',
    channelTitle: 'Healthcarebrandist on X',
    description:
      'Daily insights on healthcare search authority, medical press placements, and compliant patient demand.',
  },
] as const;

export const FOOTER_NAV_COLUMNS: readonly FooterNavColumn[] = [
  {
    id: 'growth-engines',
    heading: 'Growth Engines',
    links: [
      { label: 'Organic Reels', targetId: '#connected-engine' },
      { label: 'Local #1 SEO', targetId: '#connected-engine' },
      { label: 'Medical Press', targetId: '#connected-engine' },
      { label: 'Patient Funnels', targetId: '#connected-engine' },
    ],
  },
  {
    id: 'specialties',
    heading: 'Specialties',
    links: [
      { label: 'Orthopedics', targetId: '#cta-strategy' },
      { label: 'Dermatology', targetId: '#cta-strategy' },
      { label: 'Cardiology', targetId: '#cta-strategy' },
      { label: 'Cosmetic Dental', targetId: '#trusted-clinicians' },
    ],
  },
  {
    id: 'company',
    heading: 'Company',
    links: [
      { label: 'Case Studies', targetId: '#clinical-impact' },
      { label: 'Methodology', targetId: '#brand-statement' },
      { label: 'About Us', targetId: '#brand-statement' },
      { label: 'Book Audit', targetId: '#cta-strategy' },
    ],
  },
  {
    id: 'legal',
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', legalDocId: 'privacy' },
      { label: 'Terms of Service', legalDocId: 'terms' },
      { label: 'Clinical Ethics', legalDocId: 'ethics' },
    ],
  },
] as const;

export const FOOTER_LEGAL_DOCS: Record<FooterLegalDocId, FooterLegalDoc> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    updatedLabel: 'Effective January 2026',
    summary:
      'Healthcarebrandist collects only the practice contact details voluntarily submitted during growth audit and strategy call requests.',
    points: [
      'Inquiry data is used solely to prepare your specialty organic growth blueprint and schedule your 1:1 clinical review.',
      'We never request, ingest, or store Protected Health Information (PHI) inside marketing audit forms.',
      'Practice records are never sold, rented, or syndicated to third-party lead brokers.',
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms of Service',
    updatedLabel: 'Effective January 2026',
    summary:
      'All organic brand assets, search architectures, and editorial frameworks produced under client engagement are governed by clear milestone agreements.',
    points: [
      'Clients retain 100% ownership of published website domains, search equity, social channels, and medical press placements.',
      'Projected growth benchmarks reflect historical multi-specialty medians and vary by regional market saturation.',
      'Strategy call reservations are non-binding consultations with zero upfront retainer obligation.',
    ],
  },
  ethics: {
    id: 'ethics',
    title: 'Clinical Ethics',
    updatedLabel: 'Medical Compliance Standard 2026',
    summary:
      'Every campaign, reel, and editorial placement is engineered to uphold patient dignity, clinical accuracy, and healthcare advertising regulations.',
    points: [
      'Zero unverified clinical outcome claims, misleading urgency tactics, or non-consensual patient imagery.',
      'Editorial content is reviewed alongside qualified practitioners prior to distribution across search and social channels.',
      'Aligned with HIPAA privacy boundaries, FTC substantiation standards, and medical board ethical guidelines.',
    ],
  },
};

export function getFooterLegalDoc(id: FooterLegalDocId): FooterLegalDoc {
  return FOOTER_LEGAL_DOCS[id];
}

export function getFooterSocialItem(id: FooterSocialId): FooterSocialItem {
  return (
    FOOTER_SOCIAL_LINKS.find((item) => item.id === id) ?? FOOTER_SOCIAL_LINKS[0]
  );
}
