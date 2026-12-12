import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TRUSTED_CLINICIANS_HEADER,
  TRUSTED_CLINICIANS_PROFILES,
  getAdjacentClinicianIndex,
} from './trustedClinicians.ts';

test('TRUSTED_CLINICIANS_HEADER defines exact headline and subline copy', () => {
  assert.equal(TRUSTED_CLINICIANS_HEADER.headline, 'Trusted by Leading Clinicians.');
  assert.equal(
    TRUSTED_CLINICIANS_HEADER.subline,
    'How specialized practices turn clinical authority into predictable patient growth.'
  );
});

test('TRUSTED_CLINICIANS_PROFILES defines 4 clinician spotlights with 3 metric cards and portrait assets', () => {
  assert.equal(TRUSTED_CLINICIANS_PROFILES.length, 4);
  assert.equal(TRUSTED_CLINICIANS_PROFILES[0].name, 'Dr. Elena Rostova, DO');
  assert.equal(TRUSTED_CLINICIANS_PROFILES[1].name, 'Dr. Marcus Vance, MD');
  assert.equal(TRUSTED_CLINICIANS_PROFILES[2].name, 'Dr. Aris Thorne, MD');
  assert.equal(TRUSTED_CLINICIANS_PROFILES[3].name, 'Dr. Maya Lin, DDS');

  for (const profile of TRUSTED_CLINICIANS_PROFILES) {
    assert.equal(profile.metrics.length, 3);
    assert.ok(profile.portraitSrc.startsWith('/src/assets/images/'));
    assert.ok(profile.quote.length > 40);
  }
});

test('getAdjacentClinicianIndex wraps cleanly forward and backward across 4 slides', () => {
  assert.equal(getAdjacentClinicianIndex(0, -1), 3);
  assert.equal(getAdjacentClinicianIndex(3, 1), 0);
  assert.equal(getAdjacentClinicianIndex(1, 1), 2);
  assert.equal(getAdjacentClinicianIndex(2, -1), 1);
});
