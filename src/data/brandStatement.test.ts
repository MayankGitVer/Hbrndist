import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND_STATEMENT_AVATARS,
  BRAND_STATEMENT_CLINIC_PREVIEW,
  BRAND_STATEMENT_SEGMENTS,
  getTotalStatementWords,
  getWordScrollWindow,
} from './brandStatement';

test('BRAND_STATEMENT_SEGMENTS reconstructs the exact editorial copy', () => {
  const text = BRAND_STATEMENT_SEGMENTS.map((segment) => segment.words.join(' ')).join(' ');
  assert.equal(
    text,
    'Healthcarebrandist enhances brand value of healthcare professionals & businesses with a compliant 360° growth engine.'
  );
  assert.equal(getTotalStatementWords(), 15);
});

test('BRAND_STATEMENT_AVATARS defines 3 clinical portraits with symmetric hover fan offsets', () => {
  assert.equal(BRAND_STATEMENT_AVATARS.length, 3);
  assert.deepEqual(
    BRAND_STATEMENT_AVATARS.map((a) => a.hoverOffsetX),
    [-7, 0, 7]
  );
  for (const avatar of BRAND_STATEMENT_AVATARS) {
    assert.ok(avatar.src.startsWith('/src/assets/images/'));
    assert.ok(avatar.alt.length > 0);
  }
  assert.ok(BRAND_STATEMENT_CLINIC_PREVIEW.src.startsWith('/src/assets/images/'));
});

test('getWordScrollWindow produces strictly increasing bounded windows across all words', () => {
  const total = getTotalStatementWords();
  let previousStart = -1;

  for (let i = 0; i < total; i += 1) {
    const [start, peak, end] = getWordScrollWindow(i, total);
    assert.ok(start >= 0 && start < peak && peak < end && end <= 1);
    assert.ok(start > previousStart);
    previousStart = start;
  }

  const [, , lastEnd] = getWordScrollWindow(total - 1, total);
  assert.ok(lastEnd <= 1);
});
