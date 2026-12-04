'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '@/lib/portfolio-data';
import { PaperLink } from '@/components/PaperTransitionContext';

export function FrontPageHero() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="top" className="no-print border-b border-ink/30">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Minimal Broadsheet Dateline */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/25 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
          <span>No. 01 · Paper Edition</span>
          <span>Cybersecurity · Cloud · Web Apps</span>
        </div>

        {/* Monumental Overlapping Name + Attached Monochromatic Cutout Portrait */}
        <div className="relative flex flex-col items-center justify-end overflow-hidden border-b border-ink/35 pt-6 sm:pt-8 md:pt-10">
          {/* Layer 1 (Back): Monumental Edge-to-Edge Name Typography */}
          <div className="relative z-0 w-full select-none">
            <h1 className="font-display text-[clamp(3.6rem,14.6vw,13.6rem)] font-bold uppercase leading-[0.82] tracking-[-0.025em] text-ink text-center">
              {PROFILE.monogram}
            </h1>
          </div>

          {/* Layer 2 (Front): Attached Transparent-BG Portrait in Monochrome Overlapping Name */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 -mt-[14vw] w-[clamp(250px,56vw,430px)] sm:-mt-[11.5vw] sm:w-[clamp(290px,44vw,430px)] lg:-mt-[9.6rem] lg:w-[430px]"
          >
            <div className="relative aspect-[1085/1450] w-full">
              <Image
                src="/assets/aistudio/BG_Remove_ee55105a.png"
                alt="Monochrome portrait of Md. Emrul Hossain"
                fill
                sizes="(max-width: 640px) 75vw, (max-width: 1024px) 45vw, 430px"
                priority
                referrerPolicy="no-referrer"
                className="object-contain object-bottom grayscale contrast-[1.08] brightness-[1.03] drop-shadow-[0_14px_24px_rgba(27,27,25,0.2)]"
              />
            </div>
          </motion.div>

          {/* Grounded Broadsheet Captions (Desktop) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 hidden items-end justify-between md:flex">
            <div className="border-l-2 border-ink pl-3">
              <p className="font-display text-lg font-bold uppercase leading-tight tracking-tight text-ink">
                {PROFILE.fullName}
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                {PROFILE.tryhackmeRank} · {PROFILE.degreeShort}
              </p>
            </div>

            <PaperLink
              href="/work"
              className="pointer-events-auto group inline-flex min-h-[44px] items-center gap-2 border border-ink/45 bg-paper/90 px-5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              <span>Work</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </PaperLink>
          </div>
        </div>

        {/* Mobile Caption Strip */}
        <div className="flex items-center justify-between gap-4 border-b border-ink/25 py-3.5 md:hidden">
          <div>
            <p className="font-display text-base font-bold uppercase tracking-tight text-ink">
              {PROFILE.fullName}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              {PROFILE.tryhackmeRank} · {PROFILE.location}
            </p>
          </div>
          <PaperLink
            href="/work"
            className="inline-flex min-h-[40px] items-center gap-1.5 border border-ink/45 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink"
          >
            <span>Work</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </PaperLink>
        </div>

        {/* Minimal Editorial Manifesto Band (Zero Explaining Fluff) */}
        <div className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-12 lg:gap-0 lg:py-14">
          <div className="flex flex-col justify-between lg:col-span-5 lg:border-r lg:border-ink/25 lg:pr-10">
            <div className="space-y-0.5">
              <p className="font-display text-4xl font-bold uppercase leading-[0.88] tracking-tight text-ink sm:text-5xl">
                Cybersecurity
              </p>
              <p className="font-display text-5xl font-bold uppercase leading-[0.88] tracking-tight text-ink sm:text-6xl">
                Builder!
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              <PaperLink
                href="/work"
                className="inline-flex min-h-[44px] items-center border border-ink bg-ink px-5 py-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-vermilion hover:border-vermilion"
              >
                Work
              </PaperLink>
              <PaperLink
                href="/resume"
                className="inline-flex min-h-[44px] items-center border border-ink/45 px-5 py-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Resume
              </PaperLink>
              <PaperLink
                href="/hobby"
                className="inline-flex min-h-[44px] items-center border border-ink/45 px-5 py-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Hobby
              </PaperLink>
              <PaperLink
                href="/contact"
                className="inline-flex min-h-[44px] items-center border border-ink/45 px-5 py-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Contact
              </PaperLink>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7 lg:pl-10">
            <div className="space-y-1">
              <p className="font-display text-[clamp(2.4rem,5.2vw,4.7rem)] font-bold uppercase leading-[0.91] tracking-tight text-ink">
                Cybersecurity Analyst
              </p>
              <p className="font-display text-[clamp(2.4rem,5.2vw,4.7rem)] font-bold uppercase leading-[0.91] tracking-tight text-ink">
                Cloud &amp; DevSecOps
              </p>
              <p className="font-display text-[clamp(2.4rem,5.2vw,4.7rem)] font-bold uppercase leading-[0.91] tracking-tight text-ink">
                Web Software
              </p>
              <p className="font-display text-[clamp(2.4rem,5.2vw,4.7rem)] font-bold uppercase leading-[0.91] tracking-tight text-ink underline decoration-ink/35 decoration-2 underline-offset-8">
                Based in Dhaka, BD.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
