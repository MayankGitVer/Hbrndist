import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  CalendarCheck,
  Camera,
  CheckSquare,
  Heart,
  Home,
  MapPin,
  Mic,
  Pause,
  Play,
  PlusSquare,
  Search,
  ShieldCheck,
  Star,
  TrendingUp,
  User,
} from 'lucide-react';
import {
  CONNECTED_ENGINE_HEADER,
  FUNNEL_SIGNAL_DOTS,
  MODULE_02_ASSETS,
  MODULE_03_ASSETS,
  PODCAST_WAVEFORM_BARS,
  REEL_DECK_CARDS,
  easeOutExpo,
  formatCountUpValue,
  type EngineStageId,
} from '@/src/data/connectedEngine';
import { SNAPPY_SPRING, useCardPointerTilt } from '@/src/utils/motionHooks';

const ENTRANCE_EASE = [0.22, 1, 0.36, 1] as const;

const MODULE_SPRING = {
  type: 'spring',
  stiffness: 260,
  damping: 26,
} as const;

const DECK_SPRING = {
  type: 'spring',
  stiffness: 320,
  damping: 24,
} as const;

interface CountUpNumberProps {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  isInView: boolean;
  prefersReducedMotion: boolean;
}

function CountUpNumber({
  target,
  prefix = '',
  suffix = '',
  decimals = 0,
  isInView,
  prefersReducedMotion,
}: CountUpNumberProps) {
  const [displayValue, setDisplayValue] = useState<number>(
    prefersReducedMotion ? target : 0
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }
    if (!isInView) return;

    let frameId = 0;
    const durationMs = 1100;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = easeOutExpo(progress);
      setDisplayValue(target * eased);
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isInView, prefersReducedMotion, target]);

  return (
    <span className="tabular-nums">
      {formatCountUpValue(displayValue, { prefix, suffix, decimals })}
    </span>
  );
}

/**
 * Column 01 Stepped Cobalt Blue SVG Silhouette (Desktop).
 * - Upper L-shaped stepped squircle tucking inward at (x=295, y=340) with 28px fillets.
 * - Lower complementary stepped squircle (14px channel gap) rising at (x=309, y=246..516).
 * - Subtle rgba(255,255,255,0.12) rounded square overlays + 1px white/15 geometric grid lines.
 */
function Module01BackdropSvg() {
  const upperPath =
    'M 30 4 L 390 4 Q 418 4 418 32 L 418 204 Q 418 232 390 232 L 323 232 Q 295 232 295 260 L 295 312 Q 295 340 267 340 L 30 340 Q 2 340 2 312 L 2 32 Q 2 4 30 4 Z';
  const lowerPath =
    'M 337 246 L 390 246 Q 418 246 418 274 L 418 488 Q 418 516 390 516 L 30 516 Q 2 516 2 488 L 2 382 Q 2 354 30 354 L 281 354 Q 309 354 309 326 L 309 274 Q 309 246 337 246 Z';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 520"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block overflow-visible"
    >
      <defs>
        <linearGradient
          id="hb-m1-grad"
          x1="0"
          y1="0"
          x2="420"
          y2="520"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="45%" stopColor="#2563EB" />
          <stop offset="85%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#4F8DFD" />
        </linearGradient>
        <filter id="hb-m1-shadow" x="-12%" y="-10%" width="124%" height="126%">
          <feDropShadow
            dx="0"
            dy="16"
            stdDeviation="14"
            floodColor="#1D4ED8"
            floodOpacity="0.28"
          />
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="5"
            floodColor="#0B1220"
            floodOpacity="0.1"
          />
        </filter>
        <clipPath id="hb-m1-upper-clip">
          <path d={upperPath} />
        </clipPath>
        <clipPath id="hb-m1-lower-clip">
          <path d={lowerPath} />
        </clipPath>
      </defs>

      <g filter="url(#hb-m1-shadow)">
        {/* Upper L-Shaped Cobalt Blue Stepped Squircle */}
        <g clipPath="url(#hb-m1-upper-clip)">
          <rect x="0" y="0" width="420" height="520" fill="url(#hb-m1-grad)" />
          {/* 1px white/15 architectural geometric grid lines */}
          <line x1="358" y1="0" x2="358" y2="232" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="306" y1="68" x2="420" y2="68" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="0" y1="154" x2="94" y2="154" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          {/* Translucent rounded square overlays */}
          <rect
            x="336"
            y="-12"
            width="86"
            height="86"
            rx="22"
            fill="rgba(255,255,255,0.12)"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
          />
          <rect
            x="308"
            y="48"
            width="52"
            height="52"
            rx="14"
            fill="rgba(255,255,255,0.12)"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
          />
          <rect
            x="-26"
            y="188"
            width="102"
            height="102"
            rx="24"
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
        </g>

        {/* Lower Complementary L-Shaped Cobalt Blue Squircle */}
        <g clipPath="url(#hb-m1-lower-clip)">
          <rect x="0" y="0" width="420" height="520" fill="url(#hb-m1-grad)" />
          {/* 1px white/15 architectural geometric lines */}
          <line x1="358" y1="246" x2="358" y2="520" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="250" y1="452" x2="420" y2="452" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <rect
            x="344"
            y="296"
            width="64"
            height="64"
            rx="16"
            fill="rgba(255,255,255,0.12)"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
          />
          <circle
            cx="336"
            cy="444"
            r="94"
            fill="none"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
        </g>

        {/* Specular inner bevel rims */}
        <path
          d={upperPath}
          fill="none"
          stroke="rgba(255,255,255,0.44)"
          strokeWidth="1.4"
        />
        <path
          d={lowerPath}
          fill="none"
          stroke="rgba(255,255,255,0.44)"
          strokeWidth="1.4"
        />
      </g>
    </svg>
  );
}

/**
 * Column 02 Stepped White SVG Silhouette (Desktop).
 * - Upper white stepped squircle: steps up on the right (x=270, y=150..320) for #1 Local SEO,
 *   steps left at y=320, and drops down on the left leg (x=2..110, y=320..406).
 * - Lower complementary white stepped squircle (14px S-channel gap): wraps all the way under
 *   the left leg (x=2..418, y=420..516), steps up in the middle (y=334) for Medical Press Feature,
 *   and rises on the right (x=284..418, y=164..516) for #1 Local SEO and 4.2x.
 */
