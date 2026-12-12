import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONNECTED_ENGINE_HEADER,
  PODCAST_WAVEFORM_BARS,
  REEL_DECK_CARDS,
  easeOutExpo,
  formatCountUpValue,
} from './connectedEngine.ts';

test('CONNECTED_ENGINE_HEADER defines exact headline and subline copy', () => {
  assert.equal(CONNECTED_ENGINE_HEADER.headline, 'Connected Organic Branding Engine.');
  assert.equal(
    CONNECTED_ENGINE_HEADER.subline,
    'A continuous clinical pipeline from patient awareness to category prestige.'
  );
});

test('REEL_DECK_CARDS defines 3 clinical practitioners with outward hover fanning', () => {
  assert.equal(REEL_DECK_CARDS.length, 3);
  assert.equal(REEL_DECK_CARDS[0].tiltDeg, -8);
  assert.equal(REEL_DECK_CARDS[1].tiltDeg, 0);
  assert.equal(REEL_DECK_CARDS[2].tiltDeg, 8);
  assert.ok(REEL_DECK_CARDS[0].hoverTiltDeg < REEL_DECK_CARDS[0].tiltDeg);
  assert.equal(REEL_DECK_CARDS[1].hoverTiltDeg, 0);
  assert.ok(REEL_DECK_CARDS[2].hoverTiltDeg > REEL_DECK_CARDS[2].tiltDeg);
});

test('PODCAST_WAVEFORM_BARS contains 28 normalized amplitude values', () => {
  assert.equal(PODCAST_WAVEFORM_BARS.length, 28);
  for (const height of PODCAST_WAVEFORM_BARS) {
    assert.ok(height >= 20 && height <= 100);
  }
});

test('formatCountUpValue and easeOutExpo produce bounded, formatted values', () => {
  assert.equal(formatCountUpValue(214, { prefix: '+', suffix: '%' }), '+214%');
  assert.equal(formatCountUpValue(4.2, { suffix: 'x', decimals: 1 }), '4.2x');
  assert.equal(formatCountUpValue(1, { prefix: '#' }), '#1');
  assert.equal(easeOutExpo(0), 0);
  assert.equal(easeOutExpo(1), 1);
  assert.ok(easeOutExpo(0.5) > 0.9);
});
