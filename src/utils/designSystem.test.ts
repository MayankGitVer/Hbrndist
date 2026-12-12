import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DESIGN_TOKENS,
  LAYOUT_TOKENS,
  clampMagneticOffset,
  getCellularOrbStyles,
  getMeshSurfaceConfig,
} from './designSystem';

test('DESIGN_TOKENS contains all required semantic colors and exact hex values', () => {
  const byVar = new Map(DESIGN_TOKENS.map((t) => [t.cssVar, t.hex]));

  assert.equal(byVar.get('--bg-canvas'), '#FFFFFF');
  assert.equal(byVar.get('--bg-recessed'), '#F4F6FA');
  assert.equal(byVar.get('--text-primary'), '#0B1220');
  assert.equal(byVar.get('--text-secondary'), '#475569');
  assert.equal(byVar.get('--accent-cobalt'), '#2563EB');
  assert.equal(byVar.get('--accent-green'), '#10B981');
  assert.equal(byVar.get('--accent-purple'), '#7C3AED');
});

test('LAYOUT_TOKENS enforces compact desktop viewport section rhythm and container rules', () => {
  assert.equal(LAYOUT_TOKENS.containerClass, 'max-w-[1360px] mx-auto px-6 md:px-10');
  assert.equal(LAYOUT_TOKENS.sectionRhythmClass, 'py-14 lg:py-16');
  assert.equal(LAYOUT_TOKENS.recessedRadiusPx, 32);
  assert.equal(LAYOUT_TOKENS.microGridSizePx, 24);
});

test('getMeshSurfaceConfig supports luminous-cobalt and sculpted-light modes', () => {
  const luminous = getMeshSurfaceConfig('luminous-cobalt');
  assert.equal(luminous.tone, 'dark');
  assert.ok(luminous.summary.includes('#1D4ED8'));

  const sculpted = getMeshSurfaceConfig('sculpted-light');
  assert.equal(sculpted.tone, 'light');
  assert.ok(sculpted.summary.includes('#FFFFFF'));
});

test('getCellularOrbStyles enforces translucent glass center, chromatic rim, and 8px blur', () => {
  const small = getCellularOrbStyles('cobalt', 8);
  assert.equal(small.sizePx, 24);
  assert.equal(small.centerFill, 'rgba(255, 255, 255, 0.06)');
  assert.equal(small.backdropBlurPx, 8);
  assert.equal(small.rimColorHex, '#2563EB');
  assert.ok(small.insetHighlightShadow.includes('rgba(255, 255, 255, 0.85)'));

  const green = getCellularOrbStyles('green', 120);
  assert.equal(green.rimColorHex, '#10B981');
  assert.ok(green.insetHighlightShadow.includes('rgba(16, 185, 129, 0.45)'));

  const purple = getCellularOrbStyles('purple', 96);
  assert.equal(purple.rimColorHex, '#7C3AED');
  assert.ok(purple.insetHighlightShadow.includes('rgba(124, 58, 237, 0.45)'));
});

test('clampMagneticOffset bounds pointer offsets safely', () => {
  assert.deepEqual(clampMagneticOffset(24, -18, 8), { x: 8, y: -8 });
  assert.deepEqual(clampMagneticOffset(3.256, -4.123, 8), { x: 3.26, y: -4.12 });
  assert.deepEqual(clampMagneticOffset(0, 0, 8), { x: 0, y: 0 });
});
