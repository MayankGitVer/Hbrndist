import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { Check, Clock, Heart, Search, ThumbsUp, TrendingUp } from 'lucide-react';
import {
  CLINICAL_IMPACT_HEADER,
  COMMUNITY_ORBIT_NODES,
  DEFAULT_ROI_MILESTONE_INDEX,
  ROI_GROWTH_MILESTONES,
  SOCIAL_ORBIT_PLATFORMS,
  easeOutExpoImpact,
  formatImpactMetric,
  getNearestRoiMilestoneIndex,
  type CommunityOrbitNode,
  type ImpactCardId,
  type SocialOrbitPlatform,
} from '@/src/data/clinicalImpact';
import { LUXURY_EASE, useCardPointerTilt } from '@/src/utils/motionHooks';

const ENTRANCE_EASE = [0.22, 1, 0.36, 1] as const;

const CARD_SPRING = {
  type: 'spring',
  stiffness: 260,
  damping: 26,
} as const;

const MICRO_SPRING = {
  type: 'spring',
  stiffness: 320,
  damping: 24,
} as const;

interface ImpactCountUpProps {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  useGrouping?: boolean;
  isInView: boolean;
  prefersReducedMotion: boolean;
}

function ImpactCountUp({
  target,
  prefix = '',
  suffix = '',
  decimals = 0,
  useGrouping = false,
  isInView,
  prefersReducedMotion,
}: ImpactCountUpProps) {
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
      const eased = easeOutExpoImpact(progress);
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
      {formatImpactMetric(displayValue, {
        prefix,
        suffix,
        decimals,
        useGrouping,
      })}
    </span>
  );
}

/**
 * Column 01 Interlocking Dual Cobalt Blue Stepped SVG Silhouettes (`$14.8M+` Revenue Card).
 * - Upper stepped Cobalt shape + lower complementary Cobalt shape separated by an 18px concentric white S-curve gap.
 */
function RevenueCardBackdropSvg({
  onHoverChange,
}: {
  onHoverChange: (hovered: boolean) => void;
}) {
  // Upper shape: straight left edge down to y=396, bottom-left tab (x=2..108, y=304..396),
  // stepping up at y=304 to x=296, then out to x=418 at y=216.
  const topPath =
    'M 30 4 L 390 4 Q 418 4 418 32 L 418 188 Q 418 216 390 216 L 336 216 Q 296 216 296 256 L 296 282 Q 296 304 274 304 L 148 304 Q 108 304 108 344 L 108 374 Q 108 396 86 396 L 30 396 Q 2 396 2 368 L 2 32 Q 2 4 30 4 Z';

  // Lower shape: 18px concentric offset below/right of upper shape,
  // rising on right to y=234 and wrapping across full width at the bottom (y=414..516).
  const bottomPath =
    'M 336 234 L 390 234 Q 418 234 418 262 L 418 488 Q 418 516 390 516 L 30 516 Q 2 516 2 488 L 2 442 Q 2 414 30 414 L 86 414 Q 126 414 126 374 L 126 344 Q 126 322 148 322 L 274 322 Q 314 322 314 282 L 314 256 Q 314 234 336 234 Z';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 520"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block overflow-visible"
    >
      <defs>
        <linearGradient
          id="hb-s4-c1-top-grad"
          x1="12"
          y1="20"
          x2="404"
          y2="370"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="52%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient
          id="hb-s4-c1-bottom-grad"
          x1="12"
          y1="510"
          x2="412"
          y2="240"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
        <filter id="hb-s4-blue-shadow" x="-12%" y="-10%" width="124%" height="126%">
          <feDropShadow
            dx="0"
            dy="14"
            stdDeviation="13"
            floodColor="#1D4ED8"
            floodOpacity="0.26"
          />
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="5"
            floodColor="#0B1220"
            floodOpacity="0.1"
          />
        </filter>
        <clipPath id="hb-s4-c1-top-clip">
          <path d={topPath} />
        </clipPath>
        <clipPath id="hb-s4-c1-bottom-clip">
          <path d={bottomPath} />
        </clipPath>
      </defs>

      {/* Upper Stepped Cobalt Blue Card */}
      <g filter="url(#hb-s4-blue-shadow)">
        <g clipPath="url(#hb-s4-c1-top-clip)">
          <rect x="0" y="0" width="420" height="410" fill="url(#hb-s4-c1-top-grad)" />
          {/* Top-right translucent geometric squares */}
          <rect
            x="352"
            y="-10"
            width="76"
            height="66"
            rx="16"
            fill="rgba(255,255,255,0.12)"
            stroke="rgba(255,255,255,0.34)"
            strokeWidth="1"
          />
          <rect
            x="306"
            y="44"
            width="48"
            height="48"
            rx="12"
            fill="rgba(255,255,255,0.12)"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
          />
          {/* Bottom-left architectural tab highlight + faint hairline */}
          <rect
            x="0"
            y="322"
            width="76"
            height="78"
            fill="rgba(255,255,255,0.09)"
          />
          <line x1="0" y1="322" x2="108" y2="322" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <line x1="76" y1="322" x2="76" y2="396" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        </g>

        <path
          d={topPath}
          fill="transparent"
          stroke="rgba(255,255,255,0.44)"
          strokeWidth="1.4"
          className="pointer-events-auto"
          onMouseEnter={() => onHoverChange(true)}
          onMouseLeave={() => onHoverChange(false)}
        />
      </g>

      {/* Lower Interlocking Stepped Cobalt Blue Card */}
      <g filter="url(#hb-s4-blue-shadow)">
        <g clipPath="url(#hb-s4-c1-bottom-clip)">
          <rect x="0" y="230" width="420" height="290" fill="url(#hb-s4-c1-bottom-grad)" />
          {/* Subtle top-right inner glow */}
          <rect
            x="328"
            y="244"
            width="78"
            height="78"
            rx="18"
            fill="rgba(255,255,255,0.06)"
          />
        </g>

        <path
          d={bottomPath}
          fill="transparent"
          stroke="rgba(255,255,255,0.44)"
          strokeWidth="1.4"
          className="pointer-events-auto"
          onMouseEnter={() => onHoverChange(true)}
          onMouseLeave={() => onHoverChange(false)}
        />
      </g>
    </svg>
  );
}

/**
 * Column 02 Top White Stepped SVG Silhouette (`48.5M+` Social Media Views).
 * - Steps down on the left (x=2..270, y=4..264) and tucks up on the bottom-right (x=284..418, y=4..220).
 */
