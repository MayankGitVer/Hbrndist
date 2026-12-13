import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type PanInfo,
} from 'motion/react';
import { CalendarCheck, ChevronLeft, ChevronRight, UserPlus } from 'lucide-react';
import { TransparentPortrait } from '@/src/components/ui/TransparentPortrait';
import {
  TRUSTED_CLINICIANS_HEADER,
  TRUSTED_CLINICIANS_PROFILES,
  getAdjacentClinicianIndex,
  type ClinicianMetricIconId,
} from '@/src/data/trustedClinicians';
import { LUXURY_EASE, SNAPPY_SPRING } from '@/src/utils/motionHooks';

const METRIC_SPRING = {
  type: 'spring',
  stiffness: 280,
  damping: 26,
} as const;

const AUTO_ADVANCE_MS = 6500;

const STAGE_SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction * 28,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.32, ease: LUXURY_EASE },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: -direction * 20,
    transition: { duration: 0.2, ease: LUXURY_EASE },
  }),
};

function MetricBadgeIcon({ icon }: { icon: ClinicianMetricIconId }) {
  if (icon === 'calendar-check') {
    return (
      <CalendarCheck
        className="h-5 w-5 text-[#2563EB]"
        strokeWidth={2.1}
        aria-hidden="true"
      />
    );
  }
  if (icon === 'user-plus') {
    return (
      <UserPlus
        className="h-5 w-5 text-[#2563EB]"
        strokeWidth={2.1}
        aria-hidden="true"
      />
    );
  }
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2563EB"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="4.5" width="19" height="15" rx="3.5" />
      <polygon points="10,9 15.5,12 10,15" fill="#2563EB" stroke="none" />
      <path d="M16.5 7.5L19.5 4.5" />
    </svg>
  );
}

function CobaltQuoteIcon() {
  return (
    <svg
      viewBox="0 0 44 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mb-4 h-11 w-11 text-[#2563EB]"
      aria-hidden="true"
    >
      <path
        d="M17.2 4.5C9.6 7.8 5.2 14.3 5.2 22.8C5.2 28.4 8.8 32.2 13.7 32.2C17.8 32.2 20.6 29.2 20.6 25.1C20.6 21.1 17.8 18.4 13.9 18.4C12.7 18.4 11.7 18.7 11 19.1C11.7 14.3 14.7 10.6 19.2 8.2L17.2 4.5ZM38.2 4.5C30.6 7.8 26.2 14.3 26.2 22.8C26.2 28.4 29.8 32.2 34.7 32.2C38.8 32.2 41.6 29.2 41.6 25.1C41.6 21.1 38.8 18.4 34.9 18.4C33.7 18.4 32.7 18.7 32 19.1C32.7 14.3 35.7 10.6 40.2 8.2L38.2 4.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ClinicianPetalBackdropSvg() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMax meet"
      className="h-full w-full overflow-visible"
    >
      <defs>
        <linearGradient
          id="hb-s5-petal-deep"
          x1="80"
          y1="70"
          x2="360"
          y2="440"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
        <linearGradient
          id="hb-s5-petal-mid"
          x1="40"
          y1="120"
          x2="380"
          y2="420"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>
        <linearGradient
          id="hb-s5-petal-soft"
          x1="120"
          y1="40"
          x2="400"
          y2="380"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#93C5FD" />
        </linearGradient>
      </defs>

      <g transform="rotate(-14 218 258)">
        <rect
          x="52"
          y="78"
          width="318"
          height="334"
          rx="68"
          fill="url(#hb-s5-petal-soft)"
          opacity="0.18"
        />
      </g>

      <g transform="rotate(11 224 274)">
        <rect
          x="68"
          y="102"
          width="304"
          height="326"
          rx="64"
          fill="url(#hb-s5-petal-mid)"
          opacity="0.35"
        />
      </g>

      <g transform="rotate(-3 214 306)">
        <rect
          x="74"
          y="130"
          width="284"
          height="350"
          rx="62"
          fill="url(#hb-s5-petal-deep)"
          opacity="0.85"
        />
      </g>

      <g transform="translate(306 144)">
        <rect
          x="16"
          y="0"
          width="16"
          height="48"
          rx="5"
          fill="rgba(255,255,255,0.28)"
        />
        <rect
          x="0"
          y="16"
          width="48"
          height="16"
          rx="5"
          fill="rgba(255,255,255,0.28)"
        />
      </g>

      <rect
        x="38"
        y="314"
        width="64"
        height="64"
        rx="18"
        fill="rgba(255,255,255,0.16)"
      />
    </svg>
  );
}

