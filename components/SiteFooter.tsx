'use client';

import { PROFILE } from '@/lib/portfolio-data';
import { safeHref } from '@/lib/security';
import { PaperLink } from '@/components/PaperTransitionContext';

const MARQUEE_REPEATS = [0, 1, 2, 3];

export function SiteFooter() {
  return (
    <div className="no-print mt-auto">
      {/* 1:1 Niccolò Miranda Horizontal Marquee Ribbon */}
      <div
        aria-label="Contact invitation marquee"
        className="marquee-container overflow-hidden border-y border-ink/30 py-6 sm:py-7"
      >
        <div className="marquee-track">
          {[0, 1].map((groupIdx) => (
            <div
              key={groupIdx}
              aria-hidden={groupIdx === 1}
              className="flex items-center gap-8 pr-8"
            >
              {MARQUEE_REPEATS.map((item) => (
                <div key={item} className="flex items-center gap-6 shrink-0">
                  <span className="font-serif text-3xl tracking-tight text-ink sm:text-5xl">
                    Let&apos;s create something together
                  </span>
                  <PaperLink
                    href="/contact"
                    tabIndex={groupIdx === 1 ? -1 : 0}
                    className="rounded-[2px] bg-ink px-4 py-1.5 font-display text-2xl font-bold uppercase tracking-wide text-paper transition-colors duration-150 hover:bg-vermilion sm:text-3xl"
                  >
                    Email Me
                  </PaperLink>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 1:1 Miranda Colophon Footer with Small Inspiration Credit */}
      <footer className="py-7">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-display text-lg font-bold uppercase tracking-tight text-ink">
              Emrul©
            </span>
            <span aria-hidden="true" className="text-ink-muted">
              ·
            </span>
            <span className="font-mono text-xs text-ink-muted">
              {PROFILE.locationFull}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-sm font-semibold uppercase tracking-[0.08em] text-ink">
            <a
              href={safeHref(PROFILE.linkedin)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-vermilion"
            >
              LinkedIn
            </a>
            <span aria-hidden="true" className="text-ink/40">
              ·
            </span>
            <a
              href={safeHref(PROFILE.github)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-vermilion"
            >
              GitHub
            </a>
            <span aria-hidden="true" className="text-ink/40">
              ·
            </span>
            <a
              href={safeHref(PROFILE.instagram)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-vermilion"
            >
              Instagram
            </a>
            <span aria-hidden="true" className="text-ink/40">
              ·
            </span>
            <a
              href={safeHref(PROFILE.twitter)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-vermilion"
            >
              X
            </a>
          </div>
        </div>

        <div className="mx-auto mt-3 max-w-[1440px] px-5 sm:px-8">
          <p className="font-mono text-[11px] text-ink-muted/85">
            Design inspired by{' '}
            <a
              href="https://www.niccolomiranda.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-ink/35 underline-offset-2 hover:text-ink"
            >
              Niccolò Miranda
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