function Module02BackdropSvg() {
  const upperPath =
    'M 30 4 L 390 4 Q 418 4 418 32 L 418 106 Q 418 134 390 134 L 298 134 Q 270 134 270 162 L 270 270 Q 270 298 242 298 L 138 298 Q 110 298 110 326 L 110 378 Q 110 406 82 406 L 30 406 Q 2 406 2 378 L 2 32 Q 2 4 30 4 Z';
  const lowerPath =
    'M 312 148 L 390 148 Q 418 148 418 176 L 418 488 Q 418 516 390 516 L 30 516 Q 2 516 2 488 L 2 448 Q 2 420 30 420 L 96 420 Q 124 420 124 392 L 124 340 Q 124 312 152 312 L 256 312 Q 284 312 284 284 L 284 176 Q 284 148 312 148 Z';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 520"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block overflow-visible"
    >
      <defs>
        <filter id="hb-m2-shadow" x="-12%" y="-10%" width="124%" height="126%">
          <feDropShadow
            dx="0"
            dy="14"
            stdDeviation="13"
            floodColor="#0B1220"
            floodOpacity="0.075"
          />
          <feDropShadow
            dx="0"
            dy="3"
            stdDeviation="4"
            floodColor="#0B1220"
            floodOpacity="0.04"
          />
        </filter>
        <radialGradient id="hb-m2-ice-tint" cx="18%" cy="88%" r="48%">
          <stop offset="0%" stopColor="rgba(219, 234, 254, 0.42)" />
          <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
        </radialGradient>
        <clipPath id="hb-m2-upper-clip">
          <path d={upperPath} />
        </clipPath>
        <clipPath id="hb-m2-lower-clip">
          <path d={lowerPath} />
        </clipPath>
      </defs>

      <g filter="url(#hb-m2-shadow)">
        {/* Upper White Stepped Squircle */}
        <g clipPath="url(#hb-m2-upper-clip)">
          <rect x="0" y="0" width="420" height="520" fill="#FFFFFF" />
          <rect
            x="338"
            y="-14"
            width="96"
            height="96"
            rx="24"
            fill="rgba(37,99,235,0.03)"
            stroke="rgba(37,99,235,0.07)"
            strokeWidth="1"
          />
        </g>

        {/* Lower Complementary White Stepped Squircle */}
        <g clipPath="url(#hb-m2-lower-clip)">
          <rect x="0" y="0" width="420" height="520" fill="#FFFFFF" />
          <rect x="0" y="0" width="420" height="520" fill="url(#hb-m2-ice-tint)" />
          {/* L-shaped architectural hairline from #1 Local SEO down and left into Medical Press Feature */}
          <path
            d="M 348 296 L 348 368 Q 348 380 336 380 L 258 380"
            fill="none"
            stroke="rgba(148, 163, 184, 0.58)"
            strokeWidth="1.25"
          />
        </g>

        {/* Crisp 1.25px structural outlines */}
        <path
          d={upperPath}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="1.25"
        />
        <path
          d={lowerPath}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="1.25"
        />
      </g>
    </svg>
  );
}

/**
 * Column 03 Stepped Cobalt Blue SVG Silhouette (Desktop).
 * - Upper L-shaped Cobalt Blue stepped squircle stepping down on left (x=0..96, y=296..396)
 *   and tucking up on right (y=296) with 28px fillets.
 * - Lower complementary Cobalt Blue squircle (14px gap) rising on right (x=110..418, y=310..516).
 * - Subtle rgba(255,255,255,0.12) rounded square overlays + 1px white/15 geometric grid lines.
 */
function Module03BackdropSvg() {
  const upperPath =
    'M 30 4 L 390 4 Q 418 4 418 32 L 418 268 Q 418 296 390 296 L 124 296 Q 96 296 96 324 L 96 368 Q 96 396 68 396 L 30 396 Q 2 396 2 368 L 2 32 Q 2 4 30 4 Z';
  const lowerPath =
    'M 138 310 L 390 310 Q 418 310 418 338 L 418 488 Q 418 516 390 516 L 30 516 Q 2 516 2 488 L 2 438 Q 2 410 30 410 L 82 410 Q 110 410 110 382 L 110 338 Q 110 310 138 310 Z';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 520"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block overflow-visible"
    >
      <defs>
        <linearGradient
          id="hb-m3-grad"
          x1="0"
          y1="0"
          x2="420"
          y2="520"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="45%" stopColor="#2563EB" />
          <stop offset="85%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#4F8DFD" />
        </linearGradient>
        <filter id="hb-m3-shadow" x="-12%" y="-10%" width="124%" height="126%">
          <feDropShadow
            dx="0"
            dy="16"
            stdDeviation="14"
            floodColor="#1D4ED8"
            floodOpacity="0.28"
          />
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="5"
            floodColor="#0B1220"
            floodOpacity="0.1"
          />
        </filter>
        <clipPath id="hb-m3-upper-clip">
          <path d={upperPath} />
        </clipPath>
        <clipPath id="hb-m3-lower-clip">
          <path d={lowerPath} />
        </clipPath>
      </defs>

      <g filter="url(#hb-m3-shadow)">
        {/* Upper L-Shaped Cobalt Blue Stepped Squircle */}
        <g clipPath="url(#hb-m3-upper-clip)">
          <rect x="0" y="0" width="420" height="520" fill="url(#hb-m3-grad)" />
          {/* 1px white/15 architectural geometric grid lines */}
          <line x1="358" y1="0" x2="358" y2="296" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="298" y1="68" x2="420" y2="68" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="0" y1="278" x2="96" y2="278" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <rect
            x="336"
            y="-12"
            width="86"
            height="86"
            rx="22"
            fill="rgba(255,255,255,0.12)"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
          />
          <rect
            x="308"
            y="48"
            width="52"
            height="52"
            rx="14"
            fill="rgba(255,255,255,0.12)"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
          />
        </g>

        {/* Lower Complementary Cobalt Blue Squircle */}
        <g clipPath="url(#hb-m3-lower-clip)">
          <rect x="0" y="0" width="420" height="520" fill="url(#hb-m3-grad)" />
          {/* 1px white/15 geometric grid lines */}
          <line x1="110" y1="448" x2="420" y2="448" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <rect
            x="16"
            y="424"
            width="74"
            height="74"
            rx="20"
            fill="rgba(255,255,255,0.12)"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
          />
          <circle
            cx="330"
            cy="380"
            r="108"
            fill="none"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
        </g>

        <path
          d={upperPath}
          fill="none"
          stroke="rgba(255,255,255,0.44)"
          strokeWidth="1.4"
        />
        <path
          d={lowerPath}
          fill="none"
          stroke="rgba(255,255,255,0.44)"
          strokeWidth="1.4"
        />
      </g>
    </svg>
  );
}

/**
 * Crisp angled miniature MEDICAL JOURNAL newspaper spread SVG thumbnail.
 */
function MedicalJournalSpreadSvg() {
  return (
    <svg
      width="58"
      height="50"
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 drop-shadow-[0_4px_10px_rgba(11,18,32,0.12)]"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="hb-journal-photo-clip">
          <rect x="33" y="21" width="18" height="20" rx="1.5" />
        </clipPath>
      </defs>
      <g transform="rotate(-5 32 28)">
        {/* Back folded page */}
        <rect
          x="10"
          y="8"
          width="48"
          height="40"
          rx="3"
          fill="#E2E8F0"
          stroke="#CBD5E1"
          strokeWidth="0.9"
        />
        {/* Front open journal page */}
        <rect
          x="6"
          y="6"
          width="49"
          height="41"
          rx="3"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1"
        />
        {/* Center spine fold line */}
        <line
          x1="30"
          y1="6"
          x2="30"
          y2="47"
          stroke="#E2E8F0"
          strokeWidth="0.9"
        />
        {/* Masthead */}
        <rect x="9" y="9.5" width="43" height="6.5" rx="1" fill="#0B1220" />
        <text
          x="30.5"
          y="14.3"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="4.1"
          fontWeight="800"
          letterSpacing="0.06em"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          MEDICAL JOURNAL
        </text>
        {/* Left article column */}
        <rect x="9.5" y="19" width="17" height="2.2" rx="0.8" fill="#1E293B" />
        <rect x="9.5" y="23" width="17" height="1.5" rx="0.7" fill="#94A3B8" />
        <rect x="9.5" y="26" width="15" height="1.5" rx="0.7" fill="#94A3B8" />
        <rect x="9.5" y="29" width="17" height="1.5" rx="0.7" fill="#CBD5E1" />
        <rect x="9.5" y="32" width="14" height="1.5" rx="0.7" fill="#CBD5E1" />
        <rect x="9.5" y="35" width="16.5" height="1.5" rx="0.7" fill="#CBD5E1" />
        <rect x="9.5" y="38" width="12" height="1.5" rx="0.7" fill="#CBD5E1" />
        {/* Right page: Tiny Doctor Portrait + Caption lines */}
        <rect
          x="33"
          y="21"
          width="18"
          height="20"
          rx="1.5"
          fill="#EFF6FF"
          stroke="#BFDBFE"
          strokeWidth="0.75"
        />
        <image
          href={MODULE_02_ASSETS.pressThumbSrc}
          x="33"
          y="21"
          width="18"
          height="20"
          preserveAspectRatio="xMidYMin slice"
          clipPath="url(#hb-journal-photo-clip)"
        />
        <rect x="33" y="42.5" width="18" height="1.4" rx="0.7" fill="#64748B" />
      </g>
    </svg>
  );
}

