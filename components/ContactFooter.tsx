'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '@/lib/portfolio-data';
import { safeHref } from '@/lib/security';

export function ContactSection() {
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
    <section id="contact" className="no-print py-10 sm:py-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Giant Reverse-Ink Banner */}
        <div className="bg-ink px-4 pt-5 pb-3 sm:px-8 sm:pt-7 sm:pb-5">
          <h1 className="font-display text-[clamp(3.8rem,13.6vw,12.6rem)] font-bold uppercase leading-[0.82] tracking-[-0.025em] text-paper text-center">
            Contact
          </h1>
        </div>

        {/* Minimal Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/30 py-6">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            {PROFILE.locationFull}
          </span>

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

        {/* Direct Social Channels Grid */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-ink/25 border-b border-ink/25 sm:grid-cols-2 lg:grid-cols-3 lg:divide-y-0">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={safeHref(link.href)}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="group flex min-h-[124px] flex-col justify-between border-ink/25 p-6 transition-colors duration-150 hover:bg-vellum/70 lg:border-b lg:border-r lg:[&:nth-child(3n)]:border-r-0"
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
              <span className="mt-5 font-serif text-lg font-medium text-ink break-all group-hover:text-vermilion">
                {link.handle}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
