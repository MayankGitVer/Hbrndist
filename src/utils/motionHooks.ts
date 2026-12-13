import { useCallback, useEffect, useRef, useState } from 'react';
import {
  useMotionValue,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from 'motion/react';

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const SNAPPY_SPRING = {
  type: 'spring',
  stiffness: 420,
  damping: 28,
} as const;

export const SPATIAL_SPRING = {
  type: 'spring',
  stiffness: 280,
  damping: 26,
} as const;

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export interface RectBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Computes bounded magnetic offset in pixels from cursor coordinates and element bounds.
 */
export function computeMagneticDelta(
  clientX: number,
  clientY: number,
  rect: RectBounds,
  maxOffsetPx: number = 6
): { x: number; y: number } {
  if (rect.width <= 0 || rect.height <= 0 || maxOffsetPx <= 0) {
    return { x: 0, y: 0 };
  }
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const normalizedX = clampNumber((clientX - centerX) / (rect.width / 2), -1, 1);
  const normalizedY = clampNumber((clientY - centerY) / (rect.height / 2), -1, 1);
  return {
    x: Number((normalizedX * maxOffsetPx).toFixed(2)),
    y: Number((normalizedY * maxOffsetPx).toFixed(2)),
  };
}

/**
 * Computes bounded subtle 3D tilt angles (degrees) from cursor position over a card.
 */
export function computePointerTilt(
  clientX: number,
  clientY: number,
  rect: RectBounds,
  maxTiltDeg: number = 1.75
): { rotateX: number; rotateY: number } {
  if (rect.width <= 0 || rect.height <= 0 || maxTiltDeg <= 0) {
    return { rotateX: 0, rotateY: 0 };
  }
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const nx = clampNumber((clientX - centerX) / (rect.width / 2), -1, 1);
  const ny = clampNumber((clientY - centerY) / (rect.height / 2), -1, 1);
  return {
    rotateX: Number((-ny * maxTiltDeg).toFixed(2)),
    rotateY: Number((nx * maxTiltDeg).toFixed(2)),
  };
}

export interface ScrollSpySectionMetric {
  targetId: string;
  top: number;
  bottom: number;
}

/**
 * Determines which navigation targetId is active for a given viewport anchor offset.
 * Returns null while still inside top-of-page intro sections before any nav target starts.
 */
export function computeScrollSpyActiveTarget(
  sections: readonly ScrollSpySectionMetric[],
  anchorLinePx: number = 180
): string | null {
  if (sections.length === 0) return null;

  let activeTarget: string | null = null;
  for (const section of sections) {
    if (section.top <= anchorLinePx) {
      activeTarget = section.targetId;
    }
  }
  return activeTarget;
}

export type CursorMode = 'default' | 'interactive' | 'play' | 'scrub' | 'explore';

export function resolveCursorMode(
  dataCursorValue: string | null | undefined,
  isInteractiveElement: boolean
): CursorMode {
  if (
    dataCursorValue === 'play' ||
    dataCursorValue === 'scrub' ||
    dataCursorValue === 'explore'
  ) {
    return dataCursorValue;
  }
  return isInteractiveElement ? 'interactive' : 'default';
}

export function computeStageParallaxOffset(
  clientX: number,
  clientY: number,
  rect: RectBounds,
  maxX: number = 10,
  maxY: number = 6
): { x: number; y: number } {
  if (rect.width <= 0 || rect.height <= 0) {
    return { x: 0, y: 0 };
  }
  const nx = clampNumber(((clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
  const ny = clampNumber(((clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
  return {
    x: Number((nx * maxX).toFixed(2)),
    y: Number((ny * maxY).toFixed(2)),
  };
}

function useFinePointerCapable(): boolean {
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  return isFinePointer;
}

export interface MagneticPullResult<T extends HTMLElement = HTMLElement> {
  ref: React.RefObject<T | null>;
  x: MotionValue<number>;
  y: MotionValue<number>;
  onMouseMove: (event: React.MouseEvent<T>) => void;
  onMouseLeave: () => void;
}

/**
 * Pointer-following magnetic pull hook, automatically disabled under
 * `prefers-reduced-motion` and coarse touch pointers.
 */
export function useMagneticPull<T extends HTMLElement = HTMLElement>(
  maxOffsetPx: number = 6
): MagneticPullResult<T> {
  const ref = useRef<T | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isFinePointer = useFinePointerCapable();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 360, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 360, damping: 24, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion || !isFinePointer) {
      rawX.set(0);
      rawY.set(0);
    }
  }, [prefersReducedMotion, isFinePointer, rawX, rawY]);

  const onMouseMove = useCallback(
    (event: React.MouseEvent<T>) => {
      if (prefersReducedMotion || !isFinePointer || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const delta = computeMagneticDelta(
        event.clientX,
        event.clientY,
        rect,
        maxOffsetPx
      );
      rawX.set(delta.x);
      rawY.set(delta.y);
    },
    [prefersReducedMotion, isFinePointer, maxOffsetPx, rawX, rawY]
  );

  const onMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return { ref, x, y, onMouseMove, onMouseLeave };
}

export interface CardPointerTiltResult<T extends HTMLElement = HTMLElement> {
  ref: React.RefObject<T | null>;
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
  onMouseMove: (event: React.MouseEvent<T>) => void;
  onMouseLeave: () => void;
}

/**
 * Subtle GPU-only spatial 3D tilt hook (`±maxTiltDeg`) for bento cards on desktop pointers.
 */
export function useCardPointerTilt<T extends HTMLElement = HTMLElement>(
  maxTiltDeg: number = 1.6
): CardPointerTiltResult<T> {
  const ref = useRef<T | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isFinePointer = useFinePointerCapable();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (prefersReducedMotion || !isFinePointer) {
      rawRotateX.set(0);
      rawRotateY.set(0);
    }
  }, [prefersReducedMotion, isFinePointer, rawRotateX, rawRotateY]);

  const onMouseMove = useCallback(
    (event: React.MouseEvent<T>) => {
      if (prefersReducedMotion || !isFinePointer || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const tilt = computePointerTilt(
        event.clientX,
        event.clientY,
        rect,
        maxTiltDeg
      );
      rawRotateX.set(tilt.rotateX);
      rawRotateY.set(tilt.rotateY);
    },
    [prefersReducedMotion, isFinePointer, maxTiltDeg, rawRotateX, rawRotateY]
  );

  const onMouseLeave = useCallback(() => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  }, [rawRotateX, rawRotateY]);

  return { ref, rotateX, rotateY, onMouseMove, onMouseLeave };
}