/**
 * Intricate Healthcare Excellence Award Emblem with crossed golden-olive laurel wreaths,
 * top 5-star arc, medical cross, circular seal reading "Top 1% Accredited",
 * and bottom banner ribbon reading "EXCELLENCE".
 */
function AwardMedalEmblem({
  isHovered,
  prefersReducedMotion,
}: {
  isHovered: boolean;
  prefersReducedMotion: boolean;
}) {
  return (
    <div className="relative h-[92px] w-[92px] shrink-0 overflow-hidden rounded-2xl flex items-center justify-center">
      <svg
        width="90"
        height="90"
        viewBox="0 0 90 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="hb-award-champagne"
            x1="16"
            y1="12"
            x2="74"
            y2="78"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FAF0DC" />
            <stop offset="48%" stopColor="#D4B77C" />
            <stop offset="100%" stopColor="#9C7B42" />
          </linearGradient>
          <linearGradient
            id="hb-award-olive"
            x1="12"
            y1="14"
            x2="78"
            y2="72"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#949F69" />
            <stop offset="100%" stopColor="#5C663F" />
          </linearGradient>
          <linearGradient
            id="hb-award-steel"
            x1="14"
            y1="14"
            x2="76"
            y2="76"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="50%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
        </defs>

        {/* Crossed Golden-Olive Laurel Wreath Stems */}
        <path
          d="M28 69C16 60 11.5 43 16 26.5C18.5 19.5 23.5 14.5 29 12"
          stroke="#5C663F"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M62 69C74 60 78.5 43 74 26.5C71.5 19.5 66.5 14.5 61 12"
          stroke="#5C663F"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Crossed lower stem tips */}
        <path
          d="M36 72.5L51 67M54 72.5L39 67"
          stroke="#5C663F"
          strokeWidth="1.35"
          strokeLinecap="round"
        />

        {/* Paired Golden-Olive Laurel Leaves */}
        {[20, 29, 38, 47, 56, 63].map((cy, idx) => {
          const offsetX = idx === 2 || idx === 3 ? -1 : idx === 0 || idx === 5 ? 3.5 : 1;
          const leftX = 13.5 + offsetX;
          const rightX = 76.5 - offsetX;
          return (
            <g key={cy}>
              <ellipse
                cx={leftX}
                cy={cy}
                rx="3.6"
                ry="1.85"
                transform={`rotate(-34 ${leftX} ${cy})`}
                fill="url(#hb-award-olive)"
              />
              <ellipse
                cx={rightX}
                cy={cy}
                rx="3.6"
                ry="1.85"
                transform={`rotate(34 ${rightX} ${cy})`}
                fill="url(#hb-award-olive)"
              />
            </g>
          );
        })}

        {/* Top 5-Star Arc */}
        {[
          { x: 32, y: 15.5 },
          { x: 38.2, y: 12.2 },
          { x: 45, y: 11 },
          { x: 51.8, y: 12.2 },
          { x: 58, y: 15.5 },
        ].map((star, idx) => (
          <path
            key={idx}
            d={`M ${star.x} ${star.y - 2.3} L ${star.x + 0.65} ${star.y - 0.65} L ${star.x + 2.3} ${star.y - 0.55} L ${star.x + 1} ${star.y + 0.55} L ${star.x + 1.4} ${star.y + 2.2} L ${star.x} ${star.y + 1.25} L ${star.x - 1.4} ${star.y + 2.2} L ${star.x - 1} ${star.y + 0.55} L ${star.x - 2.3} ${star.y - 0.55} L ${star.x - 0.65} ${star.y - 0.65} Z`}
            fill="#8D7A48"
          />
        ))}

        {/* Circular Seal Rim & Inner Disc */}
        <circle
          cx="45"
          cy="45"
          r="24.5"
          fill="url(#hb-award-steel)"
          stroke="#475569"
          strokeWidth="1"
        />
        <circle
          cx="45"
          cy="45"
          r="21"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1"
        />

        {/* Medical Cross Crest */}
        <path
          d="M42.3 28.2H47.7V31.8H51.3V37.2H47.7V40.8H42.3V37.2H38.7V31.8H42.3V28.2Z"
          fill="url(#hb-award-champagne)"
          stroke="#64748B"
          strokeWidth="0.75"
        />

        <text
          x="45"
          y="49"
          textAnchor="middle"
          fill="#0B1220"
          fontSize="7.8"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Top 1%
        </text>
        <text
          x="45"
          y="56.5"
          textAnchor="middle"
          fill="#475569"
          fontSize="5.6"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Accredited
        </text>

        {/* Bottom Banner Ribbon */}
        <path
          d="M21 61H69L64.8 70.2H25.2L21 61Z"
          fill="url(#hb-award-champagne)"
          stroke="#64748B"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <text
          x="45"
          y="67.5"
          textAnchor="middle"
          fill="#0B1220"
          fontSize="5.4"
          fontWeight="800"
          letterSpacing="0.06em"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          EXCELLENCE
        </text>
      </svg>

      {!prefersReducedMotion ? (
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ x: isHovered ? ['-130%', '140%'] : '-130%' }}
          transition={{ duration: 0.75, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 w-10 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/60 to-transparent"
        />
      ) : null}
    </div>
  );
}

