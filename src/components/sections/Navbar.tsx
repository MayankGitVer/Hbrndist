import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bell, Phone, User } from 'lucide-react';
import { useSmoothScroll } from '@/src/components/layout/SmoothScrollProvider';
import { NAV_LINKS } from '@/src/data/wireframeData';

export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const [activeNav, setActiveNav] = useState<string>(NAV_LINKS[0].targetId);
  const [openPopover, setOpenPopover] = useState<'updates' | 'profile' | null>(null);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (targetId: string) => {
    setActiveNav(targetId);
    setOpenPopover(null);
    scrollTo(targetId);
  };

  const rightIconClass = isScrolled
    ? 'border border-[#E2E8F0] bg-white/95 text-[#0B1220] shadow-[0_6px_16px_-4px_rgba(11,18,32,0.12),inset_0_1px_2px_rgba(255,255,255,1)] hover:border-[#2563EB]/40 hover:text-[#2563EB]'
    : 'border border-[#E2E8F0] bg-white/90 text-[#0B1220] shadow-xs lg:border-white/55 lg:bg-transparent lg:text-white lg:hb-glass-coin-btn';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled
          ? 'h-16 border-b border-[#0B1220]/[0.07] bg-white/92 backdrop-blur-md'
          : 'h-16 lg:h-[92px] lg:pt-2 bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-3 px-6 md:gap-6 md:px-10 lg:px-14">
        {/* Left group: Logo + Architectural Squircle Nav ending cleanly before the blue seam */}
        <div className="flex items-center gap-5 lg:gap-8">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setOpenPopover(null);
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
              {/* Pulse rhythm line in Cobalt Blue */}
              <path
                d="M2.5 14H6.5L8.8 8.5L11.6 18.5L14.4 11L16.2 14H20"
                stroke="#2563EB"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Medical plus accent in Emerald Green */}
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

          {/* Center-left: Concentric squircle navigation bar matching reference rounding (16px outer / 10px inner) */}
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
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.targetId);
                  }}
                  className={`relative rounded-[10px] px-3.5 py-1.5 text-[12.5px] font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isActive
                      ? 'font-semibold text-[#0B1220]'
                      : 'text-[#475569] hover:text-[#0B1220]'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="navbar-active-capsule"
                      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                      className="absolute inset-0 rounded-[10px] bg-white border border-[#E2E8F0]/90 shadow-[0_2px_8px_-2px_rgba(11,18,32,0.08)]"
                    />
                  ) : null}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right: Three 3D frosted-glass domed circular buttons inset cleanly inside top-right corner of blue panel */}
        <div className="relative flex items-center gap-2.5 lg:gap-3 lg:pr-1 shrink-0">
          <button
            type="button"
            aria-label="Schedule discovery call"
            onClick={() => {
              setOpenPopover(null);
              scrollTo('#cta-strategy');
            }}
            className={`inline-flex h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${rightIconClass}`}
          >
            <Phone className="h-[17px] w-[17px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Clinical growth updates"
            aria-expanded={openPopover === 'updates'}
            onClick={() =>
              setOpenPopover((prev) => (prev === 'updates' ? null : 'updates'))
            }
            className={`inline-flex h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${rightIconClass}`}
          >
            <Bell className="h-[17px] w-[17px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Specialty client profiles"
            aria-expanded={openPopover === 'profile'}
            onClick={() =>
              setOpenPopover((prev) => (prev === 'profile' ? null : 'profile'))
            }
            className={`inline-flex h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${rightIconClass}`}
          >
            <User className="h-[17px] w-[17px]" aria-hidden="true" />
          </button>

          <AnimatePresence>
            {openPopover === 'updates' ? (
              <motion.div
                key="popover-updates"
                role="dialog"
                aria-label="Clinical growth updates"
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-0 top-14 w-72 rounded-2xl border border-[#E2E8F0] bg-white/95 p-4 backdrop-blur-lg shadow-[0_20px_40px_-14px_rgba(11,18,32,0.16)]"
              >
                <div className="text-xs font-bold text-[#0B1220]">
                  Q4 Practice Audit Availability
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  3 onboarding slots open this month for private clinics, dental groups,
                  and multi-site healthcare leaders.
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
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-0 top-14 w-64 rounded-2xl border border-[#E2E8F0] bg-white/95 p-4 backdrop-blur-lg shadow-[0_20px_40px_-14px_rgba(11,18,32,0.16)]"
              >
                <div className="text-xs font-bold text-[#0B1220]">
                  Clinical Verticals
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  Dedicated growth systems for Doctors, Dentists, Physiotherapists, and
                  Medical C-Suite executives.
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
    </header>
  );
}
