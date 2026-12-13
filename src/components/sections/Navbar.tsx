import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { ArrowRight, Bell, Menu, Phone, User, X } from 'lucide-react';
import { useSmoothScroll } from '@/src/components/layout/SmoothScrollProvider';
import { NAV_LINKS } from '@/src/data/wireframeData';
import {
  LUXURY_EASE,
  SNAPPY_SPRING,
  computeScrollSpyActiveTarget,
} from '@/src/utils/motionHooks';

export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const headerRef = useRef<HTMLElement>(null);

  const [activeNav, setActiveNav] = useState<string | null>(null);
  const [openPopover, setOpenPopover] = useState<'updates' | 'profile' | null>(
    null
  );
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  const { scrollYProgress } = useScroll();
  const scrollBarScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    mass: 0.25,
  });

  useEffect(() => {
    let rafId = 0;

    const updateNavAndScrollState = () => {
      rafId = 0;
      setIsScrolled(window.scrollY > 48);

      const anchorLine = Math.min(240, window.innerHeight * 0.34);
      const metrics = NAV_LINKS.map((link) => {
        const el = document.querySelector(link.targetId);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return {
          targetId: link.targetId,
          top: rect.top,
          bottom: rect.bottom,
        };
      }).filter((item): item is NonNullable<typeof item> => item !== null);

      const nextActive = computeScrollSpyActiveTarget(metrics, anchorLine);
      setActiveNav((prev) => (prev === nextActive ? prev : nextActive));
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateNavAndScrollState);
    };

    updateNavAndScrollState();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  // Dismiss popovers or mobile menu on Escape or click outside header
  useEffect(() => {
    if (!openPopover && !isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPopover(null);
        setIsMobileMenuOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setOpenPopover(null);
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [openPopover, isMobileMenuOpen]);

  const handleNavClick = (targetId: string) => {
    setActiveNav(targetId);
    setOpenPopover(null);
    setIsMobileMenuOpen(false);
    scrollTo(targetId);
  };

  const rightIconClass = isScrolled
    ? 'border border-[#E2E8F0] bg-white/95 text-[#0B1220] shadow-[0_6px_16px_-4px_rgba(11,18,32,0.12),inset_0_1px_2px_rgba(255,255,255,1)] hover:border-[#2563EB]/40 hover:text-[#2563EB]'
    : 'border border-[#E2E8F0] bg-white/90 text-[#0B1220] shadow-xs lg:border-white/55 lg:bg-transparent lg:text-white lg:hb-glass-coin-btn';

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled
          ? 'h-16 border-b border-[#0B1220]/[0.07] bg-white/92 backdrop-blur-md'
          : 'h-16 lg:h-[92px] lg:pt-2 bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-3 px-6 md:gap-6 md:px-10 lg:px-14">
        {/* Left group: Logo + Architectural Squircle Nav */}
        <div className="flex items-center gap-5 lg:gap-8">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setActiveNav(null);
              setOpenPopover(null);
              setIsMobileMenuOpen(false);
              scrollTo(0);
            }}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg"
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
            >
              <path
                d="M2.5 14H6.5L8.8 8.5L11.6 18.5L14.4 11L16.2 14H20"
                stroke="#2563EB"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17.5 4.5V9.5M15 7H20"
                stroke="#10B981"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-sm md:text-base font-extrabold tracking-tight text-[#0B1220]">
              Healthcarebrandist
            </span>
          </a>

          {/* Desktop Squircle Navigation Bar */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC]/90 p-1.5 backdrop-blur-md shadow-[0_4px_14px_-6px_rgba(11,18,32,0.06)]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeNav === link.targetId;
              return (
                <a
                  key={link.targetId}
                  href={link.targetId}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.targetId);
                  }}
                  className={`relative rounded-[10px] px-3.5 py-1.5 text-[12.5px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isActive
                      ? 'font-semibold text-[#0B1220]'
                      : 'text-[#475569] hover:text-[#0B1220]'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="navbar-active-capsule"
                      transition={SNAPPY_SPRING}
                      className="absolute inset-0 rounded-[10px] bg-white border border-[#E2E8F0]/90 shadow-[0_2px_8px_-2px_rgba(11,18,32,0.08)]"
                    />
                  ) : null}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right: Frosted Circular Action Coins + Mobile Menu Button */}
        <div className="relative flex items-center gap-2.5 lg:gap-3 lg:pr-1 shrink-0">
          <motion.button
            type="button"
            aria-label="Schedule discovery call"
            whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.05 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
            transition={SNAPPY_SPRING}
            onClick={() => {
              setOpenPopover(null);
              setIsMobileMenuOpen(false);
              scrollTo('#cta-strategy');
            }}
            className={`inline-flex h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-full transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${rightIconClass}`}
          >
            <Phone className="h-[17px] w-[17px]" aria-hidden="true" />
          </motion.button>

          <motion.button
            type="button"
            aria-label="Clinical growth updates"
            aria-expanded={openPopover === 'updates'}
            whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.05 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
            transition={SNAPPY_SPRING}
            onClick={() => {
              setIsMobileMenuOpen(false);
              setOpenPopover((prev) => (prev === 'updates' ? null : 'updates'));
            }}
            className={`inline-flex h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-full transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${rightIconClass}`}
          >
            <Bell className="h-[17px] w-[17px]" aria-hidden="true" />
          </motion.button>

          <motion.button
            type="button"
            aria-label="Specialty client profiles"
            aria-expanded={openPopover === 'profile'}
            whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.05 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
            transition={SNAPPY_SPRING}
            onClick={() => {
              setIsMobileMenuOpen(false);
              setOpenPopover((prev) => (prev === 'profile' ? null : 'profile'));
            }}
            className={`hidden sm:inline-flex h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-full transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${rightIconClass}`}
          >
            <User className="h-[17px] w-[17px]" aria-hidden="true" />
          </motion.button>

          {/* Mobile Drawer Trigger */}
          <motion.button
            type="button"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
            onClick={() => {
              setOpenPopover(null);
              setIsMobileMenuOpen((prev) => !prev);
            }}
            className={`inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${rightIconClass}`}
          >
            {isMobileMenuOpen ? (
              <X className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </motion.button>

          <AnimatePresence>
            {openPopover === 'updates' ? (
              <motion.div
                key="popover-updates"
                role="dialog"
                aria-label="Clinical growth updates"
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
                transition={{ duration: 0.22, ease: LUXURY_EASE }}
                className="absolute right-0 top-14 w-72 rounded-2xl border border-[#E2E8F0] bg-white/95 p-4 backdrop-blur-lg shadow-[0_20px_40px_-14px_rgba(11,18,32,0.16)]"
              >
                <div className="text-xs font-bold text-[#0B1220]">
                  Q4 Practice Audit Availability
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  3 onboarding slots open this month for private clinics, dental
                  groups, and multi-site healthcare leaders.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOpenPopover(null);
                    scrollTo('#cta-strategy');
                  }}
                  className="mt-3 text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
                >
                  Reserve Growth Audit
                </button>
              </motion.div>
            ) : null}

            {openPopover === 'profile' ? (
              <motion.div
                key="popover-profile"
                role="dialog"
                aria-label="Healthcare sectors served"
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
                transition={{ duration: 0.22, ease: LUXURY_EASE }}
                className="absolute right-0 top-14 w-64 rounded-2xl border border-[#E2E8F0] bg-white/95 p-4 backdrop-blur-lg shadow-[0_20px_40px_-14px_rgba(11,18,32,0.16)]"
              >
                <div className="text-xs font-bold text-[#0B1220]">
                  Clinical Verticals
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  Dedicated growth systems for Doctors, Dentists, Physiotherapists,
                  and Medical C-Suite executives.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setOpenPopover(null);
                    scrollTo('#trusted-clinicians');
                  }}
                  className="mt-3 text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
                >
                  Explore Clinician Results
                </button>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      {/* Hairline Cobalt Scroll Progress Indicator (GPU scaleX only) */}
      {isScrolled && !prefersReducedMotion ? (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollBarScaleX, transformOrigin: '0% 50%' }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#38BDF8]"
        />
      ) : null}

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.nav
            aria-label="Mobile navigation"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: -10, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -8, scale: 0.98 }
            }
            transition={{ duration: 0.22, ease: LUXURY_EASE }}
            className="mx-4 mt-2 rounded-2xl border border-[#E2E8F0] bg-white/96 p-3 backdrop-blur-lg shadow-[0_20px_44px_-14px_rgba(11,18,32,0.18)] md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeNav === link.targetId;
                return (
                  <button
                    key={link.targetId}
                    type="button"
                    onClick={() => handleNavClick(link.targetId)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#EFF6FF] text-[#2563EB]'
                        : 'text-[#0B1220] hover:bg-slate-50'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                    ) : null}
                  </button>
                );
              })}
            </div>
            <div className="mt-2.5 border-t border-slate-100 pt-2.5">
              <button
                type="button"
                onClick={() => handleNavClick('#cta-strategy')}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#1D4ED8] cursor-pointer"
              >
                <span>Book Strategy Call</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
