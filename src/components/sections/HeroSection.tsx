import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import {
  AudioWaveform,
  Award,
  CalendarCheck2,
  Filter,
  Layers,
  LineChart,
  Network,
  Play,
  Search,
  ShieldCheck,
  Star,
  TrendingUp,
  Video,
  X,
} from 'lucide-react';
import { useSmoothScroll } from '@/src/components/layout/SmoothScrollProvider';
import { TransparentPortrait } from '@/src/components/ui/TransparentPortrait';
import {
  HERO_CAROUSEL_INTERVAL_MS,
  HERO_CASE_STUDY,
  HERO_SLIDES,
  getNextSlideIndex,
  type HeroMicroCard,
  type MicroCardAnchorSide,
  type MicroCardIconType,
} from '@/src/data/heroSlides';
import {
  LUXURY_EASE,
  SNAPPY_SPRING,
  computeStageParallaxOffset,
  useMagneticPull,
} from '@/src/utils/motionHooks';

const SLIDE_SHORT_LABELS: Record<string, string> = {
  doctors: 'Doctors',
  dentists: 'Dentists',
  physios: 'Physios',
  csuite: 'C-Suite',
};

function renderMicroCardIcon(icon: MicroCardIconType): React.ReactNode {
  const cls = 'h-3.5 w-3.5 text-[#2563EB] shrink-0';
  switch (icon) {
    case 'funnel':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'badge':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'waveform':
      return (
        <AudioWaveform
          className="h-3.5 w-3.5 text-[#7C3AED] shrink-0"
          aria-hidden="true"
        />
      );
    case 'dental':
      return <Filter className={cls} aria-hidden="true" />;
    case 'search':
      return (
        <Search className="h-3.5 w-3.5 text-[#10B981] shrink-0" aria-hidden="true" />
      );
    case 'calendar':
      return <CalendarCheck2 className={cls} aria-hidden="true" />;
    case 'video':
      return (
        <Video className="h-3.5 w-3.5 text-[#7C3AED] shrink-0" aria-hidden="true" />
      );
    case 'star':
      return (
        <Star className="h-3.5 w-3.5 text-[#10B981] shrink-0" aria-hidden="true" />
      );
    case 'network':
      return <Network className={cls} aria-hidden="true" />;
    case 'podium':
      return (
        <Award className="h-3.5 w-3.5 text-[#7C3AED] shrink-0" aria-hidden="true" />
      );
    case 'chart':
      return (
        <LineChart
          className="h-3.5 w-3.5 text-[#10B981] shrink-0"
          aria-hidden="true"
        />
      );
    default:
      return <Layers className={cls} aria-hidden="true" />;
  }
}

const ANCHOR_POSITIONS: Record<
  MicroCardAnchorSide,
  { container: string; dotClass: string }
> = {
  'left-shoulder': {
    container: 'top-[60%] left-1 sm:-left-2 lg:-left-1 flex-row',
    dotClass: 'h-3 w-3 rounded-full bg-[#0B1220] border-2 border-white shadow-sm',
  },
  'upper-chest': {
    container: 'top-[55%] right-1 sm:-right-6 lg:-right-4 flex-row-reverse',
    dotClass: 'h-3 w-3 rounded-full bg-[#0B1220] border-2 border-white shadow-sm',
  },
  'mid-torso': {
    container: 'top-[76%] right-1 sm:-right-4 lg:-right-6 flex-row-reverse',
    dotClass: 'h-3 w-3 rounded-full bg-[#0B1220] border-2 border-white shadow-sm',
  },
};

