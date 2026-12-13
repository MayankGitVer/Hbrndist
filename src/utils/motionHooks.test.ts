import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clampNumber,
  computeMagneticDelta,
  computePointerTilt,
  computeScrollSpyActiveTarget,
  computeStageParallaxOffset,
  resolveCursorMode,
} from './motionHooks.ts';

test('clampNumber keeps values within [min, max]', () => {
  assert.equal(clampNumber(5, 0, 10), 5);
  assert.equal(clampNumber(-4, 0, 10), 0);
  assert.equal(clampNumber(42, 0, 10), 10);
  assert.equal(clampNumber(Number.NaN, 2, 10), 2);
});

test('computeMagneticDelta returns bounded offset proportional to cursor offset', () => {
  const rect = { left: 100, top: 200, width: 200, height: 60 };
  const center = computeMagneticDelta(200, 230, rect, 6);
  assert.deepEqual(center, { x: 0, y: 0 });

  const rightEdge = computeMagneticDelta(300, 260, rect, 6);
  assert.deepEqual(rightEdge, { x: 6, y: 6 });

  const farOutside = computeMagneticDelta(900, -400, rect, 6);
  assert.deepEqual(farOutside, { x: 6, y: -6 });
});

test('computePointerTilt returns bounded 3D angles with natural tilt polarity', () => {
  const rect = { left: 0, top: 0, width: 400, height: 400 };
  const topLeft = computePointerTilt(0, 0, rect, 2);
  assert.deepEqual(topLeft, { rotateX: 2, rotateY: -2 });

  const bottomRight = computePointerTilt(400, 400, rect, 2);
  assert.deepEqual(bottomRight, { rotateX: -2, rotateY: 2 });
});

test('computeScrollSpyActiveTarget selects active section as scroll progresses', () => {
  const atHero = [
    { targetId: '#connected-engine', top: 900, bottom: 1650 },
    { targetId: '#trusted-clinicians', top: 1650, bottom: 2400 },
    { targetId: '#clinical-impact', top: 2400, bottom: 3150 },
    { targetId: '#cta-strategy', top: 3150, bottom: 3850 },
  ];
  assert.equal(computeScrollSpyActiveTarget(atHero, 220), null);

  const atClinicians = [
    { targetId: '#connected-engine', top: -640, bottom: 110 },
    { targetId: '#trusted-clinicians', top: 110, bottom: 860 },
    { targetId: '#clinical-impact', top: 860, bottom: 1610 },
    { targetId: '#cta-strategy', top: 1610, bottom: 2310 },
  ];
  assert.equal(computeScrollSpyActiveTarget(atClinicians, 220), '#trusted-clinicians');

  const atCta = [
    { targetId: '#connected-engine', top: -2100, bottom: -1350 },
    { targetId: '#trusted-clinicians', top: -1350, bottom: -600 },
    { targetId: '#clinical-impact', top: -600, bottom: 150 },
    { targetId: '#cta-strategy', top: 150, bottom: 850 },
  ];
  assert.equal(computeScrollSpyActiveTarget(atCta, 220), '#cta-strategy');
});

test('resolveCursorMode prioritizes explicit data-cursor zones before interactive fallback', () => {
  assert.equal(resolveCursorMode('play', true), 'play');
  assert.equal(resolveCursorMode('scrub', false), 'scrub');
  assert.equal(resolveCursorMode('explore', true), 'explore');
  assert.equal(resolveCursorMode(null, true), 'interactive');
  assert.equal(resolveCursorMode(undefined, false), 'default');
  assert.equal(resolveCursorMode('unknown', false), 'default');
});

test('computeStageParallaxOffset returns bounded multi-plane offsets', () => {
  const rect = { left: 0, top: 0, width: 1000, height: 800 };
  assert.deepEqual(computeStageParallaxOffset(500, 400, rect, 10, 6), {
    x: 0,
    y: 0,
  });
  assert.deepEqual(computeStageParallaxOffset(0, 0, rect, 10, 6), {
    x: -10,
    y: -6,
  });
  assert.deepEqual(computeStageParallaxOffset(1000, 800, rect, 10, 6), {
    x: 10,
    y: 6,
  });
});
