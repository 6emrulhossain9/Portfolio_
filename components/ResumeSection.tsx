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
    <section id="resume" className="border-b border-ink/25 py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Miranda Section Header */}
        <div className="flex flex-col gap-6 border-b border-ink/25 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              02 · Unified Generic Curriculum Vitae
            </p>
            <h2 className="mt-2 font-display text-[clamp(3.2rem,8.5vw,7.5rem)] font-bold uppercase leading-[0.86] tracking-tight text-ink">
              The Resume
            </h2>
          </div>

          <div className="no-print flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Highlight resume capabilities by focus"
              className="flex flex-wrap items-center gap-1 border border-ink/25 bg-vellum p-1"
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
                      active
                        ? 'bg-ink text-paper'
                        : 'text-ink/75 hover:text-ink'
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

        {/* Printable Identity Masthead Strip */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ink/25 py-5">
          <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-ink sm:text-3xl">
            {PROFILE.fullName}
          </h3>
          <p className="font-mono text-xs text-ink-muted tabular-nums">
            {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
          </p>
        </div>

        {/* Broadsheet 2-Column Unified Dossier */}
        <div className="grid grid-cols-1 gap-10 pt-8 lg:grid-cols-12 lg:gap-0">
          {/* Left 7 Columns: Summary, Experience, Practice, Education */}
          <div className="space-y-10 lg:col-span-7 lg:border-r lg:border-ink/25 lg:pr-10">
            {/* Summary */}
            <div>
              <h4 className="font-display text-lg font-bold uppercase tracking-[0.08em] text-ink">
                Profile
              </h4>
              <p className="mt-2.5 max-w-[64ch] font-serif text-base leading-relaxed text-ink">
                {UNIFIED_RESUME.summary}
              </p>
            </div>

            {/* Experience & Volunteering */}
            <div className="border-t border-ink/20 pt-8">
              <h4 className="font-display text-lg font-bold uppercase tracking-[0.08em] text-ink">
                Experience &amp; Volunteering
              </h4>
              <div className="mt-4 divide-y divide-ink/15">
                {UNIFIED_RESUME.experience.map((item) => (
                  <div key={item.role} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-serif text-base font-semibold text-ink">
                        {item.role}
                      </p>
                      <span className="font-mono text-xs text-ink-muted tabular-nums">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-xs text-ink-muted">
                      {item.organization}
                    </p>
                    <p className="mt-2 max-w-[62ch] font-serif text-sm leading-relaxed text-ink/90">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Security & Technical Practice */}
            <div className="border-t border-ink/20 pt-8">
              <h4 className="font-display text-lg font-bold uppercase tracking-[0.08em] text-ink">
                Technical Practice &amp; Labs
              </h4>
              <div className="mt-4 divide-y divide-ink/15">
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
                    <ul className="mt-2 space-y-1.5 font-serif text-sm leading-relaxed text-ink/90">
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

            {/* Education */}
            <div className="border-t border-ink/20 pt-8">
              <h4 className="font-display text-lg font-bold uppercase tracking-[0.08em] text-ink">
                Education
              </h4>
              <div className="mt-4 divide-y divide-ink/15">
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

          {/* Right 5 Columns: Core Capabilities, Certifications Ledger, Reference */}
          <div className="space-y-10 lg:col-span-5 lg:pl-10">
            {/* Core Capabilities */}
            <div>
              <h4 className="font-display text-lg font-bold uppercase tracking-[0.08em] text-ink">
                Core Capabilities
              </h4>
              <div className="mt-4 divide-y divide-ink/15">
                {UNIFIED_RESUME.skillGroups.map((group) => {
                  const highlighted = matchesResumeFocus(group, focus);
                  return (
                    <div
                      key={group.label}
                      className={`py-3.5 first:pt-0 last:pb-0 transition-opacity duration-150 ${
                        highlighted ? 'opacity-100' : 'opacity-40'
                      }`}
                    >
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-vermilion">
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

            {/* Certifications Ledger */}
            <div className="border-t border-ink/20 pt-8">
              <div className="flex items-baseline justify-between">
                <h4 className="font-display text-lg font-bold uppercase tracking-[0.08em] text-ink">
                  Certifications
                </h4>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {UNIFIED_RESUME.certifications.length} Total
                </span>
              </div>
              <div className="mt-4 divide-y divide-ink/15">
                {UNIFIED_RESUME.certifications.map((cert) => (
                  <div
                    key={`${cert.title}-${cert.issuer}`}
                    className="flex items-baseline justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="font-serif text-sm font-medium text-ink">
                        {cert.title}
                      </p>
                      <p className="font-mono text-[11px] text-ink-muted">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-ink-muted whitespace-nowrap shrink-0 tabular-nums">
                      {cert.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reference */}
            <div className="border-t border-ink/20 pt-8">
              <h4 className="font-display text-lg font-bold uppercase tracking-[0.08em] text-ink">
                Reference
              </h4>
              <p className="mt-2 font-serif text-sm font-semibold text-ink">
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
