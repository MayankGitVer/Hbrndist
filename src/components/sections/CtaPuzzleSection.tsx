import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  Calendar,
  Check,
  Droplet,
  HeartPulse,
  Star,
  X,
} from 'lucide-react';
import {
  CTA_BOOKING_SLOTS,
  CTA_DIAGNOSTIC_COPY,
  CTA_HERO_COPY,
  DEFAULT_DIAGNOSTIC_SPECIALTY_ID,
  DEFAULT_MONTHLY_CONSULTS,
  DIAGNOSTIC_SPECIALTIES,
  MAX_MONTHLY_CONSULTS,
  MIN_MONTHLY_CONSULTS,
  calculateProjectedDiagnosticMetrics,
  getDiagnosticSpecialty,
  validateStrategyCallBooking,
  type DiagnosticSpecialtyIconId,
  type DiagnosticSpecialtyId,
  type StrategyCallBookingInput,
} from '@/src/data/ctaDiagnostic';
import { LUXURY_EASE, useMagneticPull } from '@/src/utils/motionHooks';

const ENTRANCE_EASE = [0.22, 1, 0.36, 1] as const;

const PUZZLE_SPRING = {
  type: 'spring',
  stiffness: 260,
  damping: 26,
} as const;

const MICRO_SPRING = {
  type: 'spring',
  stiffness: 320,
  damping: 24,
} as const;

function AnimatedLiftNumber({
  target,
  isInView,
  prefersReducedMotion,
}: {
  target: number;
  isInView: boolean;
  prefersReducedMotion: boolean;
}) {
  const [displayValue, setDisplayValue] = useState<number>(target);
  const previousRef = useRef<number>(target);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) {
      setDisplayValue(target);
      previousRef.current = target;
      return;
    }

    const from = previousRef.current;
    if (from === target) {
      setDisplayValue(target);
      return;
    }

    let frameId = 0;
    const durationMs = 220;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(from + (target - from) * eased);
      setDisplayValue(next);
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
        previousRef.current = target;
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frameId);
      previousRef.current = target;
    };
  }, [target, isInView, prefersReducedMotion]);

  return <span className="tabular-nums">+{displayValue}%</span>;
}

function SpecialtyOptionIcon({
  icon,
  isActive,
}: {
  icon: DiagnosticSpecialtyIconId;
  isActive: boolean;
}) {
  const colorClass = isActive ? 'text-white' : 'text-[#2563EB]';
  if (icon === 'check') {
    return <Check className={`h-4 w-4 shrink-0 ${colorClass}`} strokeWidth={2.5} aria-hidden="true" />;
  }
  if (icon === 'droplet') {
    return <Droplet className={`h-4 w-4 shrink-0 ${colorClass}`} strokeWidth={2.1} aria-hidden="true" />;
  }
  return <HeartPulse className={`h-4 w-4 shrink-0 ${colorClass}`} strokeWidth={2.1} aria-hidden="true" />;
}

function EcgPulseHeaderIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-7 w-7 shrink-0 text-[#2563EB]"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="25"
        height="25"
        rx="7.5"
        fill="#EFF6FF"
        stroke="rgba(37, 99, 235, 0.22)"
        strokeWidth="1.2"
      />
      <path
        d="M5.5 14.5H9.2L11.4 8.8L14.6 19.2L17.2 12.2L19 14.5H22.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Left Conversion Hero SVG Silhouette (`viewBox="0 0 760 540"`).
 * Recessed concave puzzle notch on middle-right (`x=700..760, y=212..328`) with 20px rounded fillet transitions.
 */
function ConversionHeroBackdropSvg() {
  const cardPath =
    'M 28 0 L 732 0 Q 760 0 760 28 L 760 192 Q 760 212 740 212 L 720 212 Q 700 212 700 232 L 700 308 Q 700 328 720 328 L 740 328 Q 760 328 760 348 L 760 512 Q 760 540 732 540 L 28 540 Q 0 540 0 512 L 0 28 Q 0 0 28 0 Z';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 760 540"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block overflow-visible"
    >
      <defs>
        <linearGradient
          id="ctaCobaltGrad"
          x1="0"
          y1="0"
          x2="760"
          y2="540"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="56%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#4F8DFD" />
        </linearGradient>
        <filter id="ctaBlueShadow" x="-10%" y="-12%" width="120%" height="128%">
          <feDropShadow
            dx="0"
            dy="18"
            stdDeviation="16"
            floodColor="#1D4ED8"
            floodOpacity="0.28"
          />
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="6"
            floodColor="#0B1220"
            floodOpacity="0.1"
          />
        </filter>
        <clipPath id="ctaCobaltClip">
          <path d={cardPath} />
        </clipPath>
      </defs>

      <g filter="url(#ctaBlueShadow)">
        <g clipPath="url(#ctaCobaltClip)">
          <rect x="0" y="0" width="760" height="540" fill="url(#ctaCobaltGrad)" />

          {/* Top-right translucent overlapping squircles + faint 1px architectural lines */}
          <rect
            x="644"
            y="-18"
            width="134"
            height="134"
            rx="28"
            fill="rgba(255,255,255,0.10)"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
          />
          <rect
            x="576"
            y="42"
            width="92"
            height="92"
            rx="22"
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
          <line x1="590" y1="0" x2="590" y2="176" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="590" y1="112" x2="760" y2="112" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />

          {/* Bottom-right translucent overlapping squircles + faint 1px architectural lines */}
          <rect
            x="618"
            y="386"
            width="160"
            height="160"
            rx="32"
            fill="rgba(255,255,255,0.10)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
          <rect
            x="558"
            y="446"
            width="84"
            height="84"
            rx="20"
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
          <line x1="600" y1="364" x2="600" y2="540" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="600" y1="428" x2="760" y2="428" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        </g>

        <path
          d={cardPath}
          fill="transparent"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="1.25"
        />
      </g>
    </svg>
  );
}

/**
 * Right Diagnostic Card SVG Silhouette (`viewBox="0 0 540 540"`).
 * Smooth protruding rounded puzzle tab on middle-left (`x=-62..0, y=228..312`, 20px rounded corners)
 * nesting directly inside the Left Cobalt Blue notch with a uniform ~16px gap.
 */
function DiagnosticCardBackdropSvg() {
  const cardPath =
    'M 28 0 L 512 0 Q 540 0 540 28 L 540 512 Q 540 540 512 540 L 28 540 Q 0 540 0 512 L 0 332 Q 0 312 -20 312 L -42 312 Q -62 312 -62 292 L -62 248 Q -62 228 -42 228 L -20 228 Q 0 228 0 208 L 0 28 Q 0 0 28 0 Z';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 540 540"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block overflow-visible"
    >
      <defs>
        <filter id="ctaWhiteShadow" x="-18%" y="-12%" width="132%" height="128%">
          <feDropShadow
            dx="0"
            dy="18"
            stdDeviation="16"
            floodColor="#0B1220"
            floodOpacity="0.08"
          />
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="5"
            floodColor="#0B1220"
            floodOpacity="0.04"
          />
        </filter>
      </defs>

      <g filter="url(#ctaWhiteShadow)">
        <path
          d={cardPath}
          fill="#FFFFFF"
          stroke="#E2E8F0"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}

