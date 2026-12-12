export interface CutoutOptions {
  minLuminance?: number;
  maxSaturation?: number;
  maxColorDistance?: number;
}

/**
 * Removes bright neutral studio backgrounds connected to the top, left, and right
 * edges while preserving interior white garments (such as a doctor's white lab coat).
 */
export function applyEdgeFloodCutout(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  options: CutoutOptions = {}
): void {
  if (width <= 0 || height <= 0 || data.length < width * height * 4) {
    return;
  }

  const minLum = options.minLuminance ?? 202;
  const maxSat = options.maxSaturation ?? 30;
  const maxDist = options.maxColorDistance ?? 44;

  // Sample reference background from top-left pixel
  const refR = data[0];
  const refG = data[1];
  const refB = data[2];

  const total = width * height;
  const visited = new Uint8Array(total);
  const removed = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isBackgroundCandidate = (idx: number): boolean => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];

    const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
    const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
    const lum = (r + g + b) / 3;
    const sat = maxC - minC;

    if (lum < minLum || sat > maxSat) {
      return false;
    }

    const dr = Math.abs(r - refR);
    const dg = Math.abs(g - refG);
    const db = Math.abs(b - refB);
    return dr <= maxDist && dg <= maxDist && db <= maxDist;
  };

  const enqueueIfCandidate = (idx: number) => {
    if (visited[idx]) return;
    visited[idx] = 1;
    if (isBackgroundCandidate(idx)) {
      removed[idx] = 1;
      queue[tail++] = idx;
    }
  };

  // Seed along top row, left column, and right column (not bottom edge where coat exits)
  for (let x = 0; x < width; x++) {
    enqueueIfCandidate(x);
  }
  for (let y = 1; y < height - 1; y++) {
    enqueueIfCandidate(y * width);
    enqueueIfCandidate(y * width + (width - 1));
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % width;
    const y = (idx - x) / width;

    if (x > 0) enqueueIfCandidate(idx - 1);
    if (x < width - 1) enqueueIfCandidate(idx + 1);
    if (y > 0) enqueueIfCandidate(idx - width);
    if (y < height - 1) enqueueIfCandidate(idx + width);
  }

  // Apply alpha=0 to flood-filled exterior background & softly feather 1px boundary
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const p = idx * 4;

      if (removed[idx]) {
        data[p + 3] = 0;
        continue;
      }

      // Check 4-connected neighbors for soft edge anti-aliasing
      let transparentNeighbors = 0;
      if (x > 0 && removed[idx - 1]) transparentNeighbors++;
      if (x < width - 1 && removed[idx + 1]) transparentNeighbors++;
      if (y > 0 && removed[idx - width]) transparentNeighbors++;
      if (y < height - 1 && removed[idx + width]) transparentNeighbors++;

      if (transparentNeighbors > 0) {
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const lum = (r + g + b) / 3;
        if (lum > 185) {
          const factor = Math.max(0.25, 1 - transparentNeighbors * 0.24);
          data[p + 3] = Math.round(data[p + 3] * factor);
        }
      }
    }
  }
}
