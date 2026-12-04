'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '@/lib/portfolio-data';
import { safeHref } from '@/lib/security';

const MARQUEE_REPEATS = [0, 1, 2, 3];

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div id="contact" className="no-print">
      {/* Iconic Niccolò Miranda Horizontal Marquee Ribbon */}
      <div
        aria-label="Contact invitation marquee"
        className="marquee-container overflow-hidden border-b border-ink/30 py-6 sm:py-7"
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
                  <a
                    href={`mailto:${PROFILE.email}`}
                    tabIndex={groupIdx === 1 ? -1 : 0}
                    className="rounded-[2px] bg-ink px-4 py-1.5 font-display text-2xl font-bold uppercase tracking-wide text-paper transition-colors duration-150 hover:bg-vermilion sm:text-3xl"
                  >
                    Email Me
                  </a>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Contact & Social Directory */}
      <section className="border-b border-ink/30 py-14 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="flex flex-col gap-6 border-b border-ink/25 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                04 · Direct Channels
              </p>
              <h2 className="mt-2 font-display text-[clamp(3.2rem,8.5vw,7.5rem)] font-bold uppercase leading-[0.86] tracking-tight text-ink">
                Contact
              </h2>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink px-5 py-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-ink hover:text-paper cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 divide-y divide-ink/25 border-b border-ink/25 sm:grid-cols-2 lg:grid-cols-3 lg:divide-y-0">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={safeHref(link.href)}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="group flex min-h-[112px] flex-col justify-between border-ink/20 p-5 transition-colors duration-150 hover:bg-vellum/70 lg:border-b lg:border-r lg:[&:nth-child(3n)]:border-r-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
                    {link.label}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-vermilion"
                    aria-hidden="true"
                  />
                </div>
                <span className="mt-4 font-serif text-base font-medium text-ink break-all group-hover:text-vermilion">
                  {link.handle}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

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
