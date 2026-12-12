import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowRight, Check, RotateCcw } from 'lucide-react';
import {
  CellularOrb,
  GlassTelemetryCard,
  GradientMeshSurface,
  GradientPillButton,
} from '@/src/components/ui/Primitives';
import { useSmoothScroll } from '@/src/components/layout/SmoothScrollProvider';
import {
  DESIGN_TOKENS,
  LAYOUT_TOKENS,
  getMeshSurfaceConfig,
  type MeshVariant,
  type OrbColor,
} from '@/src/utils/designSystem';

const MESH_VARIANTS: readonly { id: MeshVariant; label: string }[] = [
  { id: 'luminous-cobalt', label: 'Luminous Cobalt' },
  { id: 'sculpted-light', label: 'Sculpted Light' },
];

const ORB_SHOWCASE: readonly { color: OrbColor; size: number; label: string }[] = [
  { color: 'cobalt', size: 80, label: 'Cobalt · 80px' },
  { color: 'green', size: 68, label: 'Emerald · 68px' },
  { color: 'purple', size: 58, label: 'Violet · 58px' },
];

const TOKEN_SWATCH_CLASSES: Record<string, string> = {
  '--bg-canvas': 'bg-[#FFFFFF] border border-[#E2E8F0]',
  '--bg-recessed': 'bg-[#F4F6FA] border border-[#E2E8F0]',
  '--text-primary': 'bg-[#0B1220]',
  '--text-secondary': 'bg-[#475569]',
  '--accent-cobalt': 'bg-[#2563EB]',
  '--accent-green': 'bg-[#10B981]',
  '--accent-purple': 'bg-[#7C3AED]',
};