function ViewsCardBackdropSvg({
  onHoverChange,
}: {
  onHoverChange: (hovered: boolean) => void;
}) {
  const path =
    'M 30 4 L 390 4 Q 418 4 418 32 L 418 192 Q 418 220 390 220 L 298 220 Q 270 220 270 242 Q 270 264 242 264 L 30 264 Q 2 264 2 236 L 2 32 Q 2 4 30 4 Z';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 268"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block overflow-visible"
    >
      <defs>
        <filter id="hb-s4-white-shadow" x="-12%" y="-12%" width="124%" height="130%">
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
      </defs>

      <g filter="url(#hb-s4-white-shadow)">
        <path
          d={path}
          fill="#FFFFFF"
          stroke="#E2E8F0"
          strokeWidth="1.25"
          className="pointer-events-auto"
          onMouseEnter={() => onHoverChange(true)}
          onMouseLeave={() => onHoverChange(false)}
        />
      </g>
    </svg>
  );
}

/**
 * Column 02 Bottom White Stepped SVG Silhouette (`19,400+` Appointments Created).
 * - Left top edge starts at y=44 (14px below Top card's y=264 at 234+44=278),
 *   and right lobe rises cleanly to y=4 (234+4=238, 18px below Top card's y=220).
 */
function AppointmentsCardBackdropSvg({
  onHoverChange,
}: {
  onHoverChange: (hovered: boolean) => void;
}) {
  const path =
    'M 312 4 L 390 4 Q 418 4 418 32 L 418 254 Q 418 282 390 282 L 30 282 Q 2 282 2 254 L 2 72 Q 2 44 30 44 L 256 44 Q 284 44 284 24 Q 284 4 312 4 Z';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 286"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block overflow-visible"
    >
      <g filter="url(#hb-s4-white-shadow)">
        <path
          d={path}
          fill="#FFFFFF"
          stroke="#E2E8F0"
          strokeWidth="1.25"
          className="pointer-events-auto"
          onMouseEnter={() => onHoverChange(true)}
          onMouseLeave={() => onHoverChange(false)}
        />
      </g>
    </svg>
  );
}

/**
 * Column 03 Top Stepped Cobalt Blue SVG Silhouette (`420K+` New Followers).
 * - Extends a smooth descending rounded tab on the bottom-left (x=2..96, y=240..312)
 *   while tucking up on the right (x=110..418, y=240).
 */
function FollowersCardBackdropSvg({
  onHoverChange,
}: {
  onHoverChange: (hovered: boolean) => void;
}) {
  const path =
    'M 30 4 L 390 4 Q 418 4 418 32 L 418 212 Q 418 240 390 240 L 124 240 Q 96 240 96 268 L 96 284 Q 96 312 68 312 L 30 312 Q 2 312 2 284 L 2 32 Q 2 4 30 4 Z';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 316"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block overflow-visible"
    >
      <defs>
        <linearGradient
          id="hb-s4-c3-grad"
          x1="0"
          y1="0"
          x2="420"
          y2="316"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#4F8DFD" />
        </linearGradient>
        <clipPath id="hb-s4-c3-clip">
          <path d={path} />
        </clipPath>
      </defs>

      <g filter="url(#hb-s4-blue-shadow)">
        <g clipPath="url(#hb-s4-c3-clip)">
          <rect x="0" y="0" width="420" height="316" fill="url(#hb-s4-c3-grad)" />
          <line x1="2" y1="240" x2="96" y2="240" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="358" y1="0" x2="358" y2="240" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <rect
            x="16"
            y="246"
            width="64"
            height="64"
            rx="16"
            fill="rgba(255,255,255,0.12)"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
          />
          <rect
            x="338"
            y="-14"
            width="86"
            height="86"
            rx="22"
            fill="rgba(255,255,255,0.1)"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
          />
        </g>

        <path
          d={path}
          fill="transparent"
          stroke="rgba(255,255,255,0.44)"
          strokeWidth="1.4"
          className="pointer-events-auto"
          onMouseEnter={() => onHoverChange(true)}
          onMouseLeave={() => onHoverChange(false)}
        />
      </g>
    </svg>
  );
}

/**
 * Column 03 Bottom White Stepped SVG Silhouette (`1,280+` Pages Ranked #1).
 * - Complementary 14px stepped channel wrapping around Column 03's left blue tab (y=72 on left, y=4 on right).
 */
function RankedPagesCardBackdropSvg({
  onHoverChange,
}: {
  onHoverChange: (hovered: boolean) => void;
}) {
  const path =
    'M 138 4 L 390 4 Q 418 4 418 32 L 418 234 Q 418 262 390 262 L 30 262 Q 2 262 2 234 L 2 100 Q 2 72 30 72 L 82 72 Q 110 72 110 44 L 110 32 Q 110 4 138 4 Z';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 266"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block overflow-visible"
    >
      <g filter="url(#hb-s4-white-shadow)">
        <path
          d={path}
          fill="#FFFFFF"
          stroke="#E2E8F0"
          strokeWidth="1.25"
          className="pointer-events-auto"
          onMouseEnter={() => onHoverChange(true)}
          onMouseLeave={() => onHoverChange(false)}
        />
      </g>
    </svg>
  );
}

/**
 * Circular social platform icon renderer for Card 2 (`48.5M+ Social Media Views`).
 */
