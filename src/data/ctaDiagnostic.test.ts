import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CTA_DIAGNOSTIC_COPY,
  CTA_HERO_COPY,
  DEFAULT_DIAGNOSTIC_SPECIALTY_ID,
  DIAGNOSTIC_SPECIALTIES,
  getDiagnosticSpecialty,
  validateStrategyCallBooking,
} from './ctaDiagnostic.ts';

test('CTA_HERO_COPY and CTA_DIAGNOSTIC_COPY match Section 6 copy spec', () => {
  assert.equal(CTA_HERO_COPY.badge, 'FREE CLINICAL GROWTH AUDIT');
  assert.equal(
    CTA_HERO_COPY.headline,
    'Ready to Become the #1 Authority in Your Specialty?'
  );
  assert.equal(CTA_HERO_COPY.ctaLabel, 'Book Your Strategy Call');
  assert.equal(CTA_DIAGNOSTIC_COPY.title, 'Clinical Authority Diagnostic');
  assert.equal(CTA_DIAGNOSTIC_COPY.availabilityLabel, '4 Partner Slots Open This Month');
});

test('DIAGNOSTIC_SPECIALTIES defines all 3 specialties with exact lift KPIs and arc lengths', () => {
  assert.equal(DIAGNOSTIC_SPECIALTIES.length, 3);
  assert.equal(DEFAULT_DIAGNOSTIC_SPECIALTY_ID, 'surgical-orthopedics');

  const ortho = getDiagnosticSpecialty('surgical-orthopedics');
  const derm = getDiagnosticSpecialty('dermatology-aesthetics');
  const cardio = getDiagnosticSpecialty('cardiology-specialty');

  assert.equal(ortho.label, 'Surgical & Orthopedics');
  assert.equal(ortho.liftPercent, 312);
  assert.equal(ortho.arcPathLength, 0.78);

  assert.equal(derm.label, 'Dermatology & Aesthetics');
  assert.equal(derm.liftPercent, 285);
  assert.equal(derm.arcPathLength, 0.72);

  assert.equal(cardio.label, 'Cardiology & Specialty');
  assert.equal(cardio.liftPercent, 264);
  assert.equal(cardio.arcPathLength, 0.68);
});

test('validateStrategyCallBooking validates required fields and email format', () => {
  const invalid = validateStrategyCallBooking({
    specialty: 'Surgical & Orthopedics',
    slot: '',
    fullName: '',
    email: 'invalid-email',
    practiceName: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.practiceName);
  assert.ok(invalid.errors.slot);

  const valid = validateStrategyCallBooking({
    specialty: 'Surgical & Orthopedics',
    slot: 'Tue · 10:00 AM EST',
    fullName: 'Dr. Marcus Vance',
    email: 'mvance@apexspine.org',
    practiceName: 'Apex Spine & Joint Institute',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