export function CtaPuzzleSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isInView = useInView(sectionRef, { once: true, amount: 'some' });
  const ctaMagnetic = useMagneticPull<HTMLButtonElement>(6);

  const [selectedId, setSelectedId] = useState<DiagnosticSpecialtyId>(
    DEFAULT_DIAGNOSTIC_SPECIALTY_ID
  );
  const [monthlyConsults, setMonthlyConsults] = useState<number>(
    DEFAULT_MONTHLY_CONSULTS
  );
  const [ctaHovered, setCtaHovered] = useState(false);

  // Interactive Strategy Call Slide-Over Drawer state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingValues, setBookingValues] = useState<StrategyCallBookingInput>({
    specialty: getDiagnosticSpecialty(DEFAULT_DIAGNOSTIC_SPECIALTY_ID).label,
    slot: CTA_BOOKING_SLOTS[0],
    fullName: '',
    email: '',
    practiceName: '',
  });
  const [bookingErrors, setBookingErrors] = useState<
    Partial<Record<keyof StrategyCallBookingInput, string>>
  >({});
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const selectedSpecialty = getDiagnosticSpecialty(selectedId);
  const projection = calculateProjectedDiagnosticMetrics(
    selectedSpecialty,
    monthlyConsults
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-12, 12]
  );

  useEffect(() => {
    setBookingValues((prev) => ({
      ...prev,
      specialty: selectedSpecialty.label,
    }));
  }, [selectedSpecialty.label]);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  const handleOpenBookingModal = () => {
    setBookingConfirmed(false);
    setBookingErrors({});
    setIsModalOpen(true);
  };

  const handleSubmitBooking = (event: React.FormEvent) => {
    event.preventDefault();
    const result = validateStrategyCallBooking(bookingValues);
    if (!result.valid) {
      setBookingErrors(result.errors);
      return;
    }
    setBookingErrors({});
    setBookingConfirmed(true);
  };

  return (
    <section
      ref={sectionRef}
      id="cta-strategy"
      aria-label="Clinical Strategy Call and Authority Diagnostic"
      className="relative overflow-hidden bg-[#FFFFFF]"
    >
      {/* Ambient Background Layer: Low-opacity Cobalt squircles + faint geometric curves (ZERO gridlines) */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgParallaxY }}
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
      >
        <svg
          viewBox="0 0 1440 720"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="hb-s6-bg-aura" cx="46%" cy="50%" r="54%">
              <stop offset="0%" stopColor="rgba(37, 99, 235, 0.045)" />
              <stop offset="100%" stopColor="rgba(37, 99, 235, 0)" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="1440" height="720" fill="url(#hb-s6-bg-aura)" />

          {/* Floating rounded-corner squircles in Cobalt Blue at 3%–6% opacity */}
          <rect
            x="42"
            y="84"
            width="108"
            height="108"
            rx="28"
            fill="rgba(37, 99, 235, 0.04)"
          />
          <rect
            x="114"
            y="148"
            width="64"
            height="64"
            rx="18"
            fill="none"
            stroke="rgba(37, 99, 235, 0.085)"
            strokeWidth="1.2"
          />
          <rect
            x="1276"
            y="72"
            width="116"
            height="116"
            rx="30"
            fill="rgba(37, 99, 235, 0.035)"
          />
          <rect
            x="1222"
            y="538"
            width="94"
            height="94"
            rx="24"
            fill="none"
            stroke="rgba(37, 99, 235, 0.08)"
            strokeWidth="1.2"
          />

          {/* Faint geometric curved outlines */}
          <circle
            cx="1348"
            cy="356"
            r="196"
            fill="none"
            stroke="rgba(37, 99, 235, 0.06)"
            strokeWidth="1.2"
          />
          <circle
            cx="94"
            cy="584"
            r="156"
            fill="none"
            stroke="rgba(37, 99, 235, 0.055)"
            strokeWidth="1.2"
          />
        </svg>
      </motion.div>

      <div className="relative z-10 mx-auto flex max-w-[1360px] items-center px-6 py-16 md:px-10 lg:min-h-[680px] lg:py-20">
        <div className="relative grid w-full grid-cols-1 gap-5 lg:min-h-[540px] lg:grid-cols-12">
          {/* ==================== LEFT CARD (7-COL): CONVERSION HERO ==================== */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={PUZZLE_SPRING}
            className="relative flex flex-col justify-center rounded-[28px] bg-gradient-to-br from-[#2563EB] via-[#3B82F6] to-[#4F8DFD] p-8 shadow-[0_22px_45px_-14px_rgba(37,99,235,0.36)] md:p-12 lg:col-span-7 lg:rounded-none lg:bg-transparent lg:bg-none lg:p-14 lg:pr-20 lg:shadow-none"
          >
            <ConversionHeroBackdropSvg />

            <div className="relative z-10 max-w-xl">
              {/* 1. Top Frosted Pill Badge */}
              <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-xs font-bold tracking-wider text-white uppercase backdrop-blur-md">
                <Star className="h-3.5 w-3.5 fill-white text-white" aria-hidden="true" />
                <span>{CTA_HERO_COPY.badge}</span>
              </div>

              {/* 2. Display Headline */}
              <h2 className="mb-5 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-white md:text-5xl">
                {CTA_HERO_COPY.headline}
              </h2>

              {/* 3. Value Subline */}
              <p className="mb-8 text-base leading-relaxed text-white/90 md:text-lg">
                {CTA_HERO_COPY.subline}
              </p>

              {/* 4. Primary Magnetic CTA Button */}
              <motion.button
                ref={ctaMagnetic.ref}
                type="button"
                style={{ x: ctaMagnetic.x, y: ctaMagnetic.y }}
                onClick={handleOpenBookingModal}
                onMouseMove={ctaMagnetic.onMouseMove}
                onMouseEnter={() => setCtaHovered(true)}
                onMouseLeave={() => {
                  ctaMagnetic.onMouseLeave();
                  setCtaHovered(false);
                }}
                whileHover={
                  prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }
                }
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                transition={MICRO_SPRING}
                className="inline-flex w-fit cursor-pointer items-center gap-3 rounded-[14px] bg-white px-7 py-4 text-base font-bold text-[#0B1220] shadow-[0_14px_30px_-8px_rgba(11,18,32,0.28)] transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{CTA_HERO_COPY.ctaLabel}</span>
                <motion.span
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { x: ctaHovered ? 4 : 0 }
                  }
                  transition={MICRO_SPRING}
                  className="inline-flex items-center"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                </motion.span>
              </motion.button>

              {/* 5. Bottom Reassurance Line */}
              <div className="mt-5 flex items-center gap-2 text-xs font-medium text-white/85 md:text-sm">
                <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/20">
                  <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} aria-hidden="true" />
                </span>
                <span>{CTA_HERO_COPY.reassurance}</span>
              </div>
            </div>
          </motion.div>

          {/* ==================== RIGHT CARD (5-COL): CLINICAL AUTHORITY DIAGNOSTIC ==================== */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={PUZZLE_SPRING}
            className="relative z-10 flex flex-col justify-between rounded-[28px] border border-[#E2E8F0] bg-white p-8 shadow-[0_20px_44px_-14px_rgba(11,18,32,0.08)] md:p-10 lg:col-span-5 lg:rounded-none lg:border-0 lg:bg-transparent lg:shadow-none"
          >
            <DiagnosticCardBackdropSvg />

            <div className="relative z-10 flex h-full flex-col justify-between">
              {/* 1. Diagnostic Header */}
              <div className="mb-3.5 flex items-center gap-3">
                <EcgPulseHeaderIcon />
                <div>
                  <h3 className="text-lg font-extrabold leading-tight text-[#0B1220] md:text-xl">
                    {CTA_DIAGNOSTIC_COPY.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 md:text-sm">
                    {CTA_DIAGNOSTIC_COPY.subtitle}
                  </p>
                </div>
              </div>

              {/* 2. Interactive Specialty Selector Pills */}
              <div
                role="radiogroup"
                aria-label="Select medical specialty for organic growth projection"
                className="flex flex-col gap-2"
              >
                {DIAGNOSTIC_SPECIALTIES.map((specialty) => {
                  const isActive = specialty.id === selectedId;
                  return (
                    <button
                      key={specialty.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => setSelectedId(specialty.id)}
                      className={`relative flex cursor-pointer items-center gap-3 rounded-[12px] border px-4 py-2.5 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                        isActive
                          ? 'border-[#2563EB] text-white shadow-sm'
                          : 'border-slate-200 bg-[#F8FAFC] text-[#0B1220] hover:bg-slate-100'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={
                            prefersReducedMotion ? undefined : 'activeSpecialtyPill'
                          }
                          transition={MICRO_SPRING}
                          className="absolute inset-0 rounded-[11px] bg-[#2563EB] shadow-sm"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-3">
                        <SpecialtyOptionIcon
                          icon={specialty.icon}
                          isActive={isActive}
                        />
                        <span>{specialty.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 2b. Interactive Monthly Consult Volume Slider */}
              <div className="mt-3 rounded-xl border border-slate-200/90 bg-[#F8FAFC] px-3.5 py-2.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <label
                    htmlFor="diagnostic-consults-slider"
                    className="font-semibold text-[#0B1220]"
                  >
                    Monthly Consults
                  </label>
                  <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums">
                    <span className="font-bold text-[#0B1220]">
                      {projection.monthlyConsults}/mo
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="font-bold text-[#2563EB]">
                      +{projection.addedMonthlyConsults} projected
                    </span>
                  </div>
                </div>
                <input
                  id="diagnostic-consults-slider"
                  type="range"
                  min={MIN_MONTHLY_CONSULTS}
                  max={MAX_MONTHLY_CONSULTS}
                  step={5}
                  value={monthlyConsults}
                  onChange={(event) =>
                    setMonthlyConsults(Number(event.target.value))
                  }
                  aria-label="Current monthly patient consults"
                  className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-[#2563EB]"
                />
              </div>

              {/* 3. Live Projected Trajectory Arc Gauge */}
              <div className="flex flex-col items-center justify-center pt-3 pb-2">
                <div className="relative flex w-[200px] flex-col items-center">
                  <svg
                    viewBox="0 0 220 145"
                    className="h-auto w-[200px] overflow-visible"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient
                        id="ctaGaugeGrad"
                        x1="44"
                        y1="108"
                        x2="178"
                        y2="20"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#2563EB" />
                        <stop offset="55%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#38BDF8" />
                      </linearGradient>
                      <linearGradient
                        id="ctaSparkGrad"
                        x1="72"
                        y1="120"
                        x2="150"
                        y2="95"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#2563EB" />
                        <stop offset="100%" stopColor="#38BDF8" />
                      </linearGradient>
                      <filter
                        id="ctaGaugeGlow"
                        x="-20%"
                        y="-20%"
                        width="140%"
                        height="140%"
                      >
                        <feDropShadow
                          dx="0"
                          dy="2"
                          stdDeviation="3.5"
                          floodColor="#38BDF8"
                          floodOpacity="0.38"
                        />
                      </filter>
                    </defs>

                    {/* Background Track Arc */}
                    <path
                      d="M 52.8 109 A 66 66 0 1 1 167.2 109"
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="10"
                      strokeLinecap="round"
                    />

                    {/* Glowing Cobalt-to-Cyan Progress Arc */}
                    <motion.path
                      d="M 52.8 109 A 66 66 0 1 1 167.2 109"
                      fill="none"
                      stroke="url(#ctaGaugeGrad)"
                      strokeWidth="10"
                      strokeLinecap="round"
                      filter="url(#ctaGaugeGlow)"
                      initial={
                        prefersReducedMotion
                          ? { pathLength: projection.adjustedArcPathLength }
                          : { pathLength: 0 }
                      }
                      animate={{
                        pathLength: isInView
                          ? projection.adjustedArcPathLength
                          : 0,
                      }}
                      transition={{ duration: 0.6, ease: ENTRANCE_EASE }}
                    />

                    {/* Miniature Cobalt-to-Cyan Upward Sparkline Wave with Arrowhead */}
                    <motion.path
                      key={`spark-${selectedSpecialty.id}`}
                      d={selectedSpecialty.sparklinePath}
                      fill="none"
                      stroke="url(#ctaSparkGrad)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      initial={
                        prefersReducedMotion
                          ? { pathLength: 1, opacity: 1 }
                          : { pathLength: 0, opacity: 0.4 }
                      }
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.55, ease: ENTRANCE_EASE }}
                    />
                    <motion.polygon
                      key={`arrow-${selectedSpecialty.id}`}
                      points={selectedSpecialty.arrowPoints}
                      fill="#38BDF8"
                      initial={
                        prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }
                      }
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.25, delay: 0.28 }}
                    />
                  </svg>

                  {/* Centered KPI Readout inside the arc */}
                  <div className="pointer-events-none absolute inset-x-0 top-[28px] flex flex-col items-center text-center">
                    <div className="text-[30px] font-extrabold leading-none tracking-tight text-[#0B1220]">
                      <AnimatedLiftNumber
                        target={projection.adjustedLiftPercent}
                        isInView={isInView}
                        prefersReducedMotion={prefersReducedMotion}
                      />
                    </div>
                    <div className="mt-1 text-[11px] font-semibold text-slate-500">
                      {CTA_DIAGNOSTIC_COPY.metricLabel}
                    </div>
                  </div>

                  {/* Base Caption */}
                  <div className="-mt-2 text-xs font-semibold text-slate-500">
                    {CTA_DIAGNOSTIC_COPY.gaugeCaption}
                  </div>
                </div>

                {/* Live Specialty Blueprint Focus Readout */}
                <AnimatePresence mode="wait">
                  <motion.p
                    key={selectedSpecialty.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: LUXURY_EASE }}
                    className="mt-1.5 max-w-[300px] text-center text-[11px] font-medium leading-snug text-slate-500"
                  >
                    {selectedSpecialty.blueprintFocus}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* 4. Scarcity & Availability Status Pill */}
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-1.5 text-xs font-semibold text-slate-600">
                <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                  {!prefersReducedMotion && (
                    <motion.span
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.8, 0, 0.8],
                      }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="absolute inset-0 rounded-full bg-emerald-500"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>{CTA_DIAGNOSTIC_COPY.availabilityLabel}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Interactive Strategy Call Slide-Over Audit Drawer */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex justify-end bg-[#0B1220]/50 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cta-booking-modal-title"
              initial={prefersReducedMotion ? false : { x: '100%' }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? undefined : { x: '100%' }}
              transition={PUZZLE_SPRING}
              onClick={(event) => event.stopPropagation()}
              className="relative flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-slate-200 bg-white p-6 shadow-2xl md:p-8"
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close strategy call dialog"
                className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              {bookingConfirmed ? (
                <div className="my-auto space-y-5 py-2">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
                    <Check className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
                  </div>
                  <div>
                    <h3
                      id="cta-booking-modal-title"
                      className="text-2xl font-extrabold tracking-tight text-[#0B1220]"
                    >
                      Strategy Call Reserved
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      We prepared your{' '}
                      <span className="font-semibold text-[#0B1220]">
                        {bookingValues.specialty}
                      </span>{' '}
                      clinical growth blueprint for{' '}
                      <span className="font-semibold text-[#0B1220]">
                        {bookingValues.practiceName}
                      </span>
                      .
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-xs text-slate-600 space-y-1.5">
                    <div>
                      <span className="font-semibold text-[#0B1220]">Session:</span>{' '}
                      30-min 1:1 Clinical Growth Review ({bookingValues.slot})
                    </div>
                    <div className="tabular-nums">
                      <span className="font-semibold text-[#0B1220]">Diagnostic Baseline:</span>{' '}
                      {projection.monthlyConsults}/mo → +{projection.addedMonthlyConsults} projected (+{projection.adjustedLiftPercent}%)
                    </div>
                    <div>
                      <span className="font-semibold text-[#0B1220]">Confirmation sent to:</span>{' '}
                      {bookingValues.email}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="cursor-pointer rounded-[12px] bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitBooking} noValidate className="my-auto space-y-4">
                  <div className="pr-8">
                    <div className="font-mono text-xs font-bold tracking-wider text-[#2563EB] uppercase tabular-nums">
                      {selectedSpecialty.label} · +{projection.adjustedLiftPercent}% Lift · +{projection.addedMonthlyConsults}/mo
                    </div>
                    <h3
                      id="cta-booking-modal-title"
                      className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0B1220]"
                    >
                      Book Your 1:1 Strategy Call
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {selectedSpecialty.blueprintFocus}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3 text-center">
                    <div>
                      <div className="font-mono text-sm font-extrabold text-[#0B1220] tabular-nums">
                        {projection.monthlyConsults}/mo
                      </div>
                      <div className="text-[10px] text-slate-500">Current</div>
                    </div>
                    <div className="border-x border-slate-200">
                      <div className="font-mono text-sm font-extrabold text-[#2563EB] tabular-nums">
                        +{projection.addedMonthlyConsults}
                      </div>
                      <div className="text-[10px] text-slate-500">Added/mo</div>
                    </div>
                    <div>
                      <div className="font-mono text-sm font-extrabold text-[#0B1220] tabular-nums">
                        +{projection.adjustedLiftPercent}%
                      </div>
                      <div className="text-[10px] text-slate-500">Est. Lift</div>
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#0B1220]">
                      <Calendar className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                      <span>Select a 30-Minute Review Slot</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {CTA_BOOKING_SLOTS.map((slot) => {
                        const active = bookingValues.slot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() =>
                              setBookingValues((prev) => ({ ...prev, slot }))
                            }
                            className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                              active
                                ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]'
                                : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cta-full-name"
                        className="mb-1 block text-xs font-semibold text-[#0B1220]"
                      >
                        Full Name
                      </label>
                      <input
                        id="cta-full-name"
                        type="text"
                        placeholder="Dr. Elena Rostova"
                        value={bookingValues.fullName}
                        onChange={(event) => {
                          setBookingValues((prev) => ({
                            ...prev,
                            fullName: event.target.value,
                          }));
                          setBookingErrors((prev) => ({
                            ...prev,
                            fullName: undefined,
                          }));
                        }}
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      />
                      {bookingErrors.fullName && (
                        <p className="mt-1 text-[11px] font-medium text-red-600">
                          {bookingErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cta-work-email"
                        className="mb-1 block text-xs font-semibold text-[#0B1220]"
                      >
                        Work Email
                      </label>
                      <input
                        id="cta-work-email"
                        type="email"
                        placeholder="doctor@clinic.com"
                        value={bookingValues.email}
                        onChange={(event) => {
                          setBookingValues((prev) => ({
                            ...prev,
                            email: event.target.value,
                          }));
                          setBookingErrors((prev) => ({
                            ...prev,
                            email: undefined,
                          }));
                        }}
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      />
                      {bookingErrors.email && (
                        <p className="mt-1 text-[11px] font-medium text-red-600">
                          {bookingErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cta-practice-name"
                      className="mb-1 block text-xs font-semibold text-[#0B1220]"
                    >
                      Practice or Clinic Name
                    </label>
                    <input
                      id="cta-practice-name"
                      type="text"
                      placeholder="Apex Spine & Joint Institute"
                      value={bookingValues.practiceName}
                      onChange={(event) => {
                        setBookingValues((prev) => ({
                          ...prev,
                          practiceName: event.target.value,
                        }));
                        setBookingErrors((prev) => ({
                          ...prev,
                          practiceName: undefined,
                        }));
                      }}
                      className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                    {bookingErrors.practiceName && (
                      <p className="mt-1 text-[11px] font-medium text-red-600">
                        {bookingErrors.practiceName}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-[12px] bg-[#2563EB] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
                    >
                      <span>Confirm 1:1 Review</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
