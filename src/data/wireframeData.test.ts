import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NAV_LINKS,
  PROCESS_STEPS,
  SPECIALTY_DECK,
  WHY_HEALTHCARE_STATES,
  getSpecialtyById,
  validateAuditSubmission,
} from './wireframeData';

test('NAV_LINKS defines the 4 exact anchor sections', () => {
  assert.deepEqual(
    NAV_LINKS.map((n) => n.label),
    ['Growth Engine', 'Clinicians', 'Impact', 'Strategy Call']
  );
});

test('WHY_HEALTHCARE_STATES contains 4 nodes for both friction and system modes', () => {
  assert.equal(WHY_HEALTHCARE_STATES.friction.nodes.length, 4);
  assert.equal(WHY_HEALTHCARE_STATES.system.nodes.length, 4);
  assert.notEqual(
    WHY_HEALTHCARE_STATES.friction.stageTag,
    WHY_HEALTHCARE_STATES.system.stageTag
  );
});

test('SPECIALTY_DECK returns all 4 healthcare audiences and resolves lookup', () => {
  assert.equal(SPECIALTY_DECK.length, 4);
  assert.equal(getSpecialtyById('dentists').tabLabel, 'Dentists');
  assert.equal(getSpecialtyById('csuite').tabLabel, 'Medical C-Suite');
});

test('PROCESS_STEPS defines 3 sequential execution steps', () => {
  assert.equal(PROCESS_STEPS.length, 3);
  assert.deepEqual(
    PROCESS_STEPS.map((s) => s.timeframe),
    ['Days 1–7', 'Days 8–21', 'Day 22+']
  );
});

test('validateAuditSubmission rejects invalid or empty fields and accepts valid input', () => {
  const invalid = validateAuditSubmission({
    role: 'Doctor',
    goal: 'Organic Patient Leads',
    fullName: '',
    email: 'invalid-email',
    practiceName: 'A',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.practiceName);

  const valid = validateAuditSubmission({
    role: 'Dentist',
    goal: 'High-Value Case Volume',
    fullName: 'Dr. Elena Rostova',
    email: 'elena@rostovadental.com',
    practiceName: 'Rostova Implant Institute',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