export function ConnectedEngineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isInView = useInView(sectionRef, { once: true, amount: 'some' });

  const [hoveredStage, setHoveredStage] = useState<EngineStageId | null>(null);
  const [isDeckHovered, setIsDeckHovered] = useState(false);
  const [isBroadcastHovered, setIsBroadcastHovered] = useState(false);
  const [isBroadcastPlaying, setIsBroadcastPlaying] = useState(false);
  const [broadcastElapsedSec, setBroadcastElapsedSec] = useState(0);
  const [isAwardHovered, setIsAwardHovered] = useState(false);
  const [isTrustCardHovered, setIsTrustCardHovered] = useState(false);

  const module1Tilt = useCardPointerTilt<HTMLElement>(1.35);
  const module2Tilt = useCardPointerTilt<HTMLElement>(1.35);
  const module3Tilt = useCardPointerTilt<HTMLElement>(1.35);

  useEffect(() => {
    if (!isBroadcastPlaying) return;
    const intervalId = window.setInterval(() => {
      setBroadcastElapsedSec((prev) => (prev + 1) % 31);
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [isBroadcastPlaying]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-16, 16]
  );

  const getModuleAnimation = (stageId: EngineStageId) => {
    const isActive = hoveredStage === stageId;
    const isDimmed = hoveredStage !== null && hoveredStage !== stageId;
    if (prefersReducedMotion) {
      return { opacity: isDimmed ? 0.9 : 1, y: 0, scale: 1 };
    }
    return {
      opacity: isDimmed ? 0.9 : 1,
      y: isActive ? -5 : 0,
      scale: isActive ? 1.008 : 1,
    };
  };

  // Exact full-width connector paths in viewBox="0 0 1320 520"
  const connector1Path = 'M 340 318 C 394 318 408 274 456 274';
  const connector2Path = 'M 862 318 C 884 318 890 258 914 258';

  return (
    <section
      ref={sectionRef}
      id="connected-engine"
      aria-label="Connected Organic Branding Engine"
      className="relative overflow-hidden bg-[#FFFFFF]"
    >
      {/* Ambient Background Layer: translucent overlapping Cobalt squircles + curved outlines (NO gridlines) */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgParallaxY }}
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
      >
        <svg
          viewBox="0 0 1440 820"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="hb-bg-aura" cx="50%" cy="54%" r="52%">
              <stop offset="0%" stopColor="rgba(37, 99, 235, 0.045)" />
              <stop offset="100%" stopColor="rgba(37, 99, 235, 0)" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="1440" height="820" fill="url(#hb-bg-aura)" />

          {/* Top-center subtle squircles */}
          <rect
            x="792"
            y="84"
            width="36"
            height="36"
            rx="10"
            fill="rgba(37, 99, 235, 0.035)"
            stroke="rgba(37, 99, 235, 0.14)"
            strokeWidth="1"
          />
          <rect
            x="916"
            y="96"
            width="86"
            height="86"
            rx="22"
            fill="rgba(37, 99, 235, 0.055)"
          />
          <rect
            x="834"
            y="148"
            width="138"
            height="138"
            rx="32"
            fill="none"
            stroke="rgba(37, 99, 235, 0.08)"
            strokeWidth="1.2"
          />

          {/* Top-right grand orbital arcs */}
          <circle
            cx="1320"
            cy="64"
            r="176"
            fill="none"
            stroke="rgba(37, 99, 235, 0.11)"
            strokeWidth="1.2"
          />
          <circle
            cx="1210"
            cy="184"
            r="146"
            fill="none"
            stroke="rgba(37, 99, 235, 0.08)"
            strokeWidth="1"
          />
          <rect
            x="1196"
            y="112"
            width="76"
            height="76"
            rx="20"
            fill="rgba(37, 99, 235, 0.04)"
          />

          {/* Bottom architectural rounded trays peeking cleanly under modules */}
          <rect
            x="38"
            y="246"
            width="84"
            height="84"
            rx="22"
            fill="rgba(37, 99, 235, 0.03)"
            stroke="rgba(37, 99, 235, 0.07)"
            strokeWidth="1"
          />
          <rect
            x="396"
            y="668"
            width="216"
            height="112"
            rx="28"
            fill="rgba(37, 99, 235, 0.03)"
            stroke="rgba(37, 99, 235, 0.09)"
            strokeWidth="1.2"
          />
          <rect
            x="832"
            y="664"
            width="206"
            height="92"
            rx="26"
            fill="rgba(37, 99, 235, 0.035)"
            stroke="rgba(37, 99, 235, 0.08)"
            strokeWidth="1"
          />
        </svg>
      </motion.div>

      <div className="relative z-10 mx-auto flex max-w-[1360px] flex-col justify-center px-6 pt-20 pb-14 md:px-10 lg:min-h-[760px] lg:py-16">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: ENTRANCE_EASE }}
          className="mb-8 lg:mb-10 max-w-2xl"
        >
          <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.025em] text-[#0B1220] md:text-4xl">
            {CONNECTED_ENGINE_HEADER.headline}
          </h2>
          <p className="mt-2 text-sm text-slate-500 md:text-base">
            {CONNECTED_ENGINE_HEADER.subline}
          </p>
        </motion.div>

        {/* Interlocking Geometric Mosaic Stage */}
        <motion.div
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.16,
              },
            },
          }}
          style={{ perspective: 1100 }}
          className="relative grid grid-cols-1 gap-6 lg:h-[520px] lg:grid-cols-12 lg:gap-4"
        >
          {/* FULL-WIDTH OVERLAY SVG FOR THE TWO CONNECTORS (z-20 pointer-events-none) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1320 520"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full lg:block"
            fill="none"
          >
            <defs>
              <filter id="hb-connector-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* CONNECTOR 1 (Card 01 -> Card 02): (340, 318) to (456, 274) */}
            <g>
              <motion.path
                d={connector1Path}
                stroke="#2563EB"
                strokeWidth="1.75"
                strokeLinecap="round"
                initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : undefined}
                transition={{ duration: 0.7, delay: 0.45, ease: ENTRANCE_EASE }}
              />
              {/* Two parallel hairline guide curves + miniature ↗ directional arrows */}
              <motion.path
                d="M 368 304 C 396 294 410 278 432 268"
                stroke="rgba(255, 255, 255, 0.72)"
                strokeWidth="1.15"
                strokeLinecap="round"
                initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : undefined}
                transition={{ duration: 0.6, delay: 0.55, ease: ENTRANCE_EASE }}
              />
              <path
                d="M 426.5 265.5 L 433.5 267.5 L 429.5 273"
                stroke="rgba(37, 99, 235, 0.85)"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <motion.path
                d="M 374 316 C 402 308 416 294 438 286"
                stroke="rgba(37, 99, 235, 0.48)"
                strokeWidth="1.1"
                strokeLinecap="round"
                initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : undefined}
                transition={{ duration: 0.6, delay: 0.6, ease: ENTRANCE_EASE }}
              />
              <path
                d="M 432.5 284 L 439.5 285.5 L 435.5 291"
                stroke="rgba(37, 99, 235, 0.7)"
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Animated dashed stroke pulse + traveling glowing Cobalt light-packet */}
              {!prefersReducedMotion ? (
                <>
                  <motion.path
                    d={connector1Path}
                    stroke="#93C5FD"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="18 180"
                    animate={{ strokeDashoffset: [198, 0] }}
                    transition={{
                      duration: hoveredStage === 1 ? 1.5 : 3.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                  <circle
                    r="4.2"
                    fill="#60A5FA"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    filter="url(#hb-connector-glow)"
                  >
                    <animateMotion
                      dur="3.4s"
                      repeatCount="indefinite"
                      path={connector1Path}
                    />
                  </circle>
                </>
              ) : null}

              {/* Anchor ring nodes */}
              <circle cx="340" cy="318" r="7.5" fill="rgba(255,255,255,0.22)" />
              <circle cx="340" cy="318" r="4.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="456" cy="274" r="8" fill="rgba(37,99,235,0.16)" />
              <circle cx="456" cy="274" r="4.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
            </g>

            {/* CONNECTOR 2 (Card 02 -> Card 03): (862, 318) to (914, 258) */}
            <g>
              <motion.path
                d={connector2Path}
                stroke="#2563EB"
                strokeWidth="1.75"
                strokeLinecap="round"
                initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : undefined}
                transition={{ duration: 0.7, delay: 0.75, ease: ENTRANCE_EASE }}
              />
              {/* Subtle parallel vertical-S guide lines with ↑ micro-arrows */}
              <motion.path
                d="M 883 302 L 883 276"
                stroke="rgba(37, 99, 235, 0.55)"
                strokeWidth="1.15"
                strokeLinecap="round"
                initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : undefined}
                transition={{ duration: 0.55, delay: 0.85, ease: ENTRANCE_EASE }}
              />
              <path
                d="M 879.5 280.5 L 883 275.5 L 886.5 280.5"
                stroke="rgba(37, 99, 235, 0.8)"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <motion.path
                d="M 891 294 L 891 270"
                stroke="rgba(37, 99, 235, 0.38)"
                strokeWidth="1.05"
                strokeLinecap="round"
                initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : undefined}
                transition={{ duration: 0.55, delay: 0.9, ease: ENTRANCE_EASE }}
              />
              <path
                d="M 888 274 L 891 269.5 L 894 274"
                stroke="rgba(37, 99, 235, 0.62)"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {!prefersReducedMotion ? (
                <>
                  <motion.path
                    d={connector2Path}
                    stroke="#93C5FD"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="16 140"
                    animate={{ strokeDashoffset: [156, 0] }}
                    transition={{
                      duration: hoveredStage === 2 ? 1.5 : 3.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: 0.65,
                    }}
                  />
                  <circle
                    r="4.2"
                    fill="#60A5FA"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    filter="url(#hb-connector-glow)"
                  >
                    <animateMotion
                      dur="3.4s"
                      begin="0.65s"
                      repeatCount="indefinite"
                      path={connector2Path}
                    />
                  </circle>
                </>
              ) : null}

              {/* Anchor ring nodes */}
              <circle cx="862" cy="318" r="7.5" fill="rgba(37,99,235,0.16)" />
              <circle cx="862" cy="318" r="4.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="914" cy="258" r="7.5" fill="rgba(255,255,255,0.22)" />
              <circle cx="914" cy="258" r="4.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
            </g>
          </svg>

          {/* ==================== MODULE 01: ATTENTION ==================== */}
          <motion.article
            ref={module1Tilt.ref}
            variants={{
              hidden: { opacity: 0, y: 24, scale: 0.98 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: MODULE_SPRING,
              },
            }}
            animate={getModuleAnimation(1)}
            style={{
              rotateX: module1Tilt.rotateX,
              rotateY: module1Tilt.rotateY,
              transformStyle: 'preserve-3d',
            }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onMouseMove={module1Tilt.onMouseMove}
            onMouseEnter={() => setHoveredStage(1)}
            onMouseLeave={() => {
              module1Tilt.onMouseLeave();
              setHoveredStage(null);
            }}
            onFocus={() => setHoveredStage(1)}
            onBlur={() => setHoveredStage(null)}
            className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#4F8DFD] p-6 lg:col-span-4 lg:h-[520px] lg:overflow-visible lg:rounded-none lg:bg-transparent lg:bg-none"
          >
            <Module01BackdropSvg />

            {/* Upper Lobe: Header + Interactive Fanned Reels Deck */}
            <div className="relative z-10 flex flex-col">
              <div>
                <div className="font-mono text-xs tracking-wider uppercase text-white/85">
                  01 // ATTENTION
                </div>
                <h3 className="mt-1 text-lg font-bold leading-snug tracking-tight text-white md:text-xl">
                  Social Media, Organic Lead Gen &amp; Funnels
                </h3>
              </div>

              {/* Interactive Fanned Reels Deck */}
              <div
                onMouseEnter={() => setIsDeckHovered(true)}
                onMouseLeave={() => setIsDeckHovered(false)}
                className="relative mt-4 flex h-[176px] items-center justify-center"
              >
                <div className="relative flex items-center justify-center pr-14 lg:pr-20">
                  {/* Left Phone Card (-8deg) */}
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? { rotate: REEL_DECK_CARDS[0].tiltDeg, x: -34 }
                        : {
                            rotate: isDeckHovered
                              ? REEL_DECK_CARDS[0].hoverTiltDeg
                              : REEL_DECK_CARDS[0].tiltDeg,
                            x: isDeckHovered ? -42 : -34,
                            scale: isDeckHovered ? 1.03 : 1,
                          }
                    }
                    transition={DECK_SPRING}
                    className="absolute h-[132px] w-[84px] overflow-hidden rounded-[16px] border-2 border-white/90 bg-[#1E3A8A] shadow-[0_12px_26px_rgba(11,18,32,0.22)]"
                  >
                    <img
                      src={REEL_DECK_CARDS[0].src}
                      alt={REEL_DECK_CARDS[0].alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </motion.div>

                  {/* Right Phone Card (+8deg) */}
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? { rotate: REEL_DECK_CARDS[2].tiltDeg, x: 34 }
                        : {
                            rotate: isDeckHovered
                              ? REEL_DECK_CARDS[2].hoverTiltDeg
                              : REEL_DECK_CARDS[2].tiltDeg,
                            x: isDeckHovered ? 42 : 34,
                            scale: isDeckHovered ? 1.03 : 1,
                          }
                    }
                    transition={DECK_SPRING}
                    className="absolute h-[132px] w-[84px] overflow-hidden rounded-[16px] border-2 border-white/90 bg-[#1E3A8A] shadow-[0_12px_26px_rgba(11,18,32,0.22)]"
                  >
                    <img
                      src={REEL_DECK_CARDS[2].src}
                      alt={REEL_DECK_CARDS[2].alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </motion.div>

                  {/* Center Main Smartphone Reels Frame (0deg) */}
                  <div className="relative z-10 flex h-[160px] w-[98px] flex-col justify-between overflow-hidden rounded-[18px] border-2 border-white bg-[#0B1220] shadow-[0_18px_36px_rgba(11,18,32,0.3)]">
                    <img
                      src={REEL_DECK_CARDS[1].src}
                      alt={REEL_DECK_CARDS[1].alt}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/65"
                    />
                    <div className="relative z-10 flex items-center justify-between px-2.5 pt-2 text-[9px] font-semibold text-white">
                      <span>Reels</span>
                      <Camera className="h-2.5 w-2.5 text-white/90" aria-hidden="true" />
                    </div>
                    <div className="relative z-10 flex items-center justify-around bg-black/55 px-1.5 py-1.5 backdrop-blur-xs">
                      <Home className="h-2.5 w-2.5 text-white/90" aria-hidden="true" />
                      <Search className="h-2.5 w-2.5 text-white/85" aria-hidden="true" />
                      <PlusSquare className="h-2.5 w-2.5 text-white" aria-hidden="true" />
                      <Heart className="h-2.5 w-2.5 text-white/85" aria-hidden="true" />
                      <User className="h-2.5 w-2.5 text-white/90" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                {/* Floating Frosted "+214% Organic Reach" Card overlapping bottom-right of Reels Deck */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: isDeckHovered ? -3 : 0 }
                  }
                  transition={DECK_SPRING}
                  className="absolute right-4 sm:right-8 lg:right-[114px] bottom-5 z-20 rounded-2xl border border-white/95 bg-white/92 px-3.5 py-2.5 backdrop-blur-md shadow-[0_14px_28px_-8px_rgba(11,18,32,0.28)]"
                >
                  <div className="text-lg font-extrabold tracking-tight text-[#0B1220] leading-none">
                    <CountUpNumber
                      target={214}
                      prefix="+"
                      suffix="%"
                      isInView={isInView}
                      prefersReducedMotion={prefersReducedMotion}
                    />
                  </div>
                  <div className="mt-1 text-[11px] font-semibold text-slate-600 whitespace-nowrap">
                    Organic Reach
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Lower Lobe: Custom Glass 3D Organic Patient Funnel + Branching Nodes */}
            <div className="relative z-10 mt-6 lg:mt-0 grid grid-cols-12 items-center gap-2 pt-4">
              {/* Custom Multi-Layered Glass/Ice-Blue 3D Funnel SVG */}
              <div className="col-span-5 flex flex-col items-center">
                <div className="relative h-[86px] w-[96px]">
                  <svg
                    viewBox="0 0 96 88"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-full w-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient
                        id="hb-funnel-cone"
                        x1="18"
                        y1="26"
                        x2="78"
                        y2="82"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="rgba(255,255,255,0.92)" />
                        <stop offset="45%" stopColor="rgba(191,219,254,0.72)" />
                        <stop offset="100%" stopColor="rgba(96,165,250,0.42)" />
                      </linearGradient>
                      <linearGradient
                        id="hb-funnel-inner"
                        x1="48"
                        y1="22"
                        x2="48"
                        y2="54"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="rgba(219,234,254,0.85)" />
                        <stop offset="100%" stopColor="rgba(59,130,246,0.35)" />
                      </linearGradient>
                      <radialGradient id="hb-meniscus-glow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.85)" />
                        <stop offset="100%" stopColor="rgba(147,197,253,0.18)" />
                      </radialGradient>
                    </defs>

                    {/* Animated descending patient signal dots */}
                    {FUNNEL_SIGNAL_DOTS.map((dot) =>
                      prefersReducedMotion ? (
                        <circle
                          key={dot.id}
                          cx={dot.startX}
                          cy="14"
                          r="2.4"
                          fill="#FFFFFF"
                        />
                      ) : (
                        <motion.circle
                          key={dot.id}
                          cx={dot.startX}
                          r="2.4"
                          fill="#FFFFFF"
                          animate={{
                            cy: [3, 25, 58],
                            cx: [dot.startX, 48, 48],
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: 2.1,
                            repeat: Infinity,
                            delay: dot.delay,
                            ease: 'easeIn',
                          }}
                        />
                      )
                    )}

                    {/* 3 Curved Downward Intake Arrows Entering Top */}
                    <path
                      d="M 28 11 Q 33 17 34 22 M 31 20 L 34.5 22.5 L 36.5 18.5"
                      stroke="rgba(255,255,255,0.9)"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 48 6 L 48 21 M 45 18 L 48 21.5 L 51 18"
                      stroke="rgba(255,255,255,0.95)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 68 11 Q 63 17 62 22 M 59.5 18.5 L 61.5 22.5 L 65 20"
                      stroke="rgba(255,255,255,0.9)"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Tapered Glass Funnel Body + Angled Spout */}
                    <path
                      d="M 19 29 L 41 56 L 41 75 L 55 81 L 55 56 L 77 29 H 19 Z"
                      fill="url(#hb-funnel-cone)"
                      stroke="rgba(255,255,255,0.94)"
                      strokeWidth="1.25"
                      strokeLinejoin="round"
                    />

                    {/* Inner Glowing Meniscus Ring inside Cone */}
                    <ellipse
                      cx="48"
                      cy="41"
                      rx="16"
                      ry="3.6"
                      fill="url(#hb-meniscus-glow)"
                      stroke="rgba(255,255,255,0.72)"
                      strokeWidth="0.9"
                    />

                    {/* Elliptical Glass Top Rim */}
                    <ellipse
                      cx="48"
                      cy="29"
                      rx="29"
                      ry="7"
                      fill="url(#hb-funnel-inner)"
                      stroke="#FFFFFF"
                      strokeWidth="1.3"
                    />
                  </svg>
                </div>
                <span className="mt-1 text-center text-[12px] font-semibold leading-tight text-white">
                  Organic Patient Funnel
                </span>
              </div>

              {/* Smooth White-Blue Branching Node Lines + "+184%" & "Verified" */}
              <div className="col-span-7 relative flex flex-col gap-2.5 pl-4">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 28 100"
                  className="pointer-events-none absolute -left-2.5 top-0 h-full w-7"
                  fill="none"
                >
                  <path
                    d="M 2 50 C 14 50 14 24 26 24 M 2 50 C 14 50 14 78 26 78"
                    stroke="rgba(255,255,255,0.74)"
                    strokeWidth="1.35"
                  />
                  <circle cx="2" cy="50" r="2.6" fill="#FFFFFF" />
                  <circle cx="26" cy="24" r="2.3" fill="#FFFFFF" />
                  <circle cx="26" cy="78" r="2.3" fill="#FFFFFF" />
                </svg>

                <div className="rounded-xl border border-white/65 bg-white/15 px-3 py-2 backdrop-blur-md shadow-[0_8px_20px_-8px_rgba(11,18,32,0.2)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-extrabold tracking-tight text-white leading-none">
                      <CountUpNumber
                        target={184}
                        prefix="+"
                        suffix="%"
                        isInView={isInView}
                        prefersReducedMotion={prefersReducedMotion}
                      />
                    </span>
                    <TrendingUp className="h-4 w-4 text-white/95" aria-hidden="true" />
                  </div>
                  <div className="mt-1 text-[10.5px] font-medium text-white/90 whitespace-nowrap">
                    Organic Patient Leads
                  </div>
                </div>

                <div className="px-2 py-0.5">
                  <div className="text-xs font-bold text-white leading-tight">
                    Verified
                  </div>
                  <div className="text-[11px] font-medium text-white/85 whitespace-nowrap">
                    Patient Inquiries
                  </div>
                </div>
              </div>
            </div>
          </motion.article>

          {/* ==================== MODULE 02: AUTHORITY ==================== */}
          <motion.article
            ref={module2Tilt.ref}
            variants={{
              hidden: { opacity: 0, y: 24, scale: 0.98 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: MODULE_SPRING,
              },
            }}
            animate={getModuleAnimation(2)}
            style={{
              rotateX: module2Tilt.rotateX,
              rotateY: module2Tilt.rotateY,
              transformStyle: 'preserve-3d',
            }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onMouseMove={module2Tilt.onMouseMove}
            onMouseEnter={() => setHoveredStage(2)}
            onMouseLeave={() => {
              module2Tilt.onMouseLeave();
              setHoveredStage(null);
            }}
            onFocus={() => setHoveredStage(2)}
            onBlur={() => setHoveredStage(null)}
            className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-[0_16px_32px_-12px_rgba(11,18,32,0.08)] lg:col-span-4 lg:h-[520px] lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:shadow-none"
          >
            <Module02BackdropSvg />

            {/* Upper White Squircle: Header */}
            <div className="relative z-10">
              <div className="font-mono text-xs tracking-wider uppercase text-slate-400">
                02 // AUTHORITY
              </div>
              <h3 className="mt-1 text-lg font-bold leading-snug tracking-tight text-[#0B1220] md:text-xl">
                Website, Local SEO &amp; Feature Articles
              </h3>
            </div>

            {/* Center Row: Browser Mockup inside Upper White Squircle + #1 Local SEO inside Lower Rising Pocket */}
            <div className="relative z-10 mt-3 grid grid-cols-1 items-start gap-3 sm:grid-cols-12 sm:gap-2">
              {/* Interactive Practice Browser Mockup */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: hoveredStage === 2 ? -4 : 0 }
                }
                transition={DECK_SPRING}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_12px_26px_-8px_rgba(11,18,32,0.12)] sm:col-span-8 lg:mr-3"
              >
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between gap-1 border-b border-slate-100 bg-[#F8FAFC] px-2 py-1.5">
                  <div className="flex items-center gap-0.5 shrink-0">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex items-center gap-1 text-[6px] font-semibold text-[#0B1220] whitespace-nowrap">
                    <span className="text-[#2563EB] font-bold">Brandist</span>
                    <span className="text-slate-400 font-medium">Home</span>
                    <span className="text-slate-400 font-medium">About</span>
                    <span className="text-slate-400 font-medium">Services</span>
                    <span className="text-slate-400 font-medium">Contact</span>
                  </div>
                  <span className="rounded bg-[#2563EB] px-1.5 py-0.5 text-[6px] font-semibold text-white whitespace-nowrap shrink-0">
                    Sign Up
                  </span>
                </div>

                {/* Browser Body */}
                <div className="relative grid flex-1 grid-cols-12 items-center bg-[#F4F6FA]/75 px-2.5 pt-2.5 pb-2">
                  <div className="col-span-7 space-y-1.5 pr-1">
                    <div className="text-[10.5px] font-extrabold leading-[1.15] text-[#0B1220]">
                      Modern Clinical Practice
                    </div>
                    <p className="text-[7px] leading-[1.3] text-slate-500">
                      Evidence-based patient experience built for clinical trust.
                    </p>
                    <div className="pt-0.5">
                      <span
                        className={`inline-block rounded-md bg-[#2563EB] px-2 py-1 text-[8px] font-semibold text-white transition-all duration-300 ${
                          hoveredStage === 2
                            ? 'ring-4 ring-[#2563EB]/25 shadow-[0_4px_12px_rgba(37,99,235,0.4)]'
                            : ''
                        }`}
                      >
                        Book Appointment
                      </span>
                    </div>
                  </div>
                  <div className="col-span-5 h-[80px] overflow-hidden rounded-lg bg-white border border-slate-200/70">
                    <img
                      src={MODULE_02_ASSETS.browserDoctorSrc}
                      alt={MODULE_02_ASSETS.browserDoctorAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Bottom 3 mini clinical trust columns */}
                <div className="grid grid-cols-3 border-t border-slate-100 bg-white px-2 py-1.5 text-center">
                  <div className="flex flex-col items-center gap-0.5">
                    <CalendarCheck className="h-2.5 w-2.5 text-[#2563EB]" aria-hidden="true" />
                    <span className="text-[6.5px] font-semibold text-slate-600">Appointments</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5">
                    <CheckSquare className="h-2.5 w-2.5 text-[#2563EB]" aria-hidden="true" />
                    <span className="text-[6.5px] font-semibold text-slate-600">Scheduled</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5">
                    <ShieldCheck className="h-2.5 w-2.5 text-[#2563EB]" aria-hidden="true" />
                    <span className="text-[6.5px] font-semibold text-slate-600">Compliance</span>
                  </div>
                </div>
              </motion.div>

              {/* Floating Porcelain Card: #1 Local SEO positioned inside Lower Rising Right Bay */}
              <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 text-center shadow-[0_12px_24px_-8px_rgba(11,18,32,0.10)] sm:col-span-4 sm:mt-8 sm:ml-0.5 sm:px-2 sm:py-3">
                {/* Crisp subtle map street grid */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 110 140"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                >
                  <rect x="0" y="0" width="110" height="82" fill="#F8FAFC" />
                  <path
                    d="M -10 38 L 120 12 M 22 -5 L 76 92 M -5 72 L 120 56"
                    stroke="#E2E8F0"
                    strokeWidth="4.5"
                  />
                  <path
                    d="M 48 -5 L 18 92"
                    stroke="#FFFFFF"
                    strokeWidth="5.5"
                  />
                </svg>

                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : hoveredStage === 2
                        ? { y: [0, -3, 0], scale: [1, 1.08, 1] }
                        : { y: 0, scale: 1 }
                  }
                  transition={{
                    duration: 1.4,
                    repeat: hoveredStage === 2 ? Infinity : 0,
                    ease: 'easeInOut',
                  }}
                  className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[0_8px_18px_-4px_rgba(37,99,235,0.4)]"
                >
                  <MapPin
                    className="h-5 w-5 fill-[#2563EB] text-[#2563EB]"
                    aria-hidden="true"
                  />
                </motion.div>

                <div className="relative z-10 mt-2.5 text-[11px] font-extrabold tracking-tight text-[#0B1220] leading-tight">
                  <CountUpNumber
                    target={1}
                    prefix="#"
                    isInView={isInView}
                    prefersReducedMotion={prefersReducedMotion}
                  />{' '}
                  Local SEO
                </div>
                <div className="relative z-10 mt-0.5 text-[10px] font-medium text-slate-500">
                  #1 Ranking
                </div>
              </div>
            </div>

            {/* Lower White Squircle Cards: Taller Medical Press Feature + Bottom-Aligned 4.2x Patient Trust & Recall */}
            <div className="relative z-10 mt-2 grid grid-cols-12 items-end gap-2.5 lg:pl-[112px] lg:pr-1 lg:pb-1">
              {/* Left Card: Medical Press Feature (taller card stepped into center pocket) */}
              <div className="col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-3.5 shadow-[0_12px_24px_-8px_rgba(11,18,32,0.09)] lg:min-h-[146px]">
                <div className="text-[13px] font-bold leading-[1.18] tracking-tight text-[#0B1220]">
                  Medical Press
                  <br />
                  Feature
                </div>
                <div className="my-2 flex items-center gap-2">
                  <MedicalJournalSpreadSvg />
                  <div className="text-[9.5px] font-medium leading-[1.28] text-slate-600">
                    Featured in Respected Medical Journal
                  </div>
                </div>
                <div className="text-[9px] font-semibold text-[#0B1220] whitespace-nowrap">
                  Top 1% Regional Practice
                </div>
              </div>

              {/* Right Card: 4.2x Patient Trust & Recall (compact, bottom-aligned below connecting hairline) */}
              <div
                onMouseEnter={() => setIsTrustCardHovered(true)}
                onMouseLeave={() => setIsTrustCardHovered(false)}
                className="col-span-5 flex flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-3 shadow-[0_12px_24px_-8px_rgba(11,18,32,0.09)] lg:min-h-[106px]"
              >
                <div>
                  <div className="text-xl font-extrabold tracking-tight text-[#0B1220] leading-none">
                    <CountUpNumber
                      target={4.2}
                      suffix="x"
                      decimals={1}
                      isInView={isInView}
                      prefersReducedMotion={prefersReducedMotion}
                    />
                  </div>
                  <div className="mt-1.5 text-[10px] font-semibold leading-[1.25] text-slate-600">
                    Patient Trust &amp; Recall
                  </div>
                </div>

                <div className="mt-2 flex items-center gap-0.5" aria-label="5 out of 5 trust rating">
                  {[0, 1, 2, 3, 4].map((starIndex) => {
                    const illuminate = isTrustCardHovered || hoveredStage === 2;
                    return (
                      <motion.span
                        key={starIndex}
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : {
                                scale: illuminate ? [1, 1.26, 1] : 1,
                                opacity: illuminate ? 1 : 0.88,
                              }
                        }
                        transition={{
                          duration: 0.32,
                          delay: illuminate ? starIndex * 0.06 : 0,
                        }}
                        className="inline-flex"
                      >
                        <Star
                          className="h-3.5 w-3.5 fill-[#2563EB] text-[#2563EB]"
                          aria-hidden="true"
                        />
                      </motion.span>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.article>

          {/* ==================== MODULE 03: PRESTIGE ==================== */}
          <motion.article
            ref={module3Tilt.ref}
            variants={{
              hidden: { opacity: 0, y: 24, scale: 0.98 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: MODULE_SPRING,
              },
            }}
            animate={getModuleAnimation(3)}
            style={{
              rotateX: module3Tilt.rotateX,
              rotateY: module3Tilt.rotateY,
              transformStyle: 'preserve-3d',
            }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onMouseMove={module3Tilt.onMouseMove}
            onMouseEnter={() => setHoveredStage(3)}
            onMouseLeave={() => {
              module3Tilt.onMouseLeave();
              setHoveredStage(null);
            }}
            onFocus={() => setHoveredStage(3)}
            onBlur={() => setHoveredStage(null)}
            className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#4F8DFD] p-6 lg:col-span-4 lg:h-[520px] lg:overflow-visible lg:rounded-none lg:bg-transparent lg:bg-none"
          >
            <Module03BackdropSvg />

            {/* Upper Lobe: Header + Interactive Video Broadcast Card */}
            <div className="relative z-10 flex flex-col">
              <div>
                <div className="font-mono text-xs tracking-wider uppercase text-white/85">
                  03 // PRESTIGE
                </div>
                <h3 className="mt-1 text-lg font-bold leading-snug tracking-tight text-white md:text-xl">
                  Podcast Features &amp; Industry Awards
                </h3>
              </div>

              <button
                type="button"
                aria-pressed={isBroadcastPlaying}
                aria-label={
                  isBroadcastPlaying
                    ? 'Pause podcast preview waveform'
                    : 'Play podcast preview waveform'
                }
                onClick={() => setIsBroadcastPlaying((prev) => !prev)}
                onMouseEnter={() => setIsBroadcastHovered(true)}
                onMouseLeave={() => setIsBroadcastHovered(false)}
                className="relative z-10 mt-6 flex w-full items-center gap-3 rounded-2xl border border-white bg-white/95 p-2.5 text-left backdrop-blur-md shadow-[0_16px_30px_-8px_rgba(11,18,32,0.22)] transition-shadow hover:shadow-[0_18px_34px_-8px_rgba(11,18,32,0.28)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2563EB]"
              >
                {/* Crisp 16:9 rounded (12px) Studio Broadcast Thumbnail */}
                <div className="relative aspect-video w-[124px] sm:w-[134px] shrink-0 overflow-hidden rounded-[12px] bg-slate-900">
                  <img
                    src={MODULE_03_ASSETS.studioBackdropSrc}
                    alt={MODULE_03_ASSETS.studioBackdropAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover opacity-85"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/70 via-[#0B1220]/15 to-transparent"
                  />
                  {/* Doctor in white coat + Female host across table */}
                  <img
                    src={MODULE_03_ASSETS.guestCutoutSrc}
                    alt="Doctor in white lab coat speaking on podcast"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none absolute -bottom-2 left-1 h-[70px] w-auto object-contain object-bottom drop-shadow-md"
                  />
                  <img
                    src={MODULE_03_ASSETS.hostCutoutSrc}
                    alt="Female podcast host interviewing physician"
                    referrerPolicy="no-referrer"
                    className="pointer-events-none absolute -bottom-2 right-1 h-[68px] w-auto object-contain object-bottom drop-shadow-md"
                  />
                  {/* Clean Studio Table Edge + Boom Microphones */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 134 76"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    fill="none"
                  >
                    <rect
                      x="0"
                      y="67"
                      width="134"
                      height="9"
                      fill="rgba(248, 250, 252, 0.92)"
                    />
                    <path
                      d="M36 74L48 52M48 52L52 49"
                      stroke="#0B1220"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                    />
                    <rect x="49" y="44" width="5.5" height="8.5" rx="2.75" fill="#1E293B" />
                    <path
                      d="M98 74L86 52M86 52L82 49"
                      stroke="#0B1220"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                    />
                    <rect x="79.5" y="44" width="5.5" height="8.5" rx="2.75" fill="#1E293B" />
                  </svg>

                  {/* Frosted Circular Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    {!prefersReducedMotion && (isBroadcastHovered || isBroadcastPlaying) ? (
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.45], opacity: [0.65, 0] }}
                        transition={{ duration: 1.3, repeat: Infinity, ease: 'easeOut' }}
                        className="absolute h-8 w-8 rounded-full border border-white/90"
                      />
                    ) : null}
                    <motion.span
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { scale: isBroadcastHovered || isBroadcastPlaying ? 1.08 : 1 }
                      }
                      transition={DECK_SPRING}
                      className="relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/90 bg-white/80 text-[#0B1220] backdrop-blur-md shadow-md"
                    >
                      {isBroadcastPlaying ? (
                        <Pause className="h-3.5 w-3.5 fill-[#0B1220]" aria-hidden="true" />
                      ) : (
                        <Play className="h-3.5 w-3.5 fill-[#0B1220] ml-0.5" aria-hidden="true" />
                      )}
                    </motion.span>
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-bold tracking-tight text-[#0B1220] truncate">
                      Podcast Features
                    </div>
                    {isBroadcastPlaying ? (
                      <span className="font-mono text-[10px] font-semibold text-[#2563EB] tabular-nums shrink-0">
                        00:{String(broadcastElapsedSec).padStart(2, '0')} / 00:30
                      </span>
                    ) : null}
                  </div>
                  <div className="text-[10.5px] font-medium text-slate-500">
                    {isBroadcastPlaying ? 'Preview Playing' : 'Executive Video Broadcast'}
                  </div>

                  {/* 28-Bar Cobalt Blue Audio Equalizer Waveform */}
                  <div className="mt-2.5 flex items-center gap-1.5">
                    <Mic className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    <div className="relative flex h-6 flex-1 items-center gap-[1.5px]" aria-hidden="true">
                      <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[#2563EB]/20" />
                      {PODCAST_WAVEFORM_BARS.map((heightPct, idx) => {
                        const activeSpeech =
                          (isBroadcastHovered || isBroadcastPlaying || hoveredStage === 3) &&
                          !prefersReducedMotion;
                        const progressBarThreshold =
                          isBroadcastPlaying && (idx / PODCAST_WAVEFORM_BARS.length) * 30 <= broadcastElapsedSec;
                        return (
                          <motion.span
                            key={idx}
                            animate={
                              activeSpeech
                                ? {
                                    scaleY: [
                                      0.38,
                                      Math.min(1, heightPct / 74),
                                      0.3,
                                      Math.min(1, heightPct / 84),
                                    ],
                                  }
                                : { scaleY: heightPct / 100 }
                            }
                            transition={
                              activeSpeech
                                ? {
                                    duration: 0.7 + (idx % 5) * 0.12,
                                    repeat: Infinity,
                                    repeatType: 'reverse',
                                    ease: 'easeInOut',
                                  }
                                : { duration: 0.25 }
                            }
                            style={{ height: '22px', originY: 0.5 }}
                            className={`relative z-10 w-[1.8px] rounded-full transition-colors ${
                              isBroadcastPlaying
                                ? progressBarThreshold
                                  ? 'bg-[#2563EB]'
                                  : 'bg-[#2563EB]/35'
                                : idx > 20
                                  ? 'bg-[#2563EB]/35'
                                  : 'bg-[#2563EB]'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                  {/* Live GPU Progress Sweep Bar */}
                  <div className="mt-1.5 h-[2px] w-full overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      animate={{
                        scaleX: isBroadcastPlaying ? Math.max(0.06, broadcastElapsedSec / 30) : 0,
                      }}
                      transition={SNAPPY_SPRING}
                      style={{ transformOrigin: '0% 50%' }}
                      className="h-full w-full bg-[#2563EB]"
                    />
                  </div>
                </div>
              </button>
            </div>

            {/* Lower Lobe: Healthcare Awards + National Reach aligned cleanly inside rising right lobe */}
            <div className="relative z-10 mt-6 lg:mt-0 flex flex-col gap-3 lg:pl-[92px]">
              {/* Middle Block: Healthcare Awards & National Recognition */}
              <div
                onMouseEnter={() => setIsAwardHovered(true)}
                onMouseLeave={() => setIsAwardHovered(false)}
                className="flex items-center justify-between gap-2 rounded-2xl border border-white bg-white/95 px-3.5 py-2 backdrop-blur-md shadow-[0_16px_30px_-8px_rgba(11,18,32,0.22)]"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-snug text-[#0B1220] md:text-[12.5px]">
                    Healthcare Awards &amp; National Recognition
                  </div>
                  <div className="mt-1 text-[10px] font-medium text-slate-500">
                    Top-Ranked Clinical Excellence
                  </div>
                </div>
                <AwardMedalEmblem
                  isHovered={isAwardHovered}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </div>

              {/* Lower Block: National Reach / Category Leader */}
              <div className="flex items-center justify-between rounded-2xl border border-white bg-white/95 px-4 py-2.5 backdrop-blur-md shadow-[0_16px_30px_-8px_rgba(11,18,32,0.22)]">
                <div>
                  <div className="text-xs font-bold tracking-tight text-[#0B1220] md:text-[13px]">
                    National Reach
                  </div>
                  <div className="text-[10.5px] font-medium text-slate-500">
                    Category Leader
                  </div>
                </div>
                <TrendingUp
                  className="h-5 w-5 text-[#2563EB] stroke-[2.4]"
                  aria-hidden="true"
                />
              </div>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
