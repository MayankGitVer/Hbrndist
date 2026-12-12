import { useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import {
  BRAND_STATEMENT_AVATARS,
  BRAND_STATEMENT_CLINIC_PREVIEW,
  BRAND_STATEMENT_SEGMENTS,
  getTotalStatementWords,
  getWordScrollWindow,
} from '@/src/data/brandStatement';

const INTERACTION_SPRING = {
  type: 'spring',
  stiffness: 380,
  damping: 24,
} as const;

interface ScrollWordProps {
  word: string;
  index: number;
  totalWords: number;
  progress: MotionValue<number>;
  prefersReducedMotion: boolean;
  accentFinalColor?: string;
}

function ScrollWord({
  word,
  index,
  totalWords,
  progress,
  prefersReducedMotion,
  accentFinalColor,
}: ScrollWordProps) {
  const [start, peak, end] = getWordScrollWindow(index, totalWords);

  const color = useTransform(
    progress,
    [start, peak, end],
    accentFinalColor
      ? ['#94A3B8', '#3B82F6', accentFinalColor]
      : ['#94A3B8', '#2563EB', '#0B1220']
  );

  const textShadow = useTransform(
    progress,
    [start, peak, end],
    [
      '0 0 0px rgba(37, 99, 235, 0)',
      '0 0 18px rgba(37, 99, 235, 0.34)',
      '0 0 0px rgba(37, 99, 235, 0)',
    ]
  );

  if (prefersReducedMotion) {
    return (
      <span
        style={accentFinalColor ? { color: accentFinalColor } : undefined}
        className={accentFinalColor ? 'inline-block' : 'inline-block text-[#0B1220]'}
      >
        {word}
      </span>
    );
  }

  return (
    <motion.span
      style={{ color, textShadow }}
      className="inline-block will-change-[color]"
    >
      {word}
    </motion.span>
  );
}

/**
 * Inline Element 1: Overlapping 3-Practitioner Avatar Cluster with pure Cobalt Blue aura & shadow.
 */
function PractitionerAvatarCluster({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <span
      tabIndex={0}
      aria-label="Doctors, dentists, and medical executives"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      className="relative mx-2.5 inline-flex items-center align-middle select-none outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 rounded-full cursor-default"
    >
      {/* Pure Cobalt Blue ambient aura (no green, no gradient) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-1.5 rounded-full bg-[#2563EB]/20 blur-md transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-65'
        }`}
      />
      <span className="relative inline-flex items-center">
        {BRAND_STATEMENT_AVATARS.map((avatar) => (
          <motion.span
            key={avatar.id}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    x: isHovered ? avatar.hoverOffsetX : 0,
                    scale: isHovered ? 1.08 : 1,
                    y: isHovered ? -1 : 0,
                  }
            }
            transition={INTERACTION_SPRING}
            className="relative w-10 h-10 rounded-full border-2 border-white bg-[#EFF6FF] shadow-[0_6px_16px_rgba(37,99,235,0.26)] -ml-2.5 first:ml-0 overflow-hidden inline-flex shrink-0"
          >
            <img
              src={avatar.src}
              alt={avatar.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
          </motion.span>
        ))}
      </span>
    </span>
  );
}

/**
 * Inline Element 2: Tilted squircle clinic preview mini-card with corner rotation arcs.
 */
function TiltedClinicMiniCard({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <span
      tabIndex={0}
      aria-label="Modern clinical practice showcase"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      className="relative mx-3 inline-flex items-center justify-center align-middle select-none outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-4 rounded-2xl cursor-default"
    >
      {/* Subtle curved rotation arrows framing top-left and bottom-right corners */}
      <svg
        aria-hidden="true"
        width="82"
        height="64"
        viewBox="0 0 82 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none absolute -inset-2 h-[64px] w-[82px] text-[#2563EB] transition-opacity duration-200 ${
          isHovered ? 'opacity-95' : 'opacity-65'
        }`}
      >
        {/* Top-left curved arc + arrowhead */}
        <path
          d="M15 5C9.5 6.8 6.5 11.4 6 17"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M3.6 14.5L6 17.5L8.6 14.8"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Bottom-right curved arc + arrowhead */}
        <path
          d="M67 59C72.5 57.2 75.5 52.6 76 47"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M78.4 49.5L76 46.5L73.4 49.2"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <motion.span
        initial={false}
        animate={
          prefersReducedMotion
            ? { rotate: -6, scale: 1 }
            : {
                rotate: isHovered ? 0 : -6,
                scale: isHovered ? 1.12 : 1,
              }
        }
        transition={INTERACTION_SPRING}
        className="w-16 h-12 rounded-2xl bg-white p-1 border border-[#2563EB]/25 shadow-[0_8px_20px_-4px_rgba(37,99,235,0.26)] -rotate-6 inline-flex items-center justify-center relative"
      >
        <span className="relative h-full w-full overflow-hidden rounded-[11px] bg-[#EFF6FF] inline-flex">
          <img
            src={BRAND_STATEMENT_CLINIC_PREVIEW.src}
            alt={BRAND_STATEMENT_CLINIC_PREVIEW.alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[#2563EB]/10"
          />
          {/* Tiny Cobalt play indicator dot */}
          <span
            aria-hidden="true"
            className="absolute bottom-1 right-1 inline-flex h-2.5 w-2.5 items-center justify-center rounded-full bg-white shadow-[0_2px_6px_rgba(37,99,235,0.35)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          </span>
        </span>
      </motion.span>
    </span>
  );
}

/**
 * Inline Element 3: Flat/3D-shaded solid Cobalt Blue (#2563EB) Medical Plus (+)
 * intersected by an upward growth pulse arrow with pure Cobalt aura (no green, no gradients).
 */
function MedicalGrowthEmblem({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <span
      tabIndex={0}
      aria-label="Compliant healthcare growth emblem"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      className="relative mx-2 inline-flex items-center justify-center align-middle select-none outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 rounded-xl cursor-default"
    >
      {/* Pure Cobalt Blue outer glow animated strictly via opacity/scale */}
      <motion.span
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: isHovered ? 1.18 : 1,
                opacity: isHovered ? 0.9 : 0.5,
              }
        }
        transition={INTERACTION_SPRING}
        className="pointer-events-none absolute -inset-1.5 rounded-full bg-[#2563EB]/25 blur-md"
      />
      <motion.span
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [-2, 2, -2],
              }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: 3.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
        className="relative w-11 h-11 inline-flex items-center justify-center"
      >
        <motion.span
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  scale: isHovered ? 1.12 : 1,
                }
          }
          transition={INTERACTION_SPRING}
          className="inline-flex h-11 w-11 items-center justify-center drop-shadow-[0_6px_14px_rgba(37,99,235,0.34)]"
        >
          <svg
            width="44"
            height="44"
            viewBox="0 0 44 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Solid darker Cobalt 3D extruded shadow base */}
            <path
              d="M17.2 7.2C17.2 5.43 18.63 4 20.4 4H25.6C27.37 4 28.8 5.43 28.8 7.2V15.2H36.8C38.57 15.2 40 16.63 40 18.4V23.6C40 25.37 38.57 26.8 36.8 26.8H28.8V34.8C28.8 36.57 27.37 38 25.6 38H20.4C18.63 38 17.2 36.57 17.2 34.8V26.8H9.2C7.43 26.8 6 25.37 6 23.6V18.4C6 16.63 7.43 15.2 9.2 15.2H17.2V7.2Z"
              fill="#2563EB"
              opacity="0.32"
            />

            {/* Main solid Cobalt Medical Plus (+) Cross */}
            <path
              d="M16 7C16 5.34 17.34 4 19 4H25C26.66 4 28 5.34 28 7V16H37C38.66 16 40 17.34 40 19V25C40 26.66 38.66 28 37 28H28V37C28 38.66 26.66 40 25 40H19C17.34 40 16 38.66 16 37V28H7C5.34 28 4 26.66 4 25V19C4 17.34 5.34 16 7 16H16V7Z"
              fill="#2563EB"
            />

            {/* Flat translucent white top-left bevel shading (no gradient) */}
            <path
              d="M16.8 7.2C16.8 5.87 17.87 4.8 19.2 4.8H24.8C26.13 4.8 27.2 5.87 27.2 7.2V16.8H36.8C38.13 16.8 39.2 17.87 39.2 19.2V21.5C33.5 18.8 23 18.5 16.8 24.5V7.2Z"
              fill="rgba(255,255,255,0.22)"
            />

            {/* Crisp white halo cutout framing the intersecting Cobalt upward pulse */}
            <path
              d="M8.5 29.5L15.8 22.8L20.5 26.6L32.8 13.5"
              stroke="#FFFFFF"
              strokeWidth="4.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Intersecting solid Cobalt upward growth pulse arrow */}
            <path
              d="M8.5 29.5L15.8 22.8L20.5 26.6L33.2 13.1"
              stroke="#2563EB"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M27.6 12.6H33.8V18.8"
              stroke="#2563EB"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.span>
      </motion.span>
    </span>
  );
}

export function BrandStatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.86', 'center 0.54'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  const totalWords = getTotalStatementWords();
  const [segment1, segment2, segment3] = BRAND_STATEMENT_SEGMENTS;
  const seg1Offset = 0;
  const seg2Offset = segment1.words.length;
  const seg3Offset = seg2Offset + segment2.words.length;

  return (
    <section
      ref={sectionRef}
      id="brand-statement"
      aria-label="Brand philosophy statement"
      className="relative bg-[#F8FAFC] border-y border-slate-200/60"
    >
      <div className="relative mx-auto flex max-w-[1240px] items-center justify-center px-6 py-24 md:px-12 lg:py-28">
        <p className="max-w-[1040px] text-center text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.64] md:leading-[1.28] text-[#0B1220]">
          {segment1.words.slice(0, -1).map((word, idx) => (
            <span key={`s1-${idx}`}>
              <ScrollWord
                word={word}
                index={seg1Offset + idx}
                totalWords={totalWords}
                progress={smoothProgress}
                prefersReducedMotion={prefersReducedMotion}
              />{' '}
            </span>
          ))}
          <span className="inline-flex items-baseline whitespace-nowrap">
            <ScrollWord
              word={segment1.words[segment1.words.length - 1]}
              index={seg1Offset + segment1.words.length - 1}
              totalWords={totalWords}
              progress={smoothProgress}
              prefersReducedMotion={prefersReducedMotion}
            />
            <PractitionerAvatarCluster
              prefersReducedMotion={prefersReducedMotion}
            />
          </span>{' '}
          {segment2.words.slice(0, -1).map((word, idx) => (
            <span key={`s2-${idx}`}>
              <ScrollWord
                word={word}
                index={seg2Offset + idx}
                totalWords={totalWords}
                progress={smoothProgress}
                prefersReducedMotion={prefersReducedMotion}
              />{' '}
            </span>
          ))}
          <span className="inline-flex items-baseline whitespace-nowrap">
            <ScrollWord
              word={segment2.words[segment2.words.length - 1]}
              index={seg2Offset + segment2.words.length - 1}
              totalWords={totalWords}
              progress={smoothProgress}
              prefersReducedMotion={prefersReducedMotion}
            />
            <TiltedClinicMiniCard
              prefersReducedMotion={prefersReducedMotion}
            />
          </span>{' '}
          {segment3.words.slice(0, -2).map((word, idx) => (
            <span key={`s3-${idx}`}>
              <ScrollWord
                word={word}
                index={seg3Offset + idx}
                totalWords={totalWords}
                progress={smoothProgress}
                prefersReducedMotion={prefersReducedMotion}
              />{' '}
            </span>
          ))}
          <span key="s3-growth">
            <ScrollWord
              word={segment3.words[segment3.words.length - 2]}
              index={seg3Offset + segment3.words.length - 2}
              totalWords={totalWords}
              progress={smoothProgress}
              prefersReducedMotion={prefersReducedMotion}
              accentFinalColor="#2563EB"
            />{' '}
          </span>
          <span className="inline-flex items-baseline whitespace-nowrap">
            <ScrollWord
              word={segment3.words[segment3.words.length - 1]}
              index={seg3Offset + segment3.words.length - 1}
              totalWords={totalWords}
              progress={smoothProgress}
              prefersReducedMotion={prefersReducedMotion}
              accentFinalColor="#2563EB"
            />
            <MedicalGrowthEmblem
              prefersReducedMotion={prefersReducedMotion}
            />
          </span>
        </p>

        {/* Bottom-right subtle floating white signature badge */}
        <div
          aria-hidden="true"
          className="absolute bottom-5 right-6 md:bottom-7 md:right-12 flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-white px-3.5 py-1.5 shadow-[0_4px_14px_rgba(37,99,235,0.12)]"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB]">
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 8.5H4.8L6.5 4.2L8.9 11.8L10.9 6.8L12.1 8.5H14"
                stroke="#FFFFFF"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="text-xs font-bold tracking-tight text-[#0B1220]">
            Healthcarebrandist
          </span>
        </div>
      </div>
    </section>
  );
}
