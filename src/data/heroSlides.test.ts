import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HERO_CAROUSEL_INTERVAL_MS,
  HERO_CASE_STUDY,
  HERO_SLIDES,
  getNextSlideIndex,
} from './heroSlides';

test('HERO_SLIDES defines all 4 healthcare professional slides with 3 micro-cards each', () => {
  assert.equal(HERO_SLIDES.length, 4);
  assert.equal(HERO_CAROUSEL_INTERVAL_MS, 4500);

  for (const slide of HERO_SLIDES) {
    assert.ok(slide.portraitSrc.startsWith('/src/assets/images/'));
    assert.equal(slide.microCards.length, 3);
    assert.deepEqual(
      slide.microCards.map((c) => c.anchor),
      ['left-shoulder', 'upper-chest', 'mid-torso']
    );
    for (const card of slide.microCards) {
      assert.ok(card.detailMetric.length > 0);
      assert.ok(card.detailSummary.length > 0);
    }
  }
});

test('HERO_CASE_STUDY defines the 3 required metrics and thumbnail asset', () => {
  assert.ok(HERO_CASE_STUDY.thumbSrc.startsWith('/src/assets/images/'));
  assert.deepEqual(
    HERO_CASE_STUDY.metrics.map((m) => m.value),
    ['+214%', '3.8x', '100%']
  );
});

test('getNextSlideIndex wraps cleanly around carousel bounds', () => {
  assert.equal(getNextSlideIndex(0, 4), 1);
  assert.equal(getNextSlideIndex(2, 4), 3);
  assert.equal(getNextSlideIndex(3, 4), 0);
  assert.equal(getNextSlideIndex(0, 0), 0);
});
