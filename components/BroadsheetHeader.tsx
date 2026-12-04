'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { PROFILE } from '@/lib/portfolio-data';
import { safeHref } from '@/lib/security';

const OVERLAY_LINKS = [
  { id: 'top', label: 'Index', href: '#top' },
  { id: 'projects', label: 'Work', href: '#projects' },
  { id: 'resume', label: 'Resume', href: '#resume' },
  { id: 'photography', label: 'Hobby', href: '#photography' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

const MENU_SOCIALS = [
  { label: 'LinkedIn', href: PROFILE.linkedin },
  { label: 'GitHub', href: PROFILE.github },
  { label: 'Instagram', href: PROFILE.instagram },
  { label: 'X', href: PROFILE.twitter },
] as const;

export function BroadsheetHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('top');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavigate = (id: string, href: string) => {
    setActiveId(id);
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      {/* 1:1 Miranda Minimalist Top Bar: Location | Blackletter Masthead | 2-Line Menu */}
      <header className="no-print sticky top-0 z-40 border-b border-ink/30 bg-paper/95 backdrop-blur-[2px]">
        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-3 items-center px-5 sm:px-8">
          {/* Left: Location */}
          <span className="font-serif text-xs tracking-wide text-ink/85 whitespace-nowrap sm:text-sm">
            {PROFILE.location}
          </span>

          {/* Center: Iconic Blackletter Masthead */}
          <a
            href="#top"
            onClick={() => setActiveId('top')}
            className="justify-self-center font-blackletter text-xl tracking-normal text-ink whitespace-nowrap transition-opacity hover:opacity-75 sm:text-2xl"
          >
            {PROFILE.mastheadTitle}
          </a>

          {/* Right: 2-Line Hamburger Trigger (all nav hidden inside menu overlay) */}
          <div className="justify-self-end">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="paper-menu-overlay"
              className="group inline-flex h-11 w-11 flex-col items-end justify-center gap-[5px] text-ink cursor-pointer"
            >
              <span className="block h-[1.5px] w-7 bg-ink transition-transform duration-200 ease-out group-hover:translate-x-[-3px]" />
              <span className="block h-[1.5px] w-7 bg-ink transition-transform duration-200 ease-out group-hover:translate-x-[3px]" />
            </button>
          </div>
        </div>
      </header>

      {/* 1:1 Niccolò Miranda Fullscreen Dark Paper Curtain Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="paper-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation menu"
            initial={prefersReduced ? { opacity: 0 } : { y: '-100%' }}
            animate={prefersReduced ? { opacity: 1 } : { y: '0%' }}
            exit={prefersReduced ? { opacity: 0 } : { y: '-100%' }}
            transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
            className="no-print fixed inset-0 z-50 flex flex-col justify-between bg-ink text-paper"
          >
            {/* Overlay Top Bar */}
            <div className="mx-auto grid h-16 w-full max-w-[1440px] grid-cols-3 items-center px-5 sm:px-8">
              <span aria-hidden="true" />
              <span className="justify-self-center font-blackletter text-xl text-paper/90 whitespace-nowrap sm:text-2xl">
                {PROFILE.mastheadTitle}
              </span>
              <div className="justify-self-end">
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center text-paper/85 transition-transform duration-200 hover:rotate-90 hover:text-paper cursor-pointer"
                >
                  <X className="h-7 w-7 stroke-[1.25]" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Center Monumental Stacked Navigation Links with Rust Strikethrough Bar */}
            <nav
              aria-label="Full screen menu"
              className="flex flex-1 flex-col items-center justify-center gap-1 px-6 sm:gap-2"
            >
              {OVERLAY_LINKS.map((item, idx) => {
                const isStruck =
                  hoveredId !== null
                    ? hoveredId === item.id
                    : activeId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: prefersReduced ? 0 : 0.14 + idx * 0.055,
                      duration: 0.42,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate(item.id, item.href);
                      }}
                      onMouseEnter={() => setHoveredId(item.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setHoveredId(item.id)}
                      onBlur={() => setHoveredId(null)}
                      className="relative inline-block px-3 py-0.5 font-display text-[clamp(3.6rem,10.5vh,7.6rem)] font-bold uppercase leading-[0.86] tracking-[-0.02em] text-paper transition-opacity duration-150 hover:opacity-100"
                    >
                      <span>{item.label}</span>
                      <motion.span
                        aria-hidden="true"
                        initial={false}
                        animate={{ scaleX: isStruck ? 1 : 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="pointer-events-none absolute left-0 right-0 top-[46%] h-[6px] origin-left bg-vermilion sm:h-[8px]"
                      />
                    </a>
                  </motion.div>
                );
              })}
            </nav>

            {/* Bottom Centered Socials Row (matching reference screenshot) */}
            <div className="pb-8 pt-4 text-center">
              <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-display text-xs font-semibold uppercase tracking-[0.14em] text-paper/80 sm:text-sm">
                {MENU_SOCIALS.map((social, idx) => (
                  <span key={social.label} className="inline-flex items-center gap-3">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-paper/45">
                        ·
                      </span>
                    )}
                    <a
                      href={safeHref(social.href)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-vermilion"
                    >
                      {social.label}
                    </a>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