function SocialPlatformIcon({ platform }: { platform: SocialOrbitPlatform }) {
  if (platform.id === 'youtube') {
    return (
      <div
        className="flex items-center justify-center rounded-full bg-[#FF0000] shadow-[0_8px_18px_-4px_rgba(255,0,0,0.45)] border-2 border-white"
        style={{ width: platform.size, height: platform.size }}
        aria-label={platform.label}
      >
        <svg width="16" height="12" viewBox="0 0 18 13" fill="none" aria-hidden="true">
          <path d="M6.8 2.8L12.6 6.5L6.8 10.2V2.8Z" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }
  if (platform.id === 'instagram') {
    return (
      <div
        className="flex items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] shadow-[0_8px_18px_-4px_rgba(221,42,123,0.45)] border-2 border-white"
        style={{ width: platform.size, height: platform.size }}
        aria-label={platform.label}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4.5" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="12" cy="12" r="3.6" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="16.8" cy="7.2" r="1.1" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }
  if (platform.id === 'linkedin') {
    return (
      <div
        className="flex items-center justify-center rounded-full bg-[#0A66C2] shadow-[0_12px_24px_-4px_rgba(10,102,194,0.45)] border-2 border-white"
        style={{ width: platform.size, height: platform.size }}
        aria-label={platform.label}
      >
        <span className="text-[19px] font-extrabold tracking-tight text-white leading-none">
          in
        </span>
      </div>
    );
  }
  if (platform.id === 'tiktok') {
    return (
      <div
        className="flex items-center justify-center rounded-full bg-[#0B1220] shadow-[0_8px_18px_-4px_rgba(11,18,32,0.4)] border-2 border-white"
        style={{ width: platform.size, height: platform.size }}
        aria-label={platform.label}
      >
        <svg width="17" height="19" viewBox="0 0 20 22" fill="none" aria-hidden="true">
          <path
            d="M12.2 3V13.8C12.2 15.6 10.7 17 8.9 17C7.1 17 5.6 15.6 5.6 13.8C5.6 12 7.1 10.6 8.9 10.6C9.3 10.6 9.6 10.7 9.9 10.8V7.8C9.6 7.7 9.2 7.7 8.9 7.7C5.4 7.7 2.7 10.4 2.7 13.8C2.7 17.2 5.4 19.9 8.9 19.9C12.3 19.9 15 17.2 15 13.8V8.1C16.1 8.9 17.4 9.4 18.8 9.4V6.5C16.7 6.4 14.9 4.9 14.4 3H12.2Z"
            fill="#FFFFFF"
          />
          <path
            d="M11.6 2.5V13.3C11.6 15.1 10.1 16.5 8.3 16.5"
            stroke="#22D3EE"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      </div>
    );
  }
  return (
    <div
      className="flex items-center justify-center rounded-full bg-[#1877F2] shadow-[0_8px_18px_-4px_rgba(24,119,242,0.45)] border-2 border-white"
      style={{ width: platform.size, height: platform.size }}
      aria-label={platform.label}
    >
      <span className="text-[21px] font-extrabold text-white leading-none mt-1">
        f
      </span>
    </div>
  );
}

/**
 * Community Orbit Node portrait renderer (7 distinct practitioner & patient circles).
 */
function CommunityAvatarNode({ node }: { node: CommunityOrbitNode }) {
  return (
    <div
      className="h-full w-full overflow-hidden rounded-full border-2 border-white shadow-sm"
      style={{ backgroundColor: node.bgTint }}
    >
      <img
        src={node.imageSrc}
        alt={node.label}
        referrerPolicy="no-referrer"
        className="h-full w-full rounded-full object-cover object-top"
      />
    </div>
  );
}

export function ClinicalImpactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isInView = useInView(sectionRef, { once: true, amount: 'some' });

  const [hoveredCard, setHoveredCard] = useState<ImpactCardId | null>(null);
  const [activeRoiIdx, setActiveRoiIdx] = useState<number>(
    DEFAULT_ROI_MILESTONE_INDEX
  );
  const [isScrubbingRoi, setIsScrubbingRoi] = useState<boolean>(false);
  const [hoveredOrbitNodeId, setHoveredOrbitNodeId] = useState<string | null>(null);
  const roiChartRef = useRef<HTMLDivElement>(null);

  const activeMilestone = ROI_GROWTH_MILESTONES[activeRoiIdx];
  const card1Tilt = useCardPointerTilt<HTMLElement>(1.2);
  const card2Tilt = useCardPointerTilt<HTMLElement>(1.2);
  const card3Tilt = useCardPointerTilt<HTMLElement>(1.2);
  const card4Tilt = useCardPointerTilt<HTMLElement>(1.2);
  const card5Tilt = useCardPointerTilt<HTMLElement>(1.2);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-14, 14]
  );

  const getCardMotionStyle = (cardId: ImpactCardId) => {
    const isActive = hoveredCard === cardId;
    const isDimmed = hoveredCard !== null && hoveredCard !== cardId;
    if (prefersReducedMotion) {
      return { opacity: isDimmed ? 0.88 : 1, y: 0, scale: 1 };
    }
    return {
      opacity: isDimmed ? 0.88 : 1,
      y: isActive ? -5 : 0,
      scale: isActive ? 1.01 : 1,
    };
  };

  return (
    <section
      ref={sectionRef}
      id="clinical-impact"
      aria-label="Verified Clinical Impact & Growth"
      className="relative overflow-hidden bg-[#FFFFFF]"
    >
      {/* Ambient Background Layer: Translucent Cobalt squircles + faint curved arcs (NO gridlines) */}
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
            <radialGradient id="hb-s4-bg-aura" cx="50%" cy="54%" r="54%">
              <stop offset="0%" stopColor="rgba(37, 99, 235, 0.045)" />
              <stop offset="100%" stopColor="rgba(37, 99, 235, 0)" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="1440" height="820" fill="url(#hb-s4-bg-aura)" />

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

          {/* Top-right orbital arcs */}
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

          {/* Bottom-left architectural rounded tray peeking cleanly under Column 01/02 */}
          <rect
            x="396"
            y="668"
            width="216"
            height="112"
            rx="28"
            fill="rgba(37, 99, 235, 0.035)"
            stroke="rgba(37, 99, 235, 0.09)"
            strokeWidth="1.2"
          />
        </svg>
      </motion.div>

      <div className="relative z-10 mx-auto flex max-w-[1360px] flex-col justify-center px-6 py-14 md:px-10 lg:min-h-[760px] lg:py-16">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: ENTRANCE_EASE }}
          className="mb-8 max-w-2xl lg:mb-10"
        >
          <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.025em] text-[#0B1220] md:text-4xl">
            {CLINICAL_IMPACT_HEADER.headline}
          </h2>
          <p className="mt-2 text-sm text-slate-500 md:text-base">
            {CLINICAL_IMPACT_HEADER.subline}
          </p>
        </motion.div>

        {/* Interlocked 5-Card Stepped Bento Mosaic */}
        <motion.div
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          style={{ perspective: 1100 }}
          className="relative grid grid-cols-1 gap-6 lg:h-[520px] lg:grid-cols-12 lg:gap-4"
        >
          {/* ==================== COLUMN 01: CARD 1 ($14.8M+ REVENUE) ==================== */}
          <motion.article
            ref={card1Tilt.ref}
            variants={{
              hidden: { opacity: 0, y: 24, scale: 0.98 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: CARD_SPRING,
              },
            }}
            animate={getCardMotionStyle(1)}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            style={{
              zIndex: hoveredCard === 1 ? 20 : 10,
              rotateX: card1Tilt.rotateX,
              rotateY: card1Tilt.rotateY,
              transformStyle: 'preserve-3d',
            }}
            onMouseMove={card1Tilt.onMouseMove}
            onMouseLeave={() => {
              card1Tilt.onMouseLeave();
              setHoveredCard(null);
            }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#4F8DFD] p-6 lg:col-span-4 lg:block lg:h-full lg:pointer-events-none lg:overflow-visible lg:rounded-none lg:bg-transparent lg:bg-none lg:p-0"
          >
            <RevenueCardBackdropSvg
              onHoverChange={(hovered) => setHoveredCard(hovered ? 1 : null)}
            />

            {/* Top-Left Hero Metric */}
            <div
              onMouseEnter={() => setHoveredCard(1)}
              onMouseLeave={() => setHoveredCard(null)}
              className="relative z-10 pointer-events-auto lg:px-7 lg:pt-14"
            >
              <div className="text-4xl font-extrabold tracking-tight text-white md:text-[44px] leading-none">
                <ImpactCountUp
                  target={14.8}
                  prefix="$"
                  suffix="M+"
                  decimals={1}
                  isInView={isInView}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </div>
              <div className="mt-1.5 text-[15px] font-semibold text-white/95">
                Client Revenue Generated
              </div>
            </div>

            {/* Middle Visual 1: Interactive Scrubbable Frosted Glass ROI Growth Card */}
            <div
              ref={roiChartRef}
              data-cursor="scrub"
              onMouseEnter={() => setHoveredCard(1)}
              onPointerMove={(event) => {
                if (!roiChartRef.current) return;
                const rect = roiChartRef.current.getBoundingClientRect();
                if (rect.width <= 0) return;
                const svgX = ((event.clientX - rect.left) / rect.width) * 216;
                setIsScrubbingRoi(true);
                setActiveRoiIdx(getNearestRoiMilestoneIndex(svgX));
              }}
              onPointerLeave={() => {
                setIsScrubbingRoi(false);
                setActiveRoiIdx(DEFAULT_ROI_MILESTONE_INDEX);
                setHoveredCard(null);
              }}
              className="group relative z-10 mt-5 w-full max-w-[238px] overflow-hidden rounded-2xl border border-white/55 bg-gradient-to-br from-white/24 via-[#60A5FA]/28 to-white/18 p-3 backdrop-blur-md shadow-[0_14px_28px_-8px_rgba(15,23,42,0.22)] pointer-events-auto lg:absolute lg:left-[26px] lg:top-[206px] lg:mt-0 lg:w-[228px] lg:max-w-none"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 hb-specular-sweep ${
                  hoveredCard === 1 ? 'hb-sheen-active' : ''
                }`}
              />
              <div className="relative h-[118px] w-full">
                {/* Floating White Tooltip dynamically tracking active milestone */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: isScrubbingRoi || hoveredCard === 1 ? -3 : 0,
                          x: (activeMilestone.tooltipLeftPercent - 64) * 1.4,
                        }
                  }
                  transition={MICRO_SPRING}
                  className="pointer-events-none absolute right-[44px] top-1 z-20 rounded-xl bg-white/95 px-2.5 py-1 text-center shadow-[0_8px_18px_rgba(11,18,32,0.18)]"
                >
                  <div className="text-[11px] font-extrabold tracking-tight text-[#0B1220] tabular-nums leading-tight">
                    {activeMilestone.roiLabel}
                  </div>
                  <div className="text-[8.5px] font-semibold text-slate-600 tabular-nums leading-tight whitespace-nowrap">
                    {isScrubbingRoi
                      ? `${activeMilestone.quarter} · ${activeMilestone.revenueLabel}`
                      : 'Avg. ROI'}
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-white/95"
                  />
                </motion.div>

                <svg
                  viewBox="0 0 216 112"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="hb-s4-roi-fill" x1="0" y1="22" x2="0" y2="100" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.48)" />
                      <stop offset="65%" stopColor="rgba(255,255,255,0.16)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                    </linearGradient>
                  </defs>

                  {/* Subtle horizontal & vertical chart grid */}
                  <line x1="12" y1="22" x2="204" y2="22" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
                  <line x1="12" y1="48" x2="204" y2="48" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
                  <line x1="12" y1="74" x2="204" y2="74" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
                  <line x1="12" y1="100" x2="204" y2="100" stroke="rgba(255,255,255,0.38)" strokeWidth="1.2" />
                  <line x1="12" y1="14" x2="12" y2="100" stroke="rgba(255,255,255,0.38)" strokeWidth="1.2" />

                  {/* Vertical dashed crosshair sliding smoothly via GPU transform */}
                  <motion.line
                    x1="138"
                    y1="26"
                    x2="138"
                    y2="100"
                    stroke="rgba(255,255,255,0.72)"
                    strokeWidth="1.25"
                    strokeDasharray="3 3"
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { x: activeMilestone.cx - 138 }
                    }
                    transition={MICRO_SPRING}
                  />

                  {/* Soft translucent white-to-transparent gradient area beneath curve */}
                  <path
                    d="M 16 96 C 42 86 52 70 68 72 C 84 74 90 84 104 82 C 118 80 126 60 138 56 C 158 50 176 42 194 22 L 194 100 L 16 100 Z"
                    fill="url(#hb-s4-roi-fill)"
                  />

                  {/* Animated ROI trend line */}
                  <motion.path
                    d="M 16 96 C 42 86 52 70 68 72 C 84 74 90 84 104 82 C 118 80 126 60 138 56 C 158 50 176 42 194 22"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : undefined}
                    transition={{ duration: 0.95, delay: 0.25, ease: ENTRANCE_EASE }}
                  />
                  {/* Crisp White Polygon Arrowhead */}
                  <polygon points="200,15.5 188,19.5 196,27.5" fill="#FFFFFF" />

                  {/* Active glowing focus ring tracking scrubbed milestone */}
                  <motion.circle
                    cx={138}
                    cy={56}
                    r={7.5}
                    fill="rgba(255,255,255,0.2)"
                    stroke="rgba(255,255,255,0.65)"
                    strokeWidth="1"
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            x: activeMilestone.cx - 138,
                            y: activeMilestone.cy - 56,
                            scale: isScrubbingRoi ? 1.15 : 1,
                          }
                    }
                    transition={MICRO_SPRING}
                  />

                  {/* Data Nodes */}
                  {ROI_GROWTH_MILESTONES.map((node, idx) => {
                    const isSelected = idx === activeRoiIdx;
                    return (
                      <motion.circle
                        key={node.id}
                        cx={node.cx}
                        cy={node.cy}
                        r={isSelected ? 4.4 : 3.4}
                        fill={isSelected ? '#FFFFFF' : '#2563EB'}
                        stroke={isSelected ? '#2563EB' : '#FFFFFF'}
                        strokeWidth="2"
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : isSelected
                              ? { scale: 1.12 }
                              : hoveredCard === 1
                                ? { scale: [1, 1.22, 1] }
                                : { scale: 1 }
                        }
                        transition={{
                          duration: 0.85,
                          delay: idx * 0.1,
                          repeat: !isSelected && hoveredCard === 1 ? Infinity : 0,
                        }}
                      />
                    );
                  })}
                </svg>
              </div>

              {/* Accessible Q1–Q4 Milestone Scrub Ticks */}
              <div className="mt-1 flex items-center justify-between gap-1 border-t border-white/20 pt-1.5">
                {ROI_GROWTH_MILESTONES.map((item, idx) => {
                  const isActive = idx === activeRoiIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setIsScrubbingRoi(true);
                        setActiveRoiIdx(idx);
                      }}
                      onFocus={() => {
                        setIsScrubbingRoi(true);
                        setActiveRoiIdx(idx);
                      }}
                      className={`rounded-md px-1.5 py-0.5 text-[9px] font-bold tracking-tight transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-white text-[#1D4ED8] shadow-xs'
                          : 'text-white/80 hover:bg-white/15 hover:text-white'
                      }`}
                    >
                      {item.quarter}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Visual 2: Frosted Glass Attribution Card seated neatly in Lower Cobalt Shape */}
            <div
              onMouseEnter={() => setHoveredCard(1)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative z-10 mt-4 flex w-full items-center gap-3.5 overflow-hidden rounded-2xl border border-white/40 bg-white/15 px-4 py-3 backdrop-blur-md shadow-[0_12px_24px_-8px_rgba(11,18,32,0.2)] pointer-events-auto lg:absolute lg:bottom-[26px] lg:left-[138px] lg:right-[26px] lg:mt-0 lg:w-auto"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 hb-specular-sweep ${
                  hoveredCard === 1 ? 'hb-sheen-active' : ''
                }`}
              />
              {/* Circular Rosette Ribbon Seal with Checkmark */}
              <svg
                width="44"
                height="50"
                viewBox="0 0 44 50"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0"
                aria-hidden="true"
              >
                <path
                  d="M15 32L12 46L19 42L22 46L22 33"
                  fill="rgba(255,255,255,0.55)"
                />
                <path
                  d="M29 32L32 46L25 42L22 46L22 33"
                  fill="rgba(255,255,255,0.45)"
                />
                <path
                  d="M22 4L25.8 6.4L30.2 6.2L32.1 10.2L36 12.2L35.7 16.6L38 20.4L35.7 24.2L36 28.6L32.1 30.6L30.2 34.6L25.8 34.4L22 36.8L18.2 34.4L13.8 34.6L11.9 30.6L8 28.6L8.3 24.2L6 20.4L8.3 16.6L8 12.2L11.9 10.2L13.8 6.2L18.2 6.4L22 4Z"
                  fill="rgba(255,255,255,0.86)"
                />
                <circle cx="22" cy="20.4" r="10" fill="rgba(191,219,254,0.85)" />
                <path
                  d="M17.5 20.5L20.5 23.5L26.8 17.2"
                  stroke="#2563EB"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-white/95 leading-tight">
                  Verified Clinical Growth
                </div>
                <div className="mt-0.5 text-2xl font-extrabold tracking-tight text-white tabular-nums leading-none">
                  {isScrubbingRoi ? activeMilestone.revenueLabel : '$14.8M'}
                </div>
                <div className="mt-0.5 text-[10.5px] font-medium text-white/85">
                  {isScrubbingRoi
                    ? `${activeMilestone.quarter} Milestone Attribution`
                    : 'Directly Attributed'}
                </div>
              </div>
            </div>
          </motion.article>

          {/* ==================== COLUMN 02: CARD 2 (VIEWS) & CARD 4 (APPOINTMENTS) ==================== */}
          <div className="relative flex flex-col gap-6 lg:col-span-4 lg:h-[520px] lg:gap-0">
            {/* TOP CARD (48%): 48.5M+ Social Media Views */}
            <motion.article
              ref={card2Tilt.ref}
              variants={{
                hidden: { opacity: 0, y: 24, scale: 0.98 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: CARD_SPRING,
                },
              }}
              animate={getCardMotionStyle(2)}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              style={{
                zIndex: hoveredCard === 2 ? 25 : 12,
                rotateX: card2Tilt.rotateX,
                rotateY: card2Tilt.rotateY,
                transformStyle: 'preserve-3d',
              }}
              onMouseMove={card2Tilt.onMouseMove}
              onMouseLeave={() => {
                card2Tilt.onMouseLeave();
                setHoveredCard(null);
              }}
              className="relative flex items-center justify-between gap-2 overflow-hidden rounded-[28px] border border-slate-200/80 bg-white px-6 py-6 shadow-[0_14px_28px_-10px_rgba(11,18,32,0.08)] lg:absolute lg:inset-x-0 lg:top-0 lg:h-[268px] lg:pointer-events-none lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:pb-10 lg:shadow-none"
            >
              <ViewsCardBackdropSvg
                onHoverChange={(hovered) => setHoveredCard(hovered ? 2 : null)}
              />

              {/* Left Typography */}
              <div
                onMouseEnter={() => setHoveredCard(2)}
                onMouseLeave={() => setHoveredCard(null)}
                className="relative z-10 pointer-events-auto"
              >
                <div className="text-4xl font-extrabold tracking-tight text-[#0B1220] leading-none">
                  <ImpactCountUp
                    target={48.5}
                    suffix="M+"
                    decimals={1}
                    isInView={isInView}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                </div>
                <div className="mt-1.5 text-sm font-semibold text-slate-700 whitespace-nowrap">
                  Social Media Views
                </div>
              </div>

              {/* Right Orbital Social Platform Icons Constellation */}
              <div
                onMouseEnter={() => setHoveredCard(2)}
                onMouseLeave={() => setHoveredCard(null)}
                className="relative z-10 h-[156px] w-[160px] shrink-0 pointer-events-auto"
              >
                {/* Faint orbital rings */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 160 156"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                >
                  <circle cx="80" cy="78" r="56" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
                  <circle cx="80" cy="78" r="36" stroke="#EFF6FF" strokeWidth="1.2" />
                  {/* Subtle 4-point sparkle accents */}
                  <path d="M84 14L85.5 18.5L90 20L85.5 21.5L84 26L82.5 21.5L78 20L82.5 18.5L84 14Z" fill="#CBD5E1" />
                  <path d="M68 138L69 141L72 142L69 143L68 146L67 143L64 142L67 141L68 138Z" fill="#94A3B8" />
                </svg>

                {/* Floating Cobalt Like Micro-Badge */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: [0, -3, 0],
                          x: hoveredCard === 2 ? -4 : 0,
                        }
                  }
                  transition={{ duration: 2.9, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute left-1 top-[64px] flex h-6 w-6 items-center justify-center rounded-full bg-[#3B82F6] text-white shadow-sm border border-white"
                  aria-hidden="true"
                >
                  <ThumbsUp className="h-3 w-3 fill-white" />
                </motion.div>

                {/* Floating Heart Speech-Bubble Micro-Badge */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: [0, 3, 0],
                          x: hoveredCard === 2 ? 4 : 0,
                        }
                  }
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute right-0 top-[56px] flex h-6 w-7 items-center justify-center rounded-lg bg-[#EF4444] text-white shadow-sm border border-white"
                  aria-hidden="true"
                >
                  <Heart className="h-3 w-3 fill-white" />
                </motion.div>

                {/* 5 Orbital Social Platform Icons */}
                {SOCIAL_ORBIT_PLATFORMS.map((platform) => (
                  <motion.div
                    key={platform.id}
                    style={{
                      left: platform.x - platform.size / 2,
                      top: platform.y - platform.size / 2,
                    }}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y:
                              hoveredCard === 2
                                ? platform.hoverOffsetY
                                : [-platform.bobOffset, platform.bobOffset, -platform.bobOffset],
                            x: hoveredCard === 2 ? platform.hoverOffsetX : 0,
                            scale: hoveredCard === 2 ? 1.08 : 1,
                          }
                    }
                    transition={
                      hoveredCard === 2
                        ? MICRO_SPRING
                        : {
                            duration: platform.bobDuration,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                    }
                    className="absolute"
                  >
                    <SocialPlatformIcon platform={platform} />
                  </motion.div>
                ))}
              </div>
            </motion.article>

            {/* BOTTOM CARD (52%): 19,400+ Appointments Created */}
            <motion.article
              ref={card4Tilt.ref}
              variants={{
                hidden: { opacity: 0, y: 24, scale: 0.98 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: CARD_SPRING,
                },
              }}
              animate={getCardMotionStyle(4)}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              style={{
                zIndex: hoveredCard === 4 ? 25 : 14,
                rotateX: card4Tilt.rotateX,
                rotateY: card4Tilt.rotateY,
                transformStyle: 'preserve-3d',
              }}
              onMouseMove={card4Tilt.onMouseMove}
              onMouseLeave={() => {
                card4Tilt.onMouseLeave();
                setHoveredCard(null);
              }}
              className="relative flex items-center justify-between gap-2 overflow-hidden rounded-[28px] border border-slate-200/80 bg-white px-6 py-6 shadow-[0_14px_28px_-10px_rgba(11,18,32,0.08)] lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[286px] lg:pointer-events-none lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:pt-12 lg:shadow-none"
            >
              <AppointmentsCardBackdropSvg
                onHoverChange={(hovered) => setHoveredCard(hovered ? 4 : null)}
              />

              {/* Left Typography */}
              <div
                onMouseEnter={() => setHoveredCard(4)}
                onMouseLeave={() => setHoveredCard(null)}
                className="relative z-10 pointer-events-auto lg:pt-4"
              >
                <div className="text-4xl font-extrabold tracking-tight text-[#0B1220] leading-none">
                  <ImpactCountUp
                    target={19400}
                    suffix="+"
                    useGrouping={true}
                    isInView={isInView}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                </div>
                <div className="mt-1.5 text-sm font-semibold text-slate-700 whitespace-nowrap">
                  Appointments Created
                </div>
              </div>

              {/* Right Custom Vector Clinical Booking Calendar */}
              <div
                onMouseEnter={() => setHoveredCard(4)}
                onMouseLeave={() => setHoveredCard(null)}
                className="relative z-10 w-[144px] shrink-0 pointer-events-auto"
              >
                {/* Calendar Body */}
                <div className="relative rounded-2xl border border-slate-200 bg-white pb-3 shadow-[0_14px_28px_-8px_rgba(11,18,32,0.14)]">
                  {/* Binder Rings */}
                  <div className="absolute -top-2 inset-x-0 flex justify-around px-6">
                    <span className="h-4 w-2 rounded-full border border-slate-300 bg-white shadow-xs" />
                    <span className="h-4 w-2 rounded-full border border-slate-300 bg-white shadow-xs" />
                  </div>
                  {/* Cobalt Blue Calendar Header Bar */}
                  <div className="h-6 rounded-t-2xl bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6]" />

                  {/* Mini Day Header Ticks */}
                  <div className="grid grid-cols-5 gap-1.5 px-3 pt-2.5">
                    {[0, 1, 2, 3, 4].map((tick) => (
                      <span key={tick} className="h-1 rounded-full bg-slate-300" />
                    ))}
                  </div>

                  {/* Date Grid (3 rows x 5 cols) with 2 Checked Cobalt Date Squares */}
                  <div className="grid grid-cols-5 gap-1.5 px-3 pt-2">
                    {Array.from({ length: 15 }).map((_, idx) => {
                      const isChecked = idx === 5 || idx === 7;
                      if (isChecked) {
                        return (
                          <motion.span
                            key={idx}
                            animate={
                              prefersReducedMotion
                                ? undefined
                                : hoveredCard === 4
                                  ? { scale: [0.85, 1.16, 1] }
                                  : { scale: 1 }
                            }
                            transition={{
                              duration: 0.35,
                              delay: idx === 7 ? 0.1 : 0,
                            }}
                            className="flex h-4 w-full items-center justify-center rounded bg-[#2563EB] text-white shadow-xs"
                          >
                            <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                          </motion.span>
                        );
                      }
                      return (
                        <span
                          key={idx}
                          className="h-4 w-full rounded bg-slate-100 border border-slate-200/70"
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Floating Clock Slot Preview Card overlapping right columns without covering checked slots */}
                <div className="absolute left-[84px] right-[-10px] top-[56px] flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 py-1.5 shadow-[0_10px_20px_-6px_rgba(11,18,32,0.16)]">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
                    <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1 min-w-0 flex-1">
                    <span className="block h-1.5 w-full rounded-full bg-slate-300" />
                    <span className="block h-1 w-3/4 rounded-full bg-slate-200" />
                  </div>
                </div>

                {/* Confirmed Booking Cobalt Pill Badge */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: hoveredCard === 4 ? -2 : 0,
                          boxShadow:
                            hoveredCard === 4
                              ? '0 8px 20px rgba(37,99,235,0.45)'
                              : '0 6px 14px rgba(37,99,235,0.32)',
                        }
                  }
                  transition={MICRO_SPRING}
                  className="absolute -bottom-2 right-0 rounded-full bg-[#2563EB] px-2.5 py-1 text-[9px] font-bold tracking-tight text-white whitespace-nowrap"
                >
                  Confirmed Booking
                </motion.div>
              </div>
            </motion.article>
          </div>

          {/* ==================== COLUMN 03: CARD 3 (FOLLOWERS) & CARD 5 (PAGES RANKED) ==================== */}
          <div className="relative flex flex-col gap-6 lg:col-span-4 lg:h-[520px] lg:gap-0">
            {/* TOP CARD (54%): 420K+ New Followers */}
            <motion.article
              ref={card3Tilt.ref}
              variants={{
                hidden: { opacity: 0, y: 24, scale: 0.98 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: CARD_SPRING,
                },
              }}
              animate={getCardMotionStyle(3)}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              style={{
                zIndex: hoveredCard === 3 ? 25 : 14,
                rotateX: card3Tilt.rotateX,
                rotateY: card3Tilt.rotateY,
                transformStyle: 'preserve-3d',
              }}
              onMouseMove={card3Tilt.onMouseMove}
              onMouseLeave={() => {
                card3Tilt.onMouseLeave();
                setHoveredCard(null);
              }}
              className="relative flex items-center justify-between gap-2 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#4F8DFD] px-6 py-6 lg:absolute lg:inset-x-0 lg:top-0 lg:h-[316px] lg:pointer-events-none lg:overflow-visible lg:rounded-none lg:bg-transparent lg:bg-none lg:pb-20"
            >
              <FollowersCardBackdropSvg
                onHoverChange={(hovered) => setHoveredCard(hovered ? 3 : null)}
              />

              {/* Left Typography */}
              <div
                onMouseEnter={() => setHoveredCard(3)}
                onMouseLeave={() => setHoveredCard(null)}
                className="relative z-10 pointer-events-auto"
              >
                <div className="text-4xl font-extrabold tracking-tight text-white leading-none">
                  <ImpactCountUp
                    target={420}
                    suffix="K+"
                    isInView={isInView}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                </div>
                <div className="mt-1.5 text-sm font-semibold text-white/95 whitespace-nowrap">
                  New Followers
                </div>
              </div>

              {/* Right Custom Illustration: Expanded Community Orbit (7 Avatar Nodes) */}
              <div
                onMouseEnter={() => setHoveredCard(3)}
                onMouseLeave={() => setHoveredCard(null)}
                className="relative z-10 flex h-[168px] w-[168px] shrink-0 items-center justify-center pointer-events-auto"
              >
                {/* Concentric Translucent Radar Rings + Radial Spokes */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 168 168"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                >
                  <circle cx="84" cy="84" r="64" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                  <circle cx="84" cy="84" r="44" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
                  <circle cx="84" cy="84" r="28" stroke="rgba(255,255,255,0.34)" strokeWidth="1" />
                  {COMMUNITY_ORBIT_NODES.map((node) => {
                    const rad = (node.angleDeg * Math.PI) / 180;
                    const x2 = 84 + Math.cos(rad) * node.radiusPx;
                    const y2 = 84 + Math.sin(rad) * node.radiusPx;
                    return (
                      <line
                        key={node.id}
                        x1="84"
                        y1="84"
                        x2={x2}
                        y2={y2}
                        stroke="rgba(255,255,255,0.24)"
                        strokeWidth="1"
                      />
                    );
                  })}
                </svg>

                {/* Center Glowing Growth Badge */}
                <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/85 bg-[#3B82F6]/70 text-white shadow-[0_0_24px_rgba(255,255,255,0.35)] backdrop-blur-xs">
                  <TrendingUp className="h-5 w-5 text-white stroke-[2.5]" aria-hidden="true" />
                </div>

                {/* Orbiting 7 Portrait Avatar Nodes (counter-rotated so faces & labels stay upright) */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { rotate: 360 }
                  }
                  transition={{
                    duration: hoveredOrbitNodeId ? 90 : hoveredCard === 3 ? 20 : 48,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className="pointer-events-none absolute inset-0"
                >
                  {COMMUNITY_ORBIT_NODES.map((node) => {
                    const rad = (node.angleDeg * Math.PI) / 180;
                    const cx = 84 + Math.cos(rad) * node.radiusPx;
                    const cy = 84 + Math.sin(rad) * node.radiusPx;
                    const isNodeHovered = hoveredOrbitNodeId === node.id;
                    return (
                      <div
                        key={node.id}
                        style={{
                          width: node.sizePx,
                          height: node.sizePx,
                          left: cx - node.sizePx / 2,
                          top: cy - node.sizePx / 2,
                          zIndex: isNodeHovered ? 30 : 10,
                        }}
                        className="absolute pointer-events-auto"
                      >
                        <motion.div
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : { rotate: -360 }
                          }
                          transition={{
                            duration: hoveredOrbitNodeId ? 90 : hoveredCard === 3 ? 20 : 48,
                            repeat: Infinity,
                            ease: 'linear',
                          }}
                          onMouseEnter={() => {
                            setHoveredCard(3);
                            setHoveredOrbitNodeId(node.id);
                          }}
                          onMouseLeave={() => setHoveredOrbitNodeId(null)}
                          className="relative h-full w-full cursor-pointer"
                        >
                          <motion.div
                            animate={
                              prefersReducedMotion
                                ? undefined
                                : { scale: isNodeHovered ? 1.24 : 1 }
                            }
                            transition={MICRO_SPRING}
                            className="h-full w-full"
                          >
                            <CommunityAvatarNode node={node} />
                          </motion.div>

                          <AnimatePresence>
                            {isNodeHovered ? (
                              <motion.span
                                initial={
                                  prefersReducedMotion
                                    ? { opacity: 1 }
                                    : { opacity: 0, y: 4, scale: 0.92 }
                                }
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={
                                  prefersReducedMotion
                                    ? { opacity: 0 }
                                    : { opacity: 0, y: 2, scale: 0.94 }
                                }
                                transition={{ duration: 0.16, ease: LUXURY_EASE }}
                                className="pointer-events-none absolute -top-7 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0B1220] px-2 py-0.5 text-[9.5px] font-semibold text-white shadow-md"
                              >
                                {node.label}
                              </motion.span>
                            ) : null}
                          </AnimatePresence>
                        </motion.div>
                      </div>
                    );
                  })}
                </motion.div>
              </div>
            </motion.article>

            {/* BOTTOM CARD (46%): 1,280+ Pages Ranked #1 */}
            <motion.article
              ref={card5Tilt.ref}
              variants={{
                hidden: { opacity: 0, y: 24, scale: 0.98 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: CARD_SPRING,
                },
              }}
              animate={getCardMotionStyle(5)}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              style={{
                zIndex: hoveredCard === 5 ? 25 : 12,
                rotateX: card5Tilt.rotateX,
                rotateY: card5Tilt.rotateY,
                transformStyle: 'preserve-3d',
              }}
              onMouseMove={card5Tilt.onMouseMove}
              onMouseLeave={() => {
                card5Tilt.onMouseLeave();
                setHoveredCard(null);
              }}
              className="relative flex items-center justify-between gap-2 overflow-hidden rounded-[28px] border border-slate-200/80 bg-white px-6 py-6 shadow-[0_14px_28px_-10px_rgba(11,18,32,0.08)] lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[266px] lg:pointer-events-none lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:pt-14 lg:shadow-none"
            >
              <RankedPagesCardBackdropSvg
                onHoverChange={(hovered) => setHoveredCard(hovered ? 5 : null)}
              />

              {/* Left Typography */}
              <div
                onMouseEnter={() => setHoveredCard(5)}
                onMouseLeave={() => setHoveredCard(null)}
                className="relative z-10 pointer-events-auto lg:pt-6"
              >
                <div className="text-4xl font-extrabold tracking-tight text-[#0B1220] leading-none">
                  <ImpactCountUp
                    target={1280}
                    suffix="+"
                    useGrouping={true}
                    isInView={isInView}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                </div>
                <div className="mt-1.5 text-sm font-semibold text-slate-700 whitespace-nowrap">
                  Pages Ranked #1
                </div>
              </div>

              {/* Right Custom Vector Illustration: Search SERP Window + #1 Gold-Blue Rosette */}
              <div
                onMouseEnter={() => setHoveredCard(5)}
                onMouseLeave={() => setHoveredCard(null)}
                className="relative z-10 h-[142px] w-[166px] shrink-0 pointer-events-auto"
              >
                {/* Browser SERP Window */}
                <div className="absolute right-4 top-2 w-[132px] rounded-xl border border-slate-200 bg-white p-2 shadow-[0_12px_24px_-8px_rgba(11,18,32,0.12)]">
                  {/* Browser dots */}
                  <div className="flex items-center gap-1 pb-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </div>

                  {/* Search Bar */}
                  <div className="flex items-center justify-between overflow-hidden rounded-md border border-slate-200 bg-[#F8FAFC] pl-2">
                    <Search className="h-2.5 w-2.5 text-slate-400" aria-hidden="true" />
                    <span className="ml-1.5 h-1 flex-1 rounded-full bg-slate-200" />
                    <span className="ml-2 flex h-4 w-5 items-center justify-center bg-[#2563EB] text-white">
                      <Search className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                  </div>

                  {/* SERP Content Rows */}
                  <div className="mt-2 space-y-1.5 pr-4">
                    <span className="block h-1.5 w-full rounded-full bg-[#2563EB]" />
                    <span className="block h-1 w-4/5 rounded-full bg-emerald-500/75" />
                    <span className="block h-1 w-11/12 rounded-full bg-slate-200" />
                    <span className="block h-1.5 w-10/12 rounded-full bg-[#3B82F6]/85 mt-1" />
                    <span className="block h-1 w-3/4 rounded-full bg-slate-200" />
                    <span className="block h-1.5 w-9/12 rounded-full bg-emerald-500/75 mt-1" />
                    <span className="block h-1 w-2/3 rounded-full bg-slate-200" />
                  </div>
                </div>

                {/* Floating Rising Bar-Chart Badge Overlapping Top-Right Corner of SERP Browser */}
                <div className="absolute right-0 top-6 z-20 flex flex-col items-center rounded-xl border border-slate-200 bg-white px-2 py-1.5 shadow-sm">
                  <svg
                    width="34"
                    height="12"
                    viewBox="0 0 34 12"
                    fill="none"
                    aria-hidden="true"
                    className="mb-0.5"
                  >
                    <path
                      d="M3 10.5L13 5.5L19 8L30 2"
                      stroke="#2563EB"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <polygon points="32,1 26.5,1.2 30.2,5.6" fill="#2563EB" />
                  </svg>
                  <div className="flex h-6 items-end justify-between gap-1">
                    {[38, 56, 76, 100].map((pct, idx) => (
                      <motion.span
                        key={idx}
                        animate={
                          prefersReducedMotion
                            ? { scaleY: pct / 100 }
                            : hoveredCard === 5
                              ? { scaleY: [0.35, pct / 100] }
                              : { scaleY: pct / 100 }
                        }
                        transition={{
                          duration: 0.45,
                          delay: hoveredCard === 5 ? idx * 0.06 : 0,
                          ease: 'easeOut',
                        }}
                        style={{ height: '22px', originY: 1 }}
                        className="w-1.5 rounded-t-xs bg-[#2563EB]"
                      />
                    ))}
                  </div>
                </div>

                {/* #1 Gold-and-Cobalt Rosette Ribbon Overlapping Left Edge */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : hoveredCard === 5
                        ? { rotate: [-4, 4, 0], scale: 1.06 }
                        : { rotate: 0, scale: 1 }
                  }
                  transition={{ duration: 0.55, ease: 'easeInOut' }}
                  className="absolute left-0 top-9 z-20 drop-shadow-[0_6px_14px_rgba(11,18,32,0.18)]"
                >
                  <svg width="42" height="54" viewBox="0 0 42 54" fill="none" aria-hidden="true">
                    {/* Cobalt Ribbons */}
                    <path d="M13 31L9 50L16 45L20 51L20 33" fill="#2563EB" />
                    <path d="M29 31L33 50L26 45L22 51L22 33" fill="#1D4ED8" />
                    {/* Gold Scalloped Seal */}
                    <path
                      d="M21 3L24.8 5.4L29.2 5.2L31.1 9.2L35 11.2L34.7 15.6L37 19.4L34.7 23.2L35 27.6L31.1 29.6L29.2 33.6L24.8 33.4L21 35.8L17.2 33.4L12.8 33.6L10.9 29.6L7 27.6L7.3 23.2L5 19.4L7.3 15.6L7 11.2L10.9 9.2L12.8 5.2L17.2 5.4L21 3Z"
                      fill="#FACC15"
                      stroke="#CA8A04"
                      strokeWidth="1"
                    />
                    <circle cx="21" cy="19.4" r="10.2" fill="#FEF9C3" stroke="#EAB308" strokeWidth="1" />
                    <text
                      x="21"
                      y="22.8"
                      textAnchor="middle"
                      fill="#0B1220"
                      fontSize="10.5"
                      fontWeight="800"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      #1
                    </text>
                  </svg>
                </motion.div>

                {/* Google-Style 'G' Rich Snippet Document Card Overlapping Bottom-Right */}
                <div className="absolute bottom-1 right-0 z-20 w-[52px] rounded-lg border border-slate-200 bg-white p-1.5 shadow-[0_10px_20px_-6px_rgba(11,18,32,0.16)]">
                  <div className="flex items-center gap-1 pb-1">
                    {/* Multicolor G mark */}
                    <svg width="10" height="10" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M15.2 8.2C15.2 7.6 15.1 7.1 15 6.6H8V9.6H12C11.8 10.6 11.2 11.4 10.4 11.9V13.9H12.9C14.3 12.6 15.2 10.6 15.2 8.2Z" fill="#4285F4" />
                      <path d="M8 15.5C10 15.5 11.7 14.8 12.9 13.7L10.4 11.7C9.7 12.2 8.9 12.5 8 12.5C6.1 12.5 4.5 11.2 3.9 9.5H1.3V11.6C2.6 14 5.1 15.5 8 15.5Z" fill="#34A853" />
                      <path d="M3.9 9.5C3.7 9 3.6 8.5 3.6 8C3.6 7.5 3.7 7 3.9 6.5V4.4H1.3C0.8 5.5 0.5 6.7 0.5 8C0.5 9.3 0.8 10.5 1.3 11.6L3.9 9.5Z" fill="#FBBC05" />
                      <path d="M8 3.5C9.1 3.5 10.1 3.9 10.9 4.6L13 2.5C11.7 1.3 10 0.5 8 0.5C5.1 0.5 2.6 2 1.3 4.4L3.9 6.5C4.5 4.8 6.1 3.5 8 3.5Z" fill="#EA4335" />
                    </svg>
                    <span className="h-1 flex-1 rounded-full bg-slate-300" />
                  </div>
                  <div className="space-y-1">
                    <span className="block h-1 w-full rounded-full bg-slate-200" />
                    <span className="block h-1 w-5/6 rounded-full bg-slate-200" />
                    <span className="block h-1 w-4/6 rounded-full bg-slate-200" />
                    <span className="block h-1 w-full rounded-full bg-slate-100" />
                  </div>
                </div>
              </div>
            </motion.article>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
