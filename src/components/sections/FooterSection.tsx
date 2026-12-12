import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { Check, Copy, ShieldCheck, X } from 'lucide-react';
import { useSmoothScroll } from '@/src/components/layout/SmoothScrollProvider';
import {
  FOOTER_BRAND,
  FOOTER_NAV_COLUMNS,
  FOOTER_SOCIAL_LINKS,
  getFooterLegalDoc,
  type FooterLegalDocId,
  type FooterLinkItem,
  type FooterSocialId,
  type FooterSocialItem,
} from '@/src/data/footerData';

const HORIZON_EASE = [0.22, 1, 0.36, 1] as const;

const LINK_SPRING = {
  type: 'spring',
  stiffness: 360,
  damping: 26,
} as const;

const COLUMN_LIST_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const COLUMN_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: HORIZON_EASE,
    },
  },
};

function BrandCrossIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9.5 4.5H14.5V9.5H19.5V14.5H14.5V19.5H9.5V14.5H4.5V9.5H9.5V4.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SocialGlyph({ id }: { id: FooterSocialId }) {
  switch (id) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
          <rect
            x="2.2"
            y="2.2"
            width="15.6"
            height="15.6"
            rx="3.2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="6.6" cy="7" r="1.05" fill="currentColor" />
          <path
            d="M6.6 9.4V14.2M10.1 14.2V9.4M10.1 11.2C10.1 10 11 9.3 12.1 9.3C13.2 9.3 13.9 10 13.9 11.3V14.2"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
          <rect
            x="2.6"
            y="2.6"
            width="14.8"
            height="14.8"
            rx="4.2"
            stroke="currentColor"
            strokeWidth="1.55"
          />
          <circle cx="10" cy="10" r="3.4" stroke="currentColor" strokeWidth="1.55" />
          <circle cx="14.2" cy="5.8" r="0.95" fill="currentColor" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
          <rect
            x="2.1"
            y="4.2"
            width="15.8"
            height="11.6"
            rx="3.4"
            stroke="currentColor"
            strokeWidth="1.55"
          />
          <path d="M8.4 7.6L13 10L8.4 12.4V7.6Z" fill="currentColor" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
          <path
            d="M3.5 3.5L9.2 10.7L3.4 16.5H5.2L10 11.7L13.8 16.5H16.6L10.6 8.9L16 3.5H14.2L9.8 7.9L6.3 3.5H3.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

/**
 * Deterministic Stepped-Squircle Architectural Horizon SVG (`viewBox="0 0 1320 340"`).
 * Left side steps down in two smooth 22px-filleted tiers (`x=0..130` at `y=0`, `x=130..260` at `y=48`,
 * `x=260..850` central trough at `y=96`), rising symmetrically on the right (`x=850..980` at `y=48`,
 * `x=980..1320` at `y=0` with `28px` outer corner radius).
 */
function FooterSteppedHorizonSvg({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean;
}) {
  const steppedSilhouettePath =
    'M 0 28 Q 0 0 28 0 L 108 0 Q 130 0 130 22 L 130 26 Q 130 48 152 48 L 238 48 Q 260 48 260 70 L 260 74 Q 260 96 282 96 L 828 96 Q 850 96 850 74 L 850 70 Q 850 48 872 48 L 958 48 Q 980 48 980 26 L 980 22 Q 980 0 1002 0 L 1292 0 Q 1320 0 1320 28 L 1320 312 Q 1320 340 1292 340 L 28 340 Q 0 340 0 312 Z';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1320 340"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient
          id="footerCobaltSkyGrad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="16%" stopColor="#2563EB" />
          <stop offset="52%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#60A5FA" />
        </linearGradient>

        <linearGradient
          id="footerCircuitSweepGrad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor="rgba(255,255,255,0.12)" />
          <stop offset="50%" stopColor="rgba(186,230,253,0.45)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.15)" />
        </linearGradient>

        <filter id="footerCircuitGlow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="3"
            floodColor="#BAE6FD"
            floodOpacity="0.45"
          />
        </filter>

        <clipPath id="footerHorizonClip">
          <path d={steppedSilhouettePath} />
        </clipPath>
      </defs>

      {/* Main Stepped-Squircle Fill */}
      <path d={steppedSilhouettePath} fill="url(#footerCobaltSkyGrad)" />

      {/* Internal Translucent Squircles, Stepped Circuit Lines & Floating Crosses */}
      <g clipPath="url(#footerHorizonClip)">
        {/* Translucent white rounded squares */}
        <motion.rect
          x="88"
          y="148"
          width="90"
          height="90"
          rx="18"
          fill="rgba(255,255,255,0.10)"
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [-3, 3, -3], opacity: [0.32, 0.55, 0.32] }
          }
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <rect
          x="332"
          y="138"
          width="94"
          height="94"
          rx="18"
          fill="rgba(255,255,255,0.10)"
        />
        <rect
          x="914"
          y="168"
          width="80"
          height="80"
          rx="18"
          fill="rgba(255,255,255,0.10)"
        />
        <motion.rect
          x="1006"
          y="24"
          width="128"
          height="128"
          rx="24"
          fill="rgba(255,255,255,0.10)"
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [3, -3, 3], opacity: [0.34, 0.54, 0.34] }
          }
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1.2,
          }}
        />

        {/* Faint geometric squircle outlines */}
        <rect
          x="-12"
          y="196"
          width="274"
          height="168"
          rx="24"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.25"
        />
        <rect
          x="1058"
          y="128"
          width="284"
          height="232"
          rx="26"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.25"
        />
        <rect
          x="928"
          y="222"
          width="210"
          height="140"
          rx="22"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.2"
        />

        {/* Subtle 1.5px glowing cyan-white stepped circuit lines */}
        <path
          d="M 0 114 L 116 114 Q 146 114 146 144 L 146 198 Q 146 226 174 226 L 390 226"
          fill="none"
          stroke="url(#footerCircuitSweepGrad)"
          strokeWidth="1.5"
          filter="url(#footerCircuitGlow)"
        />
        <path
          d="M 940 226 L 1120 226 Q 1148 226 1148 198 L 1148 118 Q 1148 92 1174 92 L 1320 92"
          fill="none"
          stroke="url(#footerCircuitSweepGrad)"
          strokeWidth="1.5"
          filter="url(#footerCircuitGlow)"
        />
        <line
          x1="396"
          y1="226"
          x2="396"
          y2="340"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.2"
        />
        <line
          x1="932"
          y1="226"
          x2="932"
          y2="340"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.2"
        />

        {/* Crisp outline medical cross (+) vector marks at (215, 105) and (1165, 165) */}
        <g transform="translate(215 105)">
          <motion.g
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    opacity: [0.38, 0.62, 0.38],
                    y: [-3, 3, -3],
                  }
            }
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M -6 -16 H 6 V -6 H 16 V 6 H 6 V 16 H -6 V 6 H -16 V -6 H -6 Z"
              fill="none"
              stroke="rgba(255,255,255,0.62)"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </motion.g>
        </g>

        <g transform="translate(1165 165)">
          <motion.g
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    opacity: [0.38, 0.62, 0.38],
                    y: [3, -3, 3],
                  }
            }
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1.5,
            }}
          >
            <path
              d="M -5 -13 H 5 V -5 H 13 V 5 H 5 V 13 H -5 V 5 H -13 V -5 H -5 Z"
              fill="none"
              stroke="rgba(255,255,255,0.62)"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </motion.g>
        </g>
      </g>
    </svg>
  );
}

