'use client';

import { useState } from 'react';
import { Printer } from 'lucide-react';
import {
  PROFILE,
  ResumeFocus,
  UNIFIED_RESUME,
} from '@/lib/portfolio-data';
import { matchesResumeFocus } from '@/lib/portfolio-logic';

const FOCUS_OPTIONS: ResumeFocus[] = [
  'All',
  'Cybersecurity',
  'Cloud & DevOps',
  'Engineering',
];

export function ResumeSection() {
  const [focus, setFocus] = useState<ResumeFocus>('All');

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <section id="resume" className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* 1:1 Niccolò Miranda /about Giant Reverse-Ink Banner */}
        <div className="bg-ink px-4 pt-5 pb-3 sm:px-8 sm:pt-7 sm:pb-5">
          <h1 className="font-display text-[clamp(3.8rem,13.6vw,12.6rem)] font-bold uppercase leading-[0.82] tracking-[-0.025em] text-paper text-center">
            The Resume
          </h1>
        </div>

        {/* 1:1 Miranda /about Bold Editorial Lead with ✕ ✕ ✕ Marks */}
        <div className="border-b border-ink/30 py-8 sm:py-10">
          <p className="max-w-[34ch] font-serif text-[clamp(1.65rem,3.4vw,3.1rem)] leading-[1.15] tracking-tight text-ink">
            <span aria-hidden="true" className="mr-3 font-display text-ink">
              ✕ ✕ ✕
            </span>
            {PROFILE.editorialLead}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs text-ink-muted tabular-nums">
              {PROFILE.fullName} · {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
            </p>

            <div className="no-print flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Filter capabilities"
                className="flex flex-wrap items-center gap-1 border border-ink/30 bg-vellum/80 p-1"
              >
                {FOCUS_OPTIONS.map((option) => {
                  const active = focus === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFocus(option)}
                      className={`min-h-[38px] px-3.5 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        active ? 'bg-ink text-paper' : 'text-ink/75 hover:text-ink'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink px-5 py-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-ink hover:text-paper cursor-pointer"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Save PDF</span>
              </button>
            </div>
          </div>
        </div>

        {/* 1:1 Miranda /about Work Experience Horizontal Row */}
        <div className="border-b border-ink/30 py-10">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            Work Experience
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {UNIFIED_RESUME.experience.map((item) => (
              <div
                key={item.role}
                className="flex flex-col justify-between border border-ink/30 bg-vellum/45 p-6"
              >
                <div>
                  <h3 className="font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight text-ink">
                    {item.role}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-vermilion tabular-nums">
                    {item.period}
                  </p>
                </div>
                <div className="mt-5 border-t border-ink/20 pt-3">
                  <p className="font-mono text-xs text-ink">{item.organization}</p>
                  <p className="mt-1 font-serif text-sm text-ink-muted">{item.note}</p>
                </div>
              </div>
            ))}

            <div className="flex flex-col justify-between border border-ink/30 bg-ink p-6 text-paper">
              <div>
                <h3 className="font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight">
                  TryHackMe Labs
                </h3>
                <p className="mt-2 font-mono text-xs text-vermilion tabular-nums">
                  Nov 2024 – Present
                </p>
              </div>
              <div className="mt-5 border-t border-paper/20 pt-3">
                <p className="font-mono text-xs text-paper">Top 5% Profile</p>
                <p className="mt-1 font-serif text-sm text-paper/80">
                  W1seGuy · Pickle Rick · Neighbour · OWASP Top 10
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Broadsheet 2-Column Unified Dossier */}
        <div className="grid grid-cols-1 gap-10 pt-10 lg:grid-cols-12 lg:gap-0">
          {/* Left 6 Columns: Core Capabilities, Practice, Education */}
          <div className="space-y-10 lg:col-span-6 lg:border-r lg:border-ink/25 lg:pr-10">
            <div>
              <h2 className="font-display text-2xl font-bold uppercase tracking-[0.06em] text-ink">
                Core Capabilities
              </h2>
              <div className="mt-4 divide-y divide-ink/20">
                {UNIFIED_RESUME.skillGroups.map((group) => {
                  const highlighted = matchesResumeFocus(group, focus);
                  return (
                    <div
                      key={group.label}
                      className={`py-4 first:pt-0 last:pb-0 transition-opacity duration-150 ${
                        highlighted ? 'opacity-100' : 'opacity-35'
                      }`}
                    >
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-vermilion">
                        {group.label}
                      </p>
                      <p className="mt-1.5 font-serif text-sm leading-relaxed text-ink">
                        {group.items.join(' · ')}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-ink/25 pt-8">
              <h2 className="font-display text-2xl font-bold uppercase tracking-[0.06em] text-ink">
                Technical Practice
              </h2>
              <div className="mt-4 divide-y divide-ink/20">
                {UNIFIED_RESUME.practice.map((item) => (
                  <div key={item.title} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-serif text-base font-semibold text-ink">
                        {item.title}
                      </p>
                      <span className="font-mono text-xs text-ink-muted tabular-nums">
                        {item.period}
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1 font-serif text-sm text-ink/90">
                      {item.highlights.map((line) => (
                        <li key={line} className="flex gap-2.5">
                          <span aria-hidden="true" className="text-vermilion">
                            —
                          </span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-ink/25 pt-8">
              <h2 className="font-display text-2xl font-bold uppercase tracking-[0.06em] text-ink">
                Education
              </h2>
              <div className="mt-4 divide-y divide-ink/20">
                {UNIFIED_RESUME.education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="font-serif text-base font-semibold text-ink">
                        {edu.institution}
                      </p>
                      <p className="font-serif text-sm text-ink-muted">
                        {edu.degree}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 6 Columns: 1:1 Miranda Numbered Publications/Certifications Ledger + Reference */}
          <div className="space-y-10 lg:col-span-6 lg:pl-10">
            <div>
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-2xl font-bold uppercase tracking-[0.06em] text-ink">
                  Certifications
                </h2>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {UNIFIED_RESUME.certifications.length} Total
                </span>
              </div>

              <ol className="mt-4 divide-y divide-ink/20 border-t border-ink/20">
                {UNIFIED_RESUME.certifications.map((cert, idx) => (
                  <li
                    key={`${cert.title}-${cert.issuer}`}
                    className="flex items-center gap-4 py-3 transition-colors hover:bg-vellum/45"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/40 font-mono text-xs font-semibold text-ink tabular-nums">
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                        {cert.issuer} — {cert.date}
                      </p>
                      <p className="font-display text-xl font-bold uppercase leading-tight tracking-tight text-ink truncate">
                        {cert.title}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-ink/25 pt-8">
              <h2 className="font-display text-2xl font-bold uppercase tracking-[0.06em] text-ink">
                Reference
              </h2>
              <p className="mt-3 font-serif text-base font-semibold text-ink">
                {UNIFIED_RESUME.reference.name}
              </p>
              <p className="font-serif text-sm text-ink-muted">
                {UNIFIED_RESUME.reference.role}
              </p>
              <p className="mt-1 font-mono text-xs text-ink-muted">
                {UNIFIED_RESUME.reference.contact}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