export function DesignSystemShowcase() {
  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();

  const [meshVariant, setMeshVariant] = useState<MeshVariant>('luminous-cobalt');
  const [orbColor, setOrbColor] = useState<OrbColor>('cobalt');
  const [verifiedCount, setVerifiedCount] = useState<number>(0);

  const heroStageRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroStageRef,
    offset: ['start start', 'end start'],
  });

  const orbPrimaryY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const orbSecondaryY = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const orbTertiaryY = useTransform(scrollYProgress, [0, 1], [0, -16]);

  const activeMeshConfig = getMeshSurfaceConfig(meshVariant);
  const isLuminous = meshVariant === 'luminous-cobalt';

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Three-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#0B1220]/[0.07] bg-white/88 backdrop-blur-md">
        <div
          className={`${LAYOUT_TOKENS.containerClass} flex h-16 items-center justify-between gap-3 md:gap-8`}
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollTo(0);
            }}
            className="text-base md:text-lg font-extrabold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0"
          >
            Healthcarebrandist
          </a>

          <nav
            aria-label="Design system sections"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-secondary)]"
          >
            <a
              href="#primitives"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#primitives');
              }}
              className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
            >
              Primitives
            </a>
            <a
              href="#tokens"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#tokens');
              }}
              className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
            >
              Color Tokens
            </a>
            <a
              href="#layout-rhythm"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#layout-rhythm');
              }}
              className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
            >
              Layout Grid
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <GradientPillButton
              className="px-4 py-2 text-xs md:px-5 md:py-2.5"
              iconRight={<ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />}
              onClick={() => scrollTo('#primitives')}
            >
              Preview Primitives
            </GradientPillButton>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Section 1: Pure White Canvas Confirmation (Compact 1440x900 Desktop Fit) */}
        <section ref={heroStageRef} className={LAYOUT_TOKENS.sectionRhythmClass}>
          <div className={LAYOUT_TOKENS.containerClass}>
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: Confirmation Typography & Interactive Trigger */}
              <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                <div className="space-y-4">
                  <p className="font-mono text-xs font-medium tracking-wide text-[var(--accent-cobalt)]">
                    Architectural Scaffold · Design System v2
                  </p>

                  <h1 className="text-[clamp(2.25rem,3.6vw,3.25rem)] font-extrabold leading-[1.06] tracking-tight text-[var(--text-primary)]">
                    Healthcarebrandist Design System Ready
                  </h1>

                  <p className="max-w-lg text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    Translucent liquid-glass cellular orbs, jewel-tone luminous surfaces,
                    sculpted-light elevation, and compact 1440x900 viewport rhythm are
                    active for section-by-section wireframe assembly.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <GradientPillButton
                      iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                      onClick={() => setVerifiedCount((c) => c + 1)}
                    >
                      Verify Spring Physics
                    </GradientPillButton>

                    {verifiedCount > 0 ? (
                      <button
                        type="button"
                        onClick={() => setVerifiedCount(0)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[var(--bg-recessed)] px-4 py-2.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Reset ({verifiedCount})
                      </button>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                    <span>Max Container 1360px</span>
                    <span aria-hidden="true">·</span>
                    <span>Rhythm py-14 / py-16</span>
                    <span aria-hidden="true">·</span>
                    <span>Recessed Radius 32px</span>
                    {verifiedCount > 0 ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-green)]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Interaction #{verifiedCount} Confirmed
                        </span>
                      </>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Right Column: Live Interactive Mesh + Liquid-Glass Orbs + Glass Telemetry Card */}
              <div className="lg:col-span-7">
                <GradientMeshSurface
                  variant={meshVariant}
                  showAmbientOrbs={false}
                  className="flex h-full min-h-[380px] flex-col justify-between rounded-[32px] p-6 md:p-7"
                >
                  {/* Interactive Surface Variant Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`font-mono text-xs font-medium ${
                        isLuminous ? 'text-white/90' : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {activeMeshConfig.label}
                    </span>

                    <div
                      role="group"
                      aria-label="Select mesh surface variant"
                      className={`flex max-w-full flex-wrap items-center gap-1 rounded-xl border p-1 backdrop-blur-md ${
                        isLuminous
                          ? 'border-white/20 bg-white/15'
                          : 'border-[#E2E8F0] bg-[#F1F5F9]/90'
                      }`}
                    >
                      {MESH_VARIANTS.map((item) => {
                        const isActive = meshVariant === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => setMeshVariant(item.id)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isActive
                                ? isLuminous
                                  ? 'bg-white text-[#0B1220] shadow-sm'
                                  : 'bg-[#0B1220] text-white shadow-sm'
                                : isLuminous
                                  ? 'text-white/85 hover:text-white'
                                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Scroll-linked Translucent Liquid-Glass CellularOrbs */}
                  <div className="relative my-5 flex min-h-[144px] items-center justify-center gap-6 md:gap-10">
                    <motion.div
                      style={prefersReducedMotion ? undefined : { y: orbSecondaryY }}
                    >
                      <CellularOrb size={74} color="green" />
                    </motion.div>
                    <motion.div
                      style={prefersReducedMotion ? undefined : { y: orbPrimaryY }}
                    >
                      <CellularOrb size={124} color={orbColor} />
                    </motion.div>
                    <motion.div
                      style={prefersReducedMotion ? undefined : { y: orbTertiaryY }}
                    >
                      <CellularOrb size={64} color="purple" />
                    </motion.div>
                  </div>

                  {/* Frosted GlassTelemetryCard */}
                  <GlassTelemetryCard>
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
                          <span>GlassTelemetryCard</span>
                          <span aria-hidden="true">·</span>
                          <span>Liquid Refraction Stage</span>
                        </div>
                        <p className="text-base font-bold tracking-tight text-[var(--text-primary)] md:text-lg">
                          Orthopedic & Dental Organic Pipeline Benchmark
                        </p>
                      </div>

                      <div className="flex items-baseline gap-5 font-mono tabular-nums">
                        <div>
                          <div className="text-2xl font-semibold text-[var(--accent-cobalt)]">
                            +148%
                          </div>
                          <div className="text-xs text-[var(--text-secondary)]">
                            Patient Consults
                          </div>
                        </div>
                        <div>
                          <div className="text-2xl font-semibold text-[var(--accent-green)]">
                            3.4x
                          </div>
                          <div className="text-xs text-[var(--text-secondary)]">
                            Organic ROI
                          </div>
                        </div>
                      </div>
                    </div>
                  </GlassTelemetryCard>
                </GradientMeshSurface>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: 32px-Rounded Recessed Container (#F4F6FA) — Fits cleanly in one 1440x900 frame */}
        <section id="primitives" className={LAYOUT_TOKENS.sectionRhythmClass}>
          <div className={LAYOUT_TOKENS.containerClass}>
            <div className="rounded-[32px] bg-[var(--bg-recessed)] px-6 py-10 md:px-10 md:py-12">
              <div className="mb-7 flex flex-col justify-between gap-3 md:flex-row md:items-end">
                <div className="space-y-1">
                  <p className="font-mono text-xs font-medium text-[var(--text-secondary)]">
                    01. Signature Visual Primitives
                  </p>
                  <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] md:text-3xl">
                    Refracting Glass & Dual-Surface Primitives
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                  Translucent 8px-blurred liquid-glass orbs paired with luminous-cobalt
                  contour depth and sculpted-light elevation.
                </p>
              </div>

              {/* 4-Primitive Compact 2x2 Grid */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* 1. GradientMeshSurface */}
                <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#E2E8F0] bg-white p-5">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      GradientMeshSurface
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      Two distinct modes: deep jewel-tone contour line art
                      (luminous-cobalt) and crisp architectural wells (sculpted-light).
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setMeshVariant('luminous-cobalt')}
                      className="text-left rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer"
                    >
                      <GradientMeshSurface
                        variant="luminous-cobalt"
                        showAmbientOrbs={false}
                        className={`h-24 rounded-2xl p-3.5 transition-transform duration-200 hover:-translate-y-0.5 ${
                          meshVariant === 'luminous-cobalt'
                            ? 'ring-2 ring-[#2563EB] ring-offset-2'
                            : ''
                        }`}
                      >
                        <span className="font-mono text-[11px] font-semibold text-white">
                          luminous-cobalt
                        </span>
                        <div className="mt-1 text-[11px] text-white/80">
                          Jewel depth · 12% contours
                        </div>
                      </GradientMeshSurface>
                    </button>

                    <button
                      type="button"
                      onClick={() => setMeshVariant('sculpted-light')}
                      className="text-left rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer"
                    >
                      <GradientMeshSurface
                        variant="sculpted-light"
                        className={`h-24 rounded-2xl p-3.5 transition-transform duration-200 hover:-translate-y-0.5 ${
                          meshVariant === 'sculpted-light'
                            ? 'ring-2 ring-[#2563EB] ring-offset-2'
                            : ''
                        }`}
                      >
                        <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                          sculpted-light
                        </span>
                        <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                          #FFFFFF · #F1F5F9 wells
                        </div>
                      </GradientMeshSurface>
                    </button>
                  </div>
                </div>

                {/* 2. CellularOrb over Luminous Contour Background to demonstrate translucency */}
                <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#E2E8F0] bg-white p-5">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      CellularOrb
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      Translucent liquid-glass droplets (rgba(255,255,255,0.06) center,
                      8px backdrop blur, chromatic rim, and top-left specular crescent).
                    </p>
                  </div>

                  <GradientMeshSurface
                    variant="luminous-cobalt"
                    showAmbientOrbs={false}
                    className="rounded-2xl p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-around gap-3">
                      {ORB_SHOWCASE.map((orb) => {
                        const selected = orbColor === orb.color;
                        return (
                          <button
                            key={orb.color}
                            type="button"
                            onClick={() => setOrbColor(orb.color)}
                            className={`flex flex-col items-center gap-1.5 rounded-2xl px-3 py-2 transition-colors cursor-pointer ${
                              selected ? 'bg-white/15 ring-1 ring-white/40' : 'hover:bg-white/10'
                            }`}
                          >
                            <CellularOrb size={orb.size} color={orb.color} />
                            <span className="font-mono text-[11px] font-medium text-white/90">
                              {orb.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </GradientMeshSurface>
                </div>

                {/* 3. GlassTelemetryCard */}
                <GradientMeshSurface
                  variant="luminous-cobalt"
                  className="flex flex-col justify-between gap-4 rounded-3xl p-5"
                >
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white">GlassTelemetryCard</h3>
                    <p className="text-xs leading-relaxed text-white/80">
                      Frosted translucent telemetry surface anchored over saturated contour
                      depth with 1px specular border.
                    </p>
                  </div>

                  <GlassTelemetryCard>
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="font-mono text-xs text-[var(--text-secondary)]">
                          Medical Enterprise Search · Q4
                        </div>
                        <div className="mt-1 text-lg font-bold tracking-tight text-[var(--text-primary)]">
                          Clinical Authority & Patient Trust
                        </div>
                      </div>
                      <div className="text-right font-mono tabular-nums">
                        <div className="text-2xl font-semibold text-[var(--accent-purple)]">
                          41.2%
                        </div>
                        <div className="text-xs text-[var(--text-secondary)]">
                          Booked Consult Rate
                        </div>
                      </div>
                    </div>
                  </GlassTelemetryCard>
                </GradientMeshSurface>

                {/* 4. GradientPillButton */}
                <GradientMeshSurface
                  variant="sculpted-light"
                  className="flex flex-col justify-between gap-4 rounded-3xl p-5"
                >
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      GradientPillButton
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      Cobalt-to-Purple-to-Green gradient sheen, inner top highlight, and
                      magnetic spring cursor attraction inside a sculpted-light frame.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F1F5F9]/75 p-5">
                    <GradientPillButton
                      iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                      onClick={() => scrollTo('#tokens')}
                    >
                      Inspect Color Tokens
                    </GradientPillButton>

                    <span className="font-mono text-xs text-[var(--text-secondary)]">
                      Spring 360/24 · Scale 1.03
                    </span>
                  </div>
                </GradientMeshSurface>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Semantic Color & Layout Tokens on Pure White Canvas (Fits cleanly in one 1440x900 frame) */}
        <section id="tokens" className={LAYOUT_TOKENS.sectionRhythmClass}>
          <div className={LAYOUT_TOKENS.containerClass}>
            <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div className="space-y-1">
                <p className="font-mono text-xs font-medium text-[var(--text-secondary)]">
                  02. Design Tokens
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] md:text-3xl">
                  Surfaces, Ink & Brand Spectrum
                </h2>
              </div>
              <p className="font-mono text-xs text-[var(--text-secondary)]">
                Plus Jakarta Sans (400–800) · JetBrains Mono (400–600)
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DESIGN_TOKENS.map((token) => (
                <div
                  key={token.cssVar}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_12px_28px_-14px_rgba(11,18,32,0.06)]"
                >
                  <div
                    className={`mb-3.5 h-14 w-full rounded-xl ${
                      TOKEN_SWATCH_CLASSES[token.cssVar] ?? 'bg-slate-200'
                    }`}
                  />
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-[var(--text-primary)]">
                      {token.label}
                    </span>
                    <span className="font-mono text-xs font-medium text-[var(--text-secondary)] tabular-nums">
                      {token.hex}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[var(--accent-cobalt)]">
                    {token.cssVar}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {token.role}
                  </p>
                </div>
              ))}

              {/* Layout Rhythm Card */}
              <div
                id="layout-rhythm"
                className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_12px_28px_-14px_rgba(11,18,32,0.06)]"
              >
                <div className="mb-3.5 flex h-14 w-full items-center justify-center rounded-xl border border-dashed border-[#2563EB]/35 bg-[var(--bg-recessed)] hb-micro-grid">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-cobalt)] tabular-nums">
                    1360px · 32px · py-16
                  </span>
                </div>
                <div className="text-sm font-bold text-[var(--text-primary)]">
                  Container & Rhythm
                </div>
                <div className="mt-1 font-mono text-[11px] text-[var(--accent-cobalt)]">
                  {LAYOUT_TOKENS.containerClass}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Viewport-fitted alternating pure white canvas and 32px-rounded recessed
                  sections.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#0B1220]/[0.07] bg-[var(--bg-canvas)] py-8">
        <div
          className={`${LAYOUT_TOKENS.containerClass} flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center`}
        >
          <span className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
            Healthcarebrandist
          </span>
          <span className="font-mono text-xs text-[var(--text-secondary)]">
            Foundation Scaffold · Lenis Smooth Scroll · Motion Physics Active
          </span>
        </div>
      </footer>
    </div>
  );
}
