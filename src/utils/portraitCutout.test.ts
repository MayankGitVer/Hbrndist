import test from 'node:test';
import assert from 'node:assert/strict';
import { applyEdgeFloodCutout } from './portraitCutout';

function makeGrid(width: number, height: number, r: number, g: number, b: number): Uint8ClampedArray {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    data[i * 4] = r;
    data[i * 4 + 1] = g;
    data[i * 4 + 2] = b;
    data[i * 4 + 3] = 255;
  }
  return data;
}

function setPixel(
  data: Uint8ClampedArray,
  width: number,
  x: number,
  y: number,
  r: number,
  g: number,
  b: number
) {
  const p = (y * width + x) * 4;
  data[p] = r;
  data[p + 1] = g;
  data[p + 2] = b;
  data[p + 3] = 255;
}

test('applyEdgeFloodCutout clears bright studio background while preserving dark subject border and interior white lab coat', () => {
  const w = 7;
  const h = 7;
  // Bright studio background (#F2F6FA)
  const data = makeGrid(w, h, 242, 246, 250);

  // Draw a closed dark silhouette ring around x=2..4, y=2..6 enclosing an interior white coat pixel at (3,4)
  for (let y = 2; y <= 6; y++) {
    setPixel(data, w, 2, y, 25, 35, 55);
    setPixel(data, w, 4, y, 25, 35, 55);
  }
  setPixel(data, w, 3, 2, 25, 35, 55);
  // Interior pure white lab coat pixels at (3,3), (3,4), (3,5), (3,6)
  for (let y = 3; y <= 6; y++) {
    setPixel(data, w, 3, y, 255, 255, 255);
  }

  applyEdgeFloodCutout(data, w, h);

  // Exterior corner (0,0) should be transparent
  assert.equal(data[3], 0);
  // Exterior right (6,3) should be transparent
  assert.equal(data[(3 * w + 6) * 4 + 3], 0);
  // Dark outline (2,3) remains opaque
  assert.equal(data[(3 * w + 2) * 4 + 3], 255);
  // Interior white lab coat pixel (3,4) remains completely opaque!
  assert.equal(data[(4 * w + 3) * 4 + 3], 255);
});