export function TrustedCliniciansSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isHovered, setIsHovered] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-12, 12]
  );

  const handleSelectSlide = useCallback(
    (nextIndex: number) => {
      setDirection(nextIndex >= activeIndex ? 1 : -1);
      setActiveIndex(nextIndex);
      setInteractionTick((tick) => tick + 1);
    },
    [activeIndex]
  );

  const handleStep = useCallback((delta: number) => {
    setDirection(delta >= 0 ? 1 : -1);
    setActiveIndex((prev) => getAdjacentClinicianIndex(prev, delta));
    setInteractionTick((tick) => tick + 1);
  }, []);

  // Auto-roll every 6500ms, pausing on hover and resetting cleanly after manual interaction
  useEffect(() => {
    if (isHovered || prefersReducedMotion) return;
    const intervalId = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => getAdjacentClinicianIndex(prev, 1));
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(intervalId);
  }, [isHovered, prefersReducedMotion, interactionTick]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      handleStep(1);
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      handleStep(-1);
    }
  };

  const activeProfile = TRUSTED_CLINICIANS_PROFILES[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="trusted-clinicians"
      aria-label="Trusted by Leading Clinicians"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          handleStep(1);
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          handleStep(-1);
        }
      }}
      className="relative overflow-hidden bg-[#FFFFFF]"
    >
      {/* Ambient Background Layer */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgParallaxY }}
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
      >
        <svg
          viewBox="0 0 1440 780"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="hb-s5-bg-aura" cx="68%" cy="56%" r="52%">
              <stop offset="0%" stopColor="rgba(37, 99, 235, 0.045)" />
              <stop offset="100%" stopColor="rgba(37, 99, 235, 0)" />
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="1440" height="780" fill="url(#hb-s5-bg-aura)" />
          <rect
            x="48"
            y="148"
            width="92"
            height="92"
            rx="24"
            fill="rgba(37, 99, 235, 0.035)"
          />
          <rect
            x="108"
            y="196"
            width="54"
            height="54"
            rx="14"
            fill="none"
            stroke="rgba(37, 99, 235, 0.09)"
            strokeWidth="1.2"
          />
          <rect
            x="712"
            y="72"
            width="68"
            height="68"
            rx="18"
            fill="rgba(37, 99, 235, 0.03)"
          />
          <rect
            x="1264"
            y="124"
            width="118"
            height="118"
            rx="30"
            fill="none"
            stroke="rgba(37, 99, 235, 0.08)"
            strokeWidth="1.2"
          />
          <circle
            cx="1324"
            cy="520"
            r="168"
            fill="none"
            stroke="rgba(37, 99, 235, 0.07)"
            strokeWidth="1.2"
          />
          <circle
            cx="112"
            cy="648"
            r="134"
            fill="none"
            stroke="rgba(37, 99, 235, 0.06)"
            strokeWidth="1.1"
          />
        </svg>
      </motion.div>

      <div className="relative z-10 mx-auto flex max-w-[1360px] flex-col justify-between px-6 pt-14 pb-0 md:px-10 lg:min-h-[760px] lg:pt-16">
        {/* Header & Top-Right Carousel Controls */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.025em] text-[#0B1220] md:text-4xl">
              {TRUSTED_CLINICIANS_HEADER.headline}
            </h2>
            <p className="mt-2 text-sm text-slate-500 md:text-base">
              {TRUSTED_CLINICIANS_HEADER.subline}
            </p>
          </div>

          <div
            className="flex items-center gap-3 self-start md:self-auto"
            role="group"
            aria-label="Clinician spotlight carousel controls"
          >
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
              transition={SNAPPY_SPRING}
              onClick={() => handleStep(-1)}
              aria-label="Previous clinician"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white text-slate-600 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </motion.button>

            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Select clinician testimonial"
            >
              {TRUSTED_CLINICIANS_PROFILES.map((profile, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View spotlight for ${profile.name}`}
                    onClick={() => handleSelectSlide(idx)}
                    className={`relative h-2 cursor-pointer overflow-hidden rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                      isActive
                        ? 'w-9 bg-slate-200'
                        : 'w-4 bg-slate-200 hover:bg-slate-300'
                    }`}
                  >
                    {isActive ? (
                      prefersReducedMotion || isHovered ? (
                        <span className="absolute inset-0 rounded-full bg-[#2563EB]" />
                      ) : (
                        <motion.span
                          key={`pill-${activeIndex}-${interactionTick}`}
                          aria-hidden="true"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: AUTO_ADVANCE_MS / 1000,
                            ease: 'linear',
                          }}
                          style={{ transformOrigin: '0% 50%' }}
                          className="absolute inset-0 rounded-full bg-[#2563EB]"
                        />
                      )
                    ) : null}
                  </button>
                );
              })}
            </div>

            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
              transition={SNAPPY_SPRING}
              onClick={() => handleStep(1)}
              aria-label="Next clinician"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white text-slate-600 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          </div>
        </motion.div>

        {/* Single-Spotlight 3-Zone Directional Carousel Stage */}
        <motion.div
          drag={prefersReducedMotion ? false : 'x'}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.14}
          onDragEnd={handleDragEnd}
          className="flex flex-1 flex-col justify-end"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeProfile.id}
              custom={direction}
              variants={prefersReducedMotion ? undefined : STAGE_SLIDE_VARIANTS}
              initial={prefersReducedMotion ? false : 'enter'}
              animate="center"
              exit={prefersReducedMotion ? undefined : 'exit'}
              className="grid w-full flex-1 grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10"
            >
              {/* ZONE 1 (LEFT): 3 Stacked Architectural Cobalt Blue Metric Squircle Cards */}
              <motion.div
                initial={prefersReducedMotion ? false : 'hidden'}
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.06,
                    },
                  },
                }}
                className="flex flex-col gap-4 lg:col-span-4 lg:self-center lg:pb-12"
              >
                {activeProfile.metrics.map((metric) => (
                  <motion.div
                    key={metric.id}
                    variants={{
                      hidden: { opacity: 0, x: direction * -16 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: METRIC_SPRING,
                      },
                    }}
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : { x: 4, scale: 1.015 }
                    }
                    transition={METRIC_SPRING}
                    className="flex items-center gap-4 rounded-[20px] bg-gradient-to-r from-[#2563EB] to-[#3B82F6] px-5 py-4 shadow-[0_12px_28px_-8px_rgba(37,99,235,0.35)]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-white/95 text-[#2563EB] shadow-xs">
                      <MetricBadgeIcon icon={metric.icon} />
                    </div>
                    <span className="text-base font-bold tracking-tight text-white tabular-nums md:text-[17px]">
                      {metric.label}
                    </span>
                  </motion.div>
                ))}
              </motion.div>

              {/* ZONE 2 (CENTER): Open-Canvas Quote & Clinician Identity */}
              <div className="flex flex-col justify-center py-4 lg:col-span-4 lg:self-center lg:pb-12">
                <CobaltQuoteIcon />

                {/* 5 Cobalt Blue Rating Stars */}
                <div
                  className="mb-5 flex items-center gap-1.5"
                  aria-label="5 out of 5 star clinician rating"
                >
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <motion.svg
                      key={starIdx}
                      width="18"
                      height="18"
                      viewBox="0 0 20 20"
                      fill="#2563EB"
                      initial={
                        prefersReducedMotion
                          ? { scale: 1, opacity: 1 }
                          : { scale: 0.78, opacity: 0 }
                      }
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        duration: 0.24,
                        delay: prefersReducedMotion ? 0 : 0.05 + starIdx * 0.045,
                        ease: LUXURY_EASE,
                      }}
                      aria-hidden="true"
                    >
                      <path d="M10 1.5L12.56 6.69L18.29 7.52L14.15 11.56L15.12 17.27L10 14.57L4.88 17.27L5.85 11.56L1.71 7.52L7.44 6.69L10 1.5Z" />
                    </motion.svg>
                  ))}
                </div>

                {/* Quote Copy */}
                <blockquote className="text-lg font-semibold leading-[1.45] tracking-[-0.01em] text-[#0B1220] md:text-[21px]">
                  “{activeProfile.quote}”
                </blockquote>

                {/* Divider Rule */}
                <div className="my-6 h-[1px] w-full bg-slate-200" />

                {/* Clinician Attribution */}
                <div>
                  <div className="text-base font-bold text-[#0B1220]">
                    {activeProfile.name}
                  </div>
                  <div className="mt-0.5 text-sm text-slate-500">
                    {activeProfile.role}
                  </div>
                </div>
              </div>

              {/* ZONE 3 (RIGHT): Clinician Portrait & Layered Vector Backdrop */}
              <div className="relative flex h-[440px] items-end justify-center self-end lg:col-span-4 lg:h-[520px]">
                <motion.div
                  aria-hidden="true"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          scale: [1, 1.03, 1],
                          rotate: [-1.5, 1.5, -1.5],
                        }
                  }
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{ transformOrigin: '50% 88%' }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 flex h-full items-end justify-center"
                >
                  <ClinicianPetalBackdropSvg />
                </motion.div>

                <div className="relative z-10 flex h-full w-full items-end justify-center">
                  <TransparentPortrait
                    src={activeProfile.portraitSrc}
                    alt={activeProfile.portraitAlt}
                    className="h-[96%] w-auto select-none object-contain object-bottom"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