function MicroCardPin({
  card,
  delay,
  isActive,
  isExpanded,
  onToggle,
  pinParallaxX,
  pinParallaxY,
}: {
  card: HeroMicroCard;
  delay: number;
  isActive: boolean;
  isExpanded: boolean;
  onToggle: () => void;
  pinParallaxX?: MotionValue<number>;
  pinParallaxY?: MotionValue<number>;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const pos = ANCHOR_POSITIONS[card.anchor];
  const isLeftAnchor = card.anchor === 'left-shoulder';

  return (
    <motion.div
      initial={false}
      style={
        prefersReducedMotion || !pinParallaxX || !pinParallaxY
          ? undefined
          : { x: pinParallaxX, y: pinParallaxY }
      }
      animate={
        isActive
          ? { opacity: 1, scale: 1, y: 0 }
          : prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.94, y: 10 }
      }
      transition={{
        duration: 0.52,
        ease: LUXURY_EASE,
        delay: isActive ? delay : 0,
      }}
      className={`${
        isActive ? 'pointer-events-auto' : 'pointer-events-none'
      } ${isExpanded ? 'z-40' : 'z-30'} absolute flex items-center ${pos.container}`}
    >
      {/* Interactive frosted glass micro-card button */}
      <div className="relative">
        <motion.button
          type="button"
          tabIndex={isActive ? 0 : -1}
          data-cursor="explore"
          aria-expanded={isExpanded}
          aria-label={`${card.label}${card.badgeText ? ` ${card.badgeText}` : ''} — view proof detail`}
          onClick={(event) => {
            event.stopPropagation();
            onToggle();
          }}
          whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
          transition={SNAPPY_SPRING}
          className={`flex items-center gap-2 rounded-2xl border px-3 py-2 backdrop-blur-md shadow-[0_14px_32px_-8px_rgba(11,18,32,0.16)] whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
            isExpanded
              ? 'border-[#2563EB] bg-white ring-2 ring-[#2563EB]/25'
              : 'border-white/95 bg-white/92 hover:border-[#2563EB]/45'
          }`}
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#EFF6FF]">
            {renderMicroCardIcon(card.icon)}
          </span>
          <span className="text-xs font-semibold tracking-tight text-[#0B1220]">
            {card.label}
          </span>
          {card.badgeText ? (
            <span className="rounded-md bg-[#F1F5F9] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#0B1220] tabular-nums">
              {card.badgeText}
            </span>
          ) : null}
        </motion.button>

        {/* Interactive Proof Popover */}
        <AnimatePresence>
          {isActive && isExpanded ? (
            <motion.div
              role="status"
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 6, scale: 0.95 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 4, scale: 0.96 }
              }
              transition={{ duration: 0.2, ease: LUXURY_EASE }}
              onClick={(event) => event.stopPropagation()}
              className={`absolute w-[216px] rounded-2xl border border-[#E2E8F0] bg-[#0B1220]/95 p-3 text-left text-white shadow-[0_18px_36px_-10px_rgba(11,18,32,0.48)] backdrop-blur-md ${
                isLeftAnchor
                  ? 'top-full mt-2.5 left-0'
                  : 'bottom-full mb-2.5 right-0'
              }`}
            >
              <div className="text-[11px] font-bold leading-snug text-[#60A5FA] tabular-nums">
                {card.detailMetric}
              </div>
              <p className="mt-1 text-[10.5px] leading-relaxed text-slate-200">
                {card.detailSummary}
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Fine connector line */}
      <span
        aria-hidden="true"
        className="h-px w-4 sm:w-6 bg-white/90 shadow-xs"
      />

      {/* Circular anchor dot on subject */}
      <span aria-hidden="true" className={`shrink-0 ${pos.dotClass}`} />
    </motion.div>
  );
}

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const heroRef = useRef<HTMLElement>(null);
  const ctaMagnetic = useMagneticPull<HTMLButtonElement>(6);

  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const [expandedPinId, setExpandedPinId] = useState<string | null>(null);

  // Multi-plane pointer parallax across stage (background wireframe -> portrait -> foreground pins)
  const rawStageX = useMotionValue(0);
  const rawStageY = useMotionValue(0);
  const stageX = useSpring(rawStageX, { stiffness: 150, damping: 24, mass: 0.4 });
  const stageY = useSpring(rawStageY, { stiffness: 150, damping: 24, mass: 0.4 });

  const wireframePointerX = useTransform(stageX, (v) =>
    prefersReducedMotion ? 0 : Number((-v * 0.75).toFixed(2))
  );
  const wireframePointerY = useTransform(stageY, (v) =>
    prefersReducedMotion ? 0 : Number((-v * 0.7).toFixed(2))
  );
  const portraitPointerX = useTransform(stageX, (v) =>
    prefersReducedMotion ? 0 : Number((v * 0.45).toFixed(2))
  );
  const portraitPointerY = useTransform(stageY, (v) =>
    prefersReducedMotion ? 0 : Number((v * 0.4).toFixed(2))
  );
  const pinPointerX = useTransform(stageX, (v) =>
    prefersReducedMotion ? 0 : Number((v * 0.95).toFixed(2))
  );
  const pinPointerY = useTransform(stageY, (v) =>
    prefersReducedMotion ? 0 : Number((v * 0.85).toFixed(2))
  );

  // Lenis-synchronized continuous scroll progress & damped spatial parallax
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });

  const leftColParallaxY = useTransform(
    smoothProgress,
    [0, 1],
    [0, prefersReducedMotion ? 0 : -28]
  );
  const portraitParallaxScale = useTransform(
    smoothProgress,
    [0, 1],
    [1, prefersReducedMotion ? 1 : 0.975]
  );
  const rightWireframeY = useTransform(
    smoothProgress,
    [0, 1],
    [0, prefersReducedMotion ? 0 : 38]
  );
  const rightCopyY = useTransform(
    smoothProgress,
    [0, 1],
    [0, prefersReducedMotion ? 0 : -22]
  );

  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [slideResetTick, setSlideResetTick] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isVideoOpen, setIsVideoOpen] = useState<boolean>(false);

  useEffect(() => {
    if (prefersReducedMotion || isPaused || isVideoOpen || expandedPinId !== null) {
      return;
    }
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => getNextSlideIndex(prev, HERO_SLIDES.length));
    }, HERO_CAROUSEL_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, isVideoOpen, expandedPinId, slideResetTick]);

  // Escape key closes Video Case Study modal or active proof pin popover
  useEffect(() => {
    if (!isVideoOpen && expandedPinId === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsVideoOpen(false);
        setExpandedPinId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVideoOpen, expandedPinId]);

  const handleSelectSlide = (idx: number) => {
    setSlideIndex(idx);
    setExpandedPinId(null);
    setSlideResetTick((tick) => tick + 1);
  };

  const handleStageMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const offset = computeStageParallaxOffset(event.clientX, event.clientY, rect, 10, 6);
    rawStageX.set(offset.x);
    rawStageY.set(offset.y);
  };

  const handleStageMouseLeave = () => {
    rawStageX.set(0);
    rawStageY.set(0);
  };

  const activeSlide = HERO_SLIDES[slideIndex];

  return (
    <section
      ref={heroRef}
      id="hero"
      onMouseMove={handleStageMouseMove}
      onMouseLeave={handleStageMouseLeave}
      onClick={() => {
        if (expandedPinId !== null) setExpandedPinId(null);
      }}
      className="relative overflow-x-clip bg-white pt-16 lg:pt-0 lg:h-[100vh] lg:max-h-[860px] lg:min-h-[680px]"
    >
      {/* Unified Split-Canvas Stage */}
      <div className="relative mx-auto h-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Right Panel (~49.5% width) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block lg:absolute lg:bottom-4 lg:left-[49%] lg:right-5 lg:top-4 lg:rounded-[28px] hb-hero-right-panel overflow-hidden shadow-[0_20px_50px_-20px_rgba(37,99,235,0.35)]"
        >
          <motion.div
            style={{
              x: wireframePointerX,
              y: rightWireframeY,
              translateY: wireframePointerY,
            }}
            className="absolute inset-0 h-full w-full"
          >
            <svg
              viewBox="0 0 720 760"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
              className="absolute inset-0 h-full w-full"
            >
              <g stroke="rgba(255,255,255,0.2)" strokeWidth="1">
                <line x1="250" y1="0" x2="250" y2="760" />
                <line x1="520" y1="0" x2="520" y2="760" />
                <line x1="0" y1="290" x2="720" y2="290" />
                <line x1="0" y1="530" x2="720" y2="530" />
                <rect x="470" y="55" width="210" height="210" rx="28" />
                <rect x="145" y="290" width="160" height="160" rx="26" />
                <rect x="495" y="495" width="205" height="205" rx="30" />
              </g>
              <circle cx="520" cy="290" r="3.5" fill="rgba(255,255,255,0.38)" />
              <circle cx="520" cy="530" r="3.5" fill="rgba(255,255,255,0.38)" />
              <circle cx="250" cy="290" r="3" fill="rgba(255,255,255,0.3)" />
            </svg>

            <div className="absolute left-[29%] top-[18%] h-20 w-20 rounded-[18px] bg-white/10 border border-white/20" />
            <div className="absolute right-[18%] bottom-[16%] h-28 w-28 rounded-[24px] bg-white/12 border border-white/20" />
            <div className="absolute right-[24%] top-[10%] h-20 w-20 hb-dot-matrix opacity-70" />
            <div className="absolute right-[6%] top-[46%] h-20 w-12 hb-dot-matrix opacity-70" />
          </motion.div>
        </div>

        {/* Content Grid */}
        <div className="relative z-10 grid h-full grid-cols-1 items-center gap-6 py-4 lg:grid-cols-12 lg:gap-8 lg:py-0">
          {/* LEFT COLUMN (6 columns) */}
          <motion.div
            style={{ y: leftColParallaxY }}
            className="flex h-full flex-col justify-between gap-6 py-2 lg:col-span-6 lg:pb-9 lg:pt-28 lg:pr-10"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: LUXURY_EASE }}
              className="my-auto space-y-5 lg:pb-6"
            >
              {/* Headline */}
              <h1 className="font-extrabold tracking-[-0.035em] leading-[0.98] text-[#0B1220] text-[clamp(3.35rem,5.5vw,5.15rem)]">
                <span className="sr-only">Healthcare Growth.</span>
                <span aria-hidden="true" className="block">
                  Healthcare
                </span>
                <span aria-hidden="true" className="block">
                  Gr
                  <motion.span
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.08, rotate: -6 }}
                    transition={SNAPPY_SPRING}
                    className="relative mx-[0.02em] inline-block h-[0.68em] w-[0.68em] translate-y-[0.04em] rounded-full align-baseline hb-growth-gem-o"
                  >
                    <span className="absolute left-[18%] top-[16%] h-[28%] w-[28%] rounded-full bg-white/90 blur-[0.5px]" />
                  </motion.span>
                  wth
                  <span className="ml-[0.04em] inline-block h-[0.145em] w-[0.145em] rounded-full bg-[#2563EB] align-baseline" />
                </span>
              </h1>

              {/* Subheadline */}
              <p className="max-w-[420px] text-base lg:text-[17.5px] leading-[1.45] text-[#475569]">
                100% healthcare-exclusive branding, marketing &amp; patient
                acquisition systems.
              </p>

              {/* Magnetic Primary CTA Button */}
              <div className="pt-1.5">
                <motion.button
                  ref={ctaMagnetic.ref}
                  type="button"
                  style={{ x: ctaMagnetic.x, y: ctaMagnetic.y }}
                  onMouseMove={ctaMagnetic.onMouseMove}
                  onMouseEnter={() => setIsCtaHovered(true)}
                  onMouseLeave={() => {
                    ctaMagnetic.onMouseLeave();
                    setIsCtaHovered(false);
                  }}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  transition={SNAPPY_SPRING}
                  onClick={() => scrollTo('#cta-strategy')}
                  className="inline-flex items-center gap-4 rounded-[16px] bg-gradient-to-r from-[#2563EB] to-[#3B82F6] pl-6 pr-2.5 py-2.5 text-[14.5px] font-semibold text-white shadow-[0_14px_28px_-8px_rgba(37,99,235,0.52)] hover:shadow-[0_18px_34px_-8px_rgba(37,99,235,0.65)] transition-shadow whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  <span>Book Growth Audit</span>
                  <motion.span
                    aria-hidden="true"
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { rotate: isCtaHovered ? 90 : 0 }
                    }
                    transition={SNAPPY_SPRING}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-white shadow-xs"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M8 3.5H12V8H16.5V12H12V16.5H8V12H3.5V8H8V3.5Z"
                        stroke="#2563EB"
                        strokeWidth="1.75"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.span>
                </motion.button>
              </div>
            </motion.div>

            {/* Bottom-Left Stepped Case Study Preview & Horizontal Metrics Widget */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: LUXURY_EASE }}
              className="relative w-full max-w-[440px] rounded-[20px] border border-[#E2E8F0] bg-white p-3.5 shadow-[0_14px_34px_-12px_rgba(11,18,32,0.09)] sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 440 116"
                preserveAspectRatio="none"
                className="pointer-events-none hidden sm:block h-[116px] w-full drop-shadow-[0_12px_28px_rgba(11,18,32,0.08)]"
              >
                <path
                  d="M 20 1 L 240 1 C 254 1 258 22 272 22 L 420 22 Q 439 22 439 40 L 439 97 Q 439 115 421 115 L 19 115 Q 1 115 1 97 L 1 19 Q 1 1 20 1 Z"
                  fill="#FFFFFF"
                  stroke="#E2E8F0"
                  strokeWidth="1.25"
                />
              </svg>

              <div className="flex flex-col gap-3 sm:absolute sm:inset-0 sm:flex-row sm:items-end sm:gap-3.5 sm:px-3.5 sm:pb-3 sm:pt-3">
                <div
                  data-cursor="play"
                  className="relative h-[88px] w-full shrink-0 overflow-hidden rounded-[14px] bg-[#F1F5F9] sm:h-[90px] sm:w-[92px] sm:self-center"
                >
                  <img
                    src={HERO_CASE_STUDY.thumbSrc}
                    alt={HERO_CASE_STUDY.thumbAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#0B1220]/12"
                  />
                  <motion.button
                    type="button"
                    aria-label="Play healthcare growth case study preview"
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                    transition={SNAPPY_SPRING}
                    onClick={() => setIsVideoOpen(true)}
                    className="absolute inset-0 m-auto inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/95 bg-white/88 text-[#2563EB] shadow-[0_6px_16px_rgba(11,18,32,0.22)] ring-4 ring-white/35 backdrop-blur-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <Play
                      className="h-3.5 w-3.5 fill-[#2563EB] ml-0.5"
                      aria-hidden="true"
                    />
                  </motion.button>
                </div>

                <div className="flex flex-1 flex-col justify-between sm:h-[92px]">
                  <div className="text-[11px] font-medium tracking-tight text-[#475569] sm:pl-0.5">
                    {HERO_CASE_STUDY.eyebrow}
                  </div>
                  <div className="mt-2 grid grid-cols-3 divide-x divide-[#E2E8F0] sm:mt-0 sm:pb-0.5">
                    {HERO_CASE_STUDY.metrics.map((metric, idx) => (
                      <div
                        key={metric.label}
                        className={
                          idx === 0 ? 'pr-2' : idx === 1 ? 'px-2.5' : 'pl-2.5'
                        }
                      >
                        <div className="text-base lg:text-[19px] font-extrabold tracking-tight text-[#0B1220] tabular-nums leading-none">
                          {metric.value}
                        </div>
                        <div className="mt-1 text-[9.5px] font-medium text-[#475569] whitespace-nowrap">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN OVERLAY TEXT & SPECIALTY CONTROLS */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative flex h-full min-h-[430px] flex-col justify-between rounded-[28px] p-5 hb-hero-right-panel lg:col-span-6 lg:rounded-none lg:bg-transparent lg:bg-none lg:p-0"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[28px] hb-micro-grid opacity-45 lg:hidden"
            />

            <motion.div
              style={{ y: rightCopyY }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: LUXURY_EASE }}
              className="relative z-20 flex flex-col items-start lg:ml-auto lg:mr-6 lg:mt-[30%] lg:w-[255px] lg:text-left"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.28, ease: LUXURY_EASE }}
                  className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/14 px-2.5 py-1 text-[10.5px] font-semibold tracking-wide text-white/95 backdrop-blur-md"
                >
                  <span className="font-mono text-white/80">
                    {activeSlide.indexLabel}
                  </span>
                  <span>{activeSlide.roleLabel}</span>
                </motion.div>
              </AnimatePresence>

              <h2 className="text-xl lg:text-[28px] font-bold leading-[1.14] tracking-tight text-white">
                100% Healthcare Exclusive
              </h2>
              <p className="mt-2.5 text-xs lg:text-[13.5px] leading-[1.5] text-white/90">
                Engaged patient acquisition &amp; elite branding for medical
                practices and clinical leaders.
              </p>
            </motion.div>

            {/* Mobile portrait container inside rounded card */}
            <div className="relative z-20 mx-auto mt-4 flex h-[390px] w-[290px] items-end justify-center sm:h-[430px] sm:w-[320px] lg:hidden">
              {HERO_SLIDES.map((slide, sIdx) => {
                const isActive = sIdx === slideIndex;
                return (
                  <motion.div
                    key={`${slide.id}-mobile`}
                    aria-hidden={!isActive}
                    initial={false}
                    animate={
                      isActive
                        ? { opacity: 1, y: 0, scale: 1 }
                        : prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 12, scale: 0.98 }
                    }
                    transition={{ duration: 0.72, ease: LUXURY_EASE }}
                    className={`absolute inset-0 flex h-full w-full items-end justify-center ${
                      isActive ? 'z-20' : 'z-10 pointer-events-none'
                    }`}
                  >
                    <TransparentPortrait
                      src={slide.portraitSrc}
                      alt={slide.portraitAlt}
                      className="h-full w-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(11,18,32,0.14)]"
                    />
                    {slide.microCards.map((card, idx) => (
                      <MicroCardPin
                        key={card.id}
                        card={card}
                        delay={0.08 + idx * 0.08}
                        isActive={isActive}
                        isExpanded={expandedPinId === card.id}
                        onToggle={() =>
                          setExpandedPinId((prev) =>
                            prev === card.id ? null : card.id
                          )
                        }
                      />
                    ))}
                  </motion.div>
                );
              })}
            </div>

            {/* Interactive Specialty Slide Selector Pill Bar */}
            <div
              role="tablist"
              aria-label="Select healthcare specialty showcase"
              className="relative z-30 mx-auto mt-3 flex w-fit items-center gap-1 rounded-full border border-white/35 bg-[#0B1220]/30 p-1 backdrop-blur-md shadow-[0_10px_24px_-8px_rgba(11,18,32,0.3)] lg:mx-0 lg:ml-auto lg:mr-5 lg:mb-8"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === slideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Showcase ${slide.roleLabel}`}
                    onClick={() => handleSelectSlide(idx)}
                    className={`relative overflow-hidden rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      isActive
                        ? 'bg-white text-[#0B1220] shadow-xs'
                        : 'text-white/85 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span className="relative z-10">
                      {SLIDE_SHORT_LABELS[slide.id] ?? slide.roleLabel}
                    </span>
                    {isActive && !prefersReducedMotion && !isPaused ? (
                      <motion.span
                        key={`progress-${slide.id}-${slideResetTick}`}
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: HERO_CAROUSEL_INTERVAL_MS / 1000,
                          ease: 'linear',
                        }}
                        style={{ transformOrigin: '0% 50%' }}
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#2563EB]"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* DESKTOP CENTERPIECE CUTOUT PORTRAIT */}
        <motion.div
          style={{ scale: portraitParallaxScale, transformOrigin: 'bottom center' }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="pointer-events-none hidden lg:flex lg:absolute lg:bottom-4 lg:left-[calc(51%-10px)] lg:-translate-x-1/2 lg:z-20 lg:h-[94%] lg:max-h-[820px] lg:w-[600px] xl:w-[630px] items-end justify-center"
        >
          {HERO_SLIDES.map((slide, sIdx) => {
            const isActive = sIdx === slideIndex;
            return (
              <motion.div
                key={`${slide.id}-desktop`}
                aria-hidden={!isActive}
                initial={false}
                animate={
                  isActive
                    ? { opacity: 1, y: 0, scale: 1 }
                    : prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 12, scale: 0.98 }
                }
                transition={{ duration: 0.72, ease: LUXURY_EASE }}
                className={`absolute inset-0 flex h-full w-full items-end justify-center ${
                  isActive ? 'z-20' : 'z-10 pointer-events-none'
                }`}
              >
                <motion.div
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { x: portraitPointerX, y: portraitPointerY }
                  }
                  className="h-full w-full"
                >
                  <TransparentPortrait
                    src={slide.portraitSrc}
                    alt={slide.portraitAlt}
                    className="h-full w-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(11,18,32,0.14)]"
                  />
                </motion.div>
                {slide.microCards.map((card, idx) => (
                  <MicroCardPin
                    key={card.id}
                    card={card}
                    delay={0.08 + idx * 0.08}
                    isActive={isActive}
                    isExpanded={expandedPinId === card.id}
                    onToggle={() =>
                      setExpandedPinId((prev) =>
                        prev === card.id ? null : card.id
                      )
                    }
                    pinParallaxX={pinPointerX}
                    pinParallaxY={pinPointerY}
                  />
                ))}
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Interactive Case Study Video Preview Modal */}
      <AnimatePresence>
        {isVideoOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/55 p-4 backdrop-blur-sm"
            onClick={() => setIsVideoOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={HERO_CASE_STUDY.videoTitle}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.96, y: 10 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 10 }
              }
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white shadow-2xl"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#0B1220]">
                <img
                  src={HERO_CASE_STUDY.thumbSrc}
                  alt={HERO_CASE_STUDY.thumbAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover opacity-90"
                />
                <button
                  type="button"
                  aria-label="Close case study preview"
                  onClick={() => setIsVideoOpen(false)}
                  className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0B1220] shadow-md hover:bg-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="p-6">
                <div className="font-mono text-xs font-semibold text-[#2563EB]">
                  Verified Clinical Case Study
                </div>
                <h3 className="mt-1 text-lg font-extrabold text-[#0B1220]">
                  {HERO_CASE_STUDY.videoTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {HERO_CASE_STUDY.videoSummary}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                  <div className="flex gap-5 font-mono text-xs tabular-nums">
                    {HERO_CASE_STUDY.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-bold text-[#0B1220]">{m.value}</div>
                        <div className="text-[#475569]">{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsVideoOpen(false);
                      scrollTo('#cta-strategy');
                    }}
                    className="rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
                  >
                    Book Growth Audit
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