export function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { scrollTo } = useSmoothScroll();
  const isFooterInView = useInView(footerRef, { once: true, amount: 'some' });

  const [activeLegalDocId, setActiveLegalDocId] =
    useState<FooterLegalDocId | null>(null);
  const [activeSocial, setActiveSocial] = useState<FooterSocialItem | null>(null);
  const [copiedSocialId, setCopiedSocialId] = useState<FooterSocialId | null>(
    null
  );

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const wordmarkShiftX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-12, 12]
  );

  useEffect(() => {
    if (!activeLegalDocId && !activeSocial) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveLegalDocId(null);
        setActiveSocial(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLegalDocId, activeSocial]);

  const handleLinkClick = (link: FooterLinkItem) => {
    setActiveSocial(null);
    if (link.legalDocId) {
      setActiveLegalDocId(link.legalDocId);
      return;
    }
    if (link.targetId) {
      scrollTo(link.targetId);
    }
  };

  const handleCopySocialHandle = (item: FooterSocialItem) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(item.handle).catch(() => {});
    }
    setCopiedSocialId(item.id);
    window.setTimeout(() => {
      setCopiedSocialId((current) => (current === item.id ? null : current));
    }, 2000);
  };

  const activeLegalDoc = activeLegalDocId
    ? getFooterLegalDoc(activeLegalDocId)
    : null;

  return (
    <footer
      ref={footerRef}
      id="footer"
      aria-label="Healthcarebrandist Footer"
      className="relative overflow-hidden bg-[#FFFFFF]"
    >
      {/* Ambient Perimeter Geometry: Subtle low-opacity Cobalt squircles & curved outlines (ZERO gridlines) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Subtle outer rounded perimeter hairline frame */}
        <rect
          x="74"
          y="66"
          width="1292"
          height="462"
          rx="26"
          stroke="rgba(37, 99, 235, 0.06)"
          strokeWidth="1"
        />

        {/* Upper-right overlapping rounded squircles & faint curve */}
        <rect
          x="1174"
          y="-24"
          width="190"
          height="148"
          rx="28"
          stroke="rgba(37, 99, 235, 0.075)"
          strokeWidth="1.2"
        />
        <rect
          x="1328"
          y="96"
          width="154"
          height="168"
          rx="26"
          stroke="rgba(37, 99, 235, 0.07)"
          strokeWidth="1.2"
        />
        <circle
          cx="1388"
          cy="54"
          r="128"
          stroke="rgba(37, 99, 235, 0.055)"
          strokeWidth="1.1"
        />

        {/* Left perimeter overlapping rounded squircles & curve dipping gently toward horizon */}
        <rect
          x="-28"
          y="224"
          width="144"
          height="144"
          rx="24"
          stroke="rgba(37, 99, 235, 0.075)"
          strokeWidth="1.2"
        />
        <rect
          x="284"
          y="330"
          width="106"
          height="96"
          rx="20"
          stroke="rgba(37, 99, 235, 0.075)"
          strokeWidth="1.2"
        />
        <rect
          x="916"
          y="376"
          width="76"
          height="76"
          rx="16"
          stroke="rgba(37, 99, 235, 0.08)"
          strokeWidth="1.2"
        />
        <circle
          cx="96"
          cy="346"
          r="120"
          stroke="rgba(37, 99, 235, 0.055)"
          strokeWidth="1.1"
        />
      </svg>

      {/* Main Centered Container */}
      <div className="relative z-10 mx-auto flex max-w-[1360px] flex-col justify-between px-6 pt-16 pb-10 md:px-10 lg:min-h-[720px]">
        {/* Top Content Zone: 12-Col Brand & Navigation Grid + Centered Copyright */}
        <div>
          {/* 1. TOP BRAND & 4-COLUMN EDITORIAL NAVIGATION ROW */}
          <motion.div
            initial={prefersReducedMotion ? false : 'hidden'}
            animate={prefersReducedMotion || isFooterInView ? 'visible' : 'hidden'}
            variants={COLUMN_LIST_VARIANTS}
            className="relative z-20 grid grid-cols-1 gap-10 border-b border-slate-200/80 pb-10 lg:grid-cols-12"
          >
            {/* LEFT BRAND COLUMN */}
            <motion.div
              variants={COLUMN_ITEM_VARIANTS}
              className="flex flex-col items-start lg:col-span-5"
            >
              <a
                href="#hero"
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo(0);
                }}
                className="group inline-flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#2563EB] text-white shadow-xs transition-transform duration-200 group-hover:scale-105">
                  <BrandCrossIcon className="h-5 w-5" />
                </span>
                <span className="text-2xl font-extrabold tracking-[-0.025em] text-[#0B1220]">
                  {FOOTER_BRAND.name}
                </span>
              </a>

              <p className="mt-4 max-w-[300px] text-sm leading-relaxed text-slate-600 md:text-[15px]">
                {FOOTER_BRAND.tagline}
              </p>

              {/* Circular Social Icon Buttons */}
              <div className="relative mt-6 flex items-center gap-3">
                {FOOTER_SOCIAL_LINKS.map((item) => {
                  const isOpen = activeSocial?.id === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      aria-label={`Healthcarebrandist ${item.label}`}
                      aria-expanded={isOpen}
                      onClick={() =>
                        setActiveSocial((prev) =>
                          prev?.id === item.id ? null : item
                        )
                      }
                      whileHover={
                        prefersReducedMotion ? undefined : { y: -2, scale: 1.06 }
                      }
                      whileTap={
                        prefersReducedMotion ? undefined : { scale: 0.96 }
                      }
                      transition={LINK_SPRING}
                      className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                        isOpen
                          ? 'border-[#2563EB] text-[#2563EB] shadow-[0_6px_16px_-4px_rgba(37,99,235,0.28)]'
                          : 'border-slate-200 text-[#0B1220] hover:border-[#2563EB] hover:text-[#2563EB] hover:shadow-[0_6px_16px_-4px_rgba(37,99,235,0.22)]'
                      }`}
                    >
                      <SocialGlyph id={item.id} />
                    </motion.button>
                  );
                })}

                <AnimatePresence>
                  {activeSocial && (
                    <motion.div
                      key={activeSocial.id}
                      role="dialog"
                      aria-label={activeSocial.channelTitle}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 8, scale: 0.96 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 6, scale: 0.97 }
                      }
                      transition={{ duration: 0.2, ease: HORIZON_EASE }}
                      className="absolute left-0 top-12 z-40 w-72 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-[0_18px_40px_-14px_rgba(11,18,32,0.16)] backdrop-blur-md"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs font-bold text-[#0B1220]">
                            {activeSocial.channelTitle}
                          </div>
                          <div className="font-mono text-[11px] font-medium text-[#2563EB]">
                            {activeSocial.handle}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveSocial(null)}
                          aria-label="Close channel card"
                          className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-[#0B1220]"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {activeSocial.description}
                      </p>
                      <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                        <button
                          type="button"
                          onClick={() => handleCopySocialHandle(activeSocial)}
                          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
                        >
                          {copiedSocialId === activeSocial.id ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Handle copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy handle</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveSocial(null);
                            scrollTo('#cta-strategy');
                          }}
                          className="cursor-pointer text-xs font-semibold text-[#0B1220] hover:text-[#2563EB]"
                        >
                          Book Strategy Call
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* RIGHT 4 LINK COLUMNS */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7">
              {FOOTER_NAV_COLUMNS.map((column) => (
                <motion.div key={column.id} variants={COLUMN_ITEM_VARIANTS}>
                  <h3 className="mb-4 text-sm font-bold text-[#0B1220]">
                    {column.heading}
                  </h3>
                  <ul className="flex flex-col gap-3 text-sm text-slate-600">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <motion.button
                          type="button"
                          onClick={() => handleLinkClick(link)}
                          whileHover={
                            prefersReducedMotion ? undefined : { x: 3 }
                          }
                          transition={LINK_SPRING}
                          className="cursor-pointer whitespace-nowrap text-left text-sm text-slate-600 transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                        >
                          {link.label}
                        </motion.button>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* 2. CENTER COPYRIGHT LINE */}
          <div className="relative z-10 py-6 text-center">
            <p className="text-xs font-medium text-slate-500 md:text-sm">
              {FOOTER_BRAND.copyright}
            </p>
          </div>
        </div>

        {/* 3. BOTTOM STEPPED-SQUIRCLE HORIZON & OVERSIZED DISPLAY WORDMARK */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          animate={
            prefersReducedMotion || isFooterInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 28 }
          }
          transition={{ duration: 0.7, ease: HORIZON_EASE }}
          className="relative mt-2 h-[220px] w-full select-none overflow-hidden rounded-[28px] sm:h-[290px] lg:h-[340px]"
        >
          <FooterSteppedHorizonSvg
            prefersReducedMotion={prefersReducedMotion}
          />

          <div className="relative z-10 flex h-full items-end justify-center px-5 pb-5 sm:px-7 sm:pb-6">
            <motion.div
              style={{ x: wordmarkShiftX }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={
                prefersReducedMotion || isFooterInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 24 }
              }
              transition={{
                duration: 0.7,
                delay: prefersReducedMotion ? 0 : 0.15,
                ease: HORIZON_EASE,
              }}
              className="w-full text-center font-extrabold lowercase leading-[0.88] tracking-[-0.035em] text-white text-[clamp(1.75rem,8.1vw,8.3rem)] sm:text-[clamp(2.5rem,9vw,8.3rem)] whitespace-nowrap"
            >
              {FOOTER_BRAND.displayWordmark}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Legal & Compliance Document Dialog */}
      <AnimatePresence>
        {activeLegalDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveLegalDocId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/55 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="footer-legal-modal-title"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, scale: 0.96, y: 10 }
              }
              transition={LINK_SPRING}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-lg rounded-[28px] border border-slate-200 bg-white p-6 shadow-2xl md:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveLegalDocId(null)}
                aria-label="Close legal policy modal"
                className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-3 pr-8">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#2563EB]">
                    {activeLegalDoc.updatedLabel}
                  </div>
                  <h3
                    id="footer-legal-modal-title"
                    className="text-xl font-extrabold tracking-tight text-[#0B1220]"
                  >
                    {activeLegalDoc.title}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {activeLegalDoc.summary}
              </p>

              <ul className="mt-4 space-y-2.5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 text-xs leading-relaxed text-slate-700">
                {activeLegalDoc.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
                      <Check className="h-2.5 w-2.5" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveLegalDocId(null)}
                  className="cursor-pointer rounded-[12px] bg-[#2563EB] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
