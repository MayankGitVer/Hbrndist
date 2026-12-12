import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import {
  clampMagneticOffset,
  type MeshVariant,
  type OrbColor,
} from '@/src/utils/designSystem';

export interface CellularOrbProps {
  size?: number;
  color?: OrbColor;
  className?: string;
}

const ORB_CLASS: Record<OrbColor, { className: string; label: string; glintTint: string }> = {
  cobalt: {
    className: 'hb-glass-orb-cobalt',
    label: 'Cobalt liquid-glass orb',
    glintTint: 'rgba(191, 219, 254, 0.65)',
  },
  green: {
    className: 'hb-glass-orb-green',
    label: 'Emerald liquid-glass orb',
    glintTint: 'rgba(167, 243, 208, 0.65)',
  },
  purple: {
    className: 'hb-glass-orb-purple',
    label: 'Violet liquid-glass orb',
    glintTint: 'rgba(221, 214, 254, 0.65)',
  },
};

export function CellularOrb({
  size = 96,
  color = 'cobalt',
  className = '',
}: CellularOrbProps) {
  const safeSize = Math.max(24, Math.min(480, Math.round(size)));
  const spec = ORB_CLASS[color];

  return (
    <div
      role="img"
      aria-label={spec.label}
      data-orb-color={color}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full backdrop-blur-[8px] ${spec.className} ${className}`}
    >
      {/* Translucent liquid-glass specular crescent & subtle caustic arc (zero opaque fills) */}
      <svg
        width={safeSize}
        height={safeSize}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none block rounded-full"
      >
        {/* Crisp 1px top-left white specular crescent */}
        <path
          d="M 15 47 A 35 35 0 0 1 51 14"
          stroke="rgba(255, 255, 255, 0.9)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Secondary micro specular catchlight */}
        <circle cx="24" cy="24" r="2.2" fill="rgba(255, 255, 255, 0.72)" />
        {/* Delicate bottom-right chromatic internal refraction arc */}
        <path
          d="M 83 54 A 33 33 0 0 1 54 83"
          stroke={spec.glintTint}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export interface GradientMeshSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: MeshVariant;
  showAmbientOrbs?: boolean;
  children?: React.ReactNode;
}

const MESH_VARIANT_CLASS: Record<MeshVariant, string> = {
  'luminous-cobalt': 'hb-mesh-luminous-cobalt text-white',
  'sculpted-light': 'hb-mesh-sculpted-light text-[#0B1220]',
};

export function GradientMeshSurface({
  variant = 'luminous-cobalt',
  showAmbientOrbs = true,
  className = '',
  children,
  ...rest
}: GradientMeshSurfaceProps) {
  const isLuminous = variant === 'luminous-cobalt';

  return (
    <div
      data-variant={variant}
      className={`relative overflow-hidden border ${MESH_VARIANT_CLASS[variant]} ${className}`}
      {...rest}
    >
      {isLuminous ? (
        <>
          {/* Delicate SVG topological & biometric pulse contour lines at 12% white opacity */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 500"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <g stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1.25">
              <path d="M-40 380 C 120 340, 220 190, 390 210 C 560 230, 650 80, 840 120" />
              <path d="M-40 420 C 150 385, 250 235, 420 255 C 590 275, 670 130, 840 165" />
              <path d="M-40 460 C 180 430, 280 280, 450 300 C 620 320, 700 180, 840 215" />
              <path d="M-20 140 C 140 110, 260 40, 440 72 C 600 100, 700 45, 840 60" />
              {/* Subtle clinical pulse trace */}
              <path d="M 40 265 L 220 265 L 248 228 L 272 302 L 298 188 L 326 286 L 348 265 L 760 265" />
              <ellipse cx="640" cy="360" rx="185" ry="110" />
              <ellipse cx="640" cy="360" rx="130" ry="75" />
            </g>
          </svg>

          {/* Subtle floating translucent glass orbs refracting the jewel-tone contour surface */}
          {showAmbientOrbs ? (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
              <div className="absolute -right-3 -bottom-3 opacity-85">
                <CellularOrb size={68} color="green" />
              </div>
              <div className="absolute right-8 top-4 opacity-80">
                <CellularOrb size={46} color="purple" />
              </div>
            </div>
          ) : null}
        </>
      ) : (
        <>
          {/* Sculpted-light subtle 24px architectural micro-grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hb-micro-grid opacity-55"
          />
          {/* Subtle inner recessed cool grey well sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[22px] border border-[#F1F5F9] bg-[#F1F5F9]/45"
          />
        </>
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export interface GlassTelemetryCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'light' | 'dark';
  children: React.ReactNode;
}

export function GlassTelemetryCard({
  tone = 'light',
  className = '',
  children,
  ...rest
}: GlassTelemetryCardProps) {
  const toneClasses =
    tone === 'dark'
      ? 'border-white/25 bg-[#0B1220]/45 text-white shadow-[0_18px_42px_-12px_rgba(11,18,32,0.45)] ring-1 ring-white/10'
      : 'border-white/90 bg-white/86 text-[#0B1220] shadow-[0_18px_44px_-14px_rgba(11,18,32,0.12),0_4px_14px_-4px_rgba(37,99,235,0.08)] ring-1 ring-[#0B1220]/[0.05]';

  return (
    <div
      className={`relative rounded-3xl border p-5 backdrop-blur-md ${toneClasses} ${className}`}
      {...rest}
    >
      {/* Top specular glass lip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export interface GradientPillButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    'onAnimationStart' | 'onDrag' | 'onDragEnd' | 'onDragStart'
  > {
  children: React.ReactNode;
  iconRight?: React.ReactNode;
}

export function GradientPillButton({
  children,
  iconRight,
  className = '',
  type = 'button',
  ...rest
}: GradientPillButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 360, damping: 24, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 360, damping: 24, mass: 0.5 });

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const offset = clampMagneticOffset(
      (e.clientX - centerX) * 0.16,
      (e.clientY - centerY) * 0.22,
      7
    );
    rawX.set(offset.x);
    rawY.set(offset.y);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.button
      ref={buttonRef}
      type={type}
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 hb-gradient-pill cursor-pointer transition-shadow duration-200 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),0_16px_34px_-8px_rgba(124,58,237,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
      {...rest}
    >
      {/* Animated specular sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent hb-pill-sheen"
      />
      <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
        {children}
        {iconRight ? <span className="inline-flex shrink-0">{iconRight}</span> : null}
      </span>
    </motion.button>
  );
}
