import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FOOTER_BRAND,
  FOOTER_LEGAL_DOCS,
  FOOTER_NAV_COLUMNS,
  FOOTER_SOCIAL_LINKS,
  getFooterLegalDoc,
  getFooterSocialItem,
} from './footerData';

test('FOOTER_BRAND defines exact display wordmark, tagline, and copyright', () => {
  assert.equal(FOOTER_BRAND.name, 'Healthcarebrandist');
  assert.equal(FOOTER_BRAND.displayWordmark, 'healthcarebrandist');
  assert.equal(
    FOOTER_BRAND.tagline,
    'The organic authority & patient acquisition engine for leading clinical practices.'
  );
  assert.equal(
    FOOTER_BRAND.copyright,
    '© 2026 Healthcarebrandist. All rights reserved.'
  );
});

test('FOOTER_NAV_COLUMNS defines the 4 exact editorial columns and links', () => {
  assert.deepEqual(
    FOOTER_NAV_COLUMNS.map((col) => col.heading),
    ['Growth Engines', 'Specialties', 'Company', 'Legal']
  );
  assert.deepEqual(
    FOOTER_NAV_COLUMNS[0].links.map((l) => l.label),
    ['Organic Reels', 'Local #1 SEO', 'Medical Press', 'Patient Funnels']
  );
  assert.deepEqual(
    FOOTER_NAV_COLUMNS[1].links.map((l) => l.label),
    ['Orthopedics', 'Dermatology', 'Cardiology', 'Cosmetic Dental']
  );
  assert.deepEqual(
    FOOTER_NAV_COLUMNS[2].links.map((l) => l.label),
    ['Case Studies', 'Methodology', 'About Us', 'Book Audit']
  );
  assert.deepEqual(
    FOOTER_NAV_COLUMNS[3].links.map((l) => l.label),
    ['Privacy Policy', 'Terms of Service', 'Clinical Ethics']
  );
});

test('FOOTER_SOCIAL_LINKS defines 4 social buttons and resolves lookup', () => {
  assert.deepEqual(
    FOOTER_SOCIAL_LINKS.map((s) => s.id),
    ['linkedin', 'instagram', 'youtube', 'x']
  );
  assert.equal(getFooterSocialItem('youtube').label, 'YouTube');
});

test('FOOTER_LEGAL_DOCS provides complete copy for all 3 legal links', () => {
  assert.equal(Object.keys(FOOTER_LEGAL_DOCS).length, 3);
  assert.equal(getFooterLegalDoc('ethics').title, 'Clinical Ethics');
  assert.ok(getFooterLegalDoc('privacy').points.length >= 3);
});
