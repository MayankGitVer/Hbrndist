import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { MoveHorizontal, Play } from 'lucide-react';
import { resolveCursorMode, type CursorMode } from '@/src/utils/motionHooks';

const CURSOR_SPRING = {
  stiffness: 520,
  damping: 36,
  mass: 0.25,
} as const;

export function CustomCursor() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, CURSOR_SPRING);
  const y = useSpring(rawY, CURSOR_SPRING);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      prefersReducedMotion
    ) {
      setEnabled(false);
      return;
    }

    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handlePointerMove = (event: PointerEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      if (!target) {
        setMode('default');
        return;
      }

      const cursorZone = target.closest<HTMLElement>('[data-cursor]');
      const interactiveTarget = target.closest(
        'a, button, [role="tab"], [role="radio"], input, select, textarea, [data-interactive="true"]'
      );

      setMode(
        resolveCursorMode(
          cursorZone?.getAttribute('data-cursor'),
          Boolean(interactiveTarget)
        )
      );
    };

    const handlePointerDown = () => setPressed(true);
    const handlePointerUp = () => setPressed(false);
    const handleMouseLeave = () => {
      setVisible(false);
      setPressed(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const isPillMode = mode === 'play' || mode === 'scrub';

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.15 }}
      className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 select-none"
    >
      <AnimatePresence mode="wait">
        {isPillMode ? (
          <motion.div
            key={mode}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: pressed ? 0.92 : 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-1.5 rounded-full border border-[#2563EB]/25 bg-[#0B1220]/90 px-3 py-1.5 text-[11px] font-bold tracking-tight text-white shadow-[0_10px_24px_-6px_rgba(11,18,32,0.4)] backdrop-blur-md"
          >
            {mode === 'play' ? (
              <>
                <Play className="h-3 w-3 fill-white text-white" />
                <span>Play</span>
              </>
            ) : (
              <>
                <MoveHorizontal className="h-3.5 w-3.5 text-[#60A5FA]" />
                <span>Scrub</span>
              </>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="ring"
            animate={{
              scale: pressed
                ? 0.82
                : mode === 'explore'
                  ? 1.55
                  : mode === 'interactive'
                    ? 1.25
                    : 1,
              borderColor:
                mode === 'explore' || mode === 'interactive'
                  ? 'rgba(37, 99, 235, 0.65)'
                  : 'rgba(37, 99, 235, 0.35)',
              backgroundColor:
                mode === 'explore'
                  ? 'rgba(37, 99, 235, 0.08)'
                  : 'rgba(255, 255, 255, 0.03)',
            }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] backdrop-blur-[1px]"
          >
            <span
              className={`h-1 w-1 rounded-full transition-transform duration-150 ${
                mode === 'explore' || mode === 'interactive'
                  ? 'scale-125 bg-[#2563EB]'
                  : 'bg-[#2563EB]/75'
              }`}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
