'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Plus, Trash2, X } from 'lucide-react';
import {
  INITIAL_PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '@/lib/portfolio-data';
import {
  filterProjects,
  NewProjectDraft,
  ProjectFilter,
  validateNewProjectInput,
} from '@/lib/portfolio-logic';
import { safeHref } from '@/lib/security';

const STORAGE_KEY = 'emrul_portfolio_projects_v3';
const STORAGE_EVENT = 'emrul-projects-updated';
const FILTERS: ProjectFilter[] = ['All', 'Web Apps', 'Systems', 'Security'];
const CATEGORIES: ProjectCategory[] = ['Web Apps', 'Systems', 'Security'];

const EMPTY_DRAFT: NewProjectDraft = {
  title: '',
  category: 'Web Apps',
  year: '2026',
  summary: '',
  stackText: '',
  liveUrl: '',
  repoUrl: '',
};

function subscribeProjects(onStoreChange: () => void) {
  const handler = () => onStoreChange();
  window.addEventListener('storage', handler);
  window.addEventListener(STORAGE_EVENT, handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(STORAGE_EVENT, handler);
  };
}

function getProjectsSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || '[]';
  } catch {
    return '[]';
  }
}

function getServerProjectsSnapshot(): string {
  return '[]';
}

export function ProjectsSection() {
  const prefersReduced = useReducedMotion();
  const rawCustomJson = useSyncExternalStore(
    subscribeProjects,
    getProjectsSnapshot,
    getServerProjectsSnapshot
  );

  const customProjects: ProjectItem[] = (() => {
    try {
      const parsed = JSON.parse(rawCustomJson);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (item): item is ProjectItem =>
          Boolean(item && typeof item.id === 'string' && item.isUserAdded)
      );
    } catch {
      return [];
    }
  })();

  const projects = [...customProjects, ...INITIAL_PROJECTS];
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [expandedId, setExpandedId] = useState<string>(INITIAL_PROJECTS[0].id);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [draft, setDraft] = useState<NewProjectDraft>(EMPTY_DRAFT);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const visibleProjects = filterProjects(projects, activeFilter);
  const activeSpineId = visibleProjects.some((p) => p.id === expandedId)
    ? expandedId
    : visibleProjects[0]?.id ?? '';

  useEffect(() => {
    if (!selectedProject && !addModalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
        setAddModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, addModalOpen]);

  const persistCustomProjects = (nextCustom: ProjectItem[]) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCustom));
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignore storage write errors
    }
  };

  const handleAddSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateNewProjectInput(draft);
    if (!result.ok || !result.project) {
      setErrors(result.errors);
      return;
    }

    persistCustomProjects([result.project, ...customProjects]);
    setExpandedId(result.project.id);
    setDraft(EMPTY_DRAFT);
    setErrors({});
    setAddModalOpen(false);
    setActiveFilter('All');
  };

  const handleRemoveUserProject = (id: string) => {
    const nextCustom = customProjects.filter((item) => item.id !== id);
    persistCustomProjects(nextCustom);
    if (selectedProject?.id === id) {
      setSelectedProject(null);
    }
  };

  return (
    <section id="projects" className="no-print py-10 sm:py-14">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* 1:1 Niccolò Miranda /work Split: Featured Work Banner + Stamp | Vertical Accordion Spines */}
        <div className="grid grid-cols-1 border-b border-ink/30 pb-12 lg:grid-cols-12 lg:gap-0">
          {/* Left 5 Columns: Stacked FEATURED / WORK Banners + Perforated Postage Stamp + Oval CTA */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:border-r lg:border-ink/30 lg:pr-8">
            <div>
              <div className="bg-ink px-4 pt-4 pb-2 sm:px-6 sm:pt-5 sm:pb-3">
                <h1 className="font-display text-[clamp(3.6rem,7.2vw,6.8rem)] font-bold uppercase leading-[0.84] tracking-[-0.025em] text-paper">
                  Featured
                </h1>
              </div>

              <div className="mt-2.5 flex items-stretch gap-3">
                <div className="flex flex-1 items-center bg-ink px-4 pt-4 pb-2 sm:px-6 sm:pt-5 sm:pb-3">
                  <span className="font-display text-[clamp(3.6rem,7.2vw,6.8rem)] font-bold uppercase leading-[0.84] tracking-[-0.025em] text-paper">
                    Work
                  </span>
                </div>

                {/* Authentic Miranda Perforated Sunburst Postage Stamp */}
                <div className="postage-stamp flex w-28 shrink-0 flex-col items-center justify-between border border-dashed border-ink/45 p-2.5 text-center sm:w-32">
                  <div className="relative flex h-12 w-full items-end justify-center overflow-hidden">
                    <div className="stamp-spin h-16 w-16 rounded-full border-2 border-dashed border-vermilion/85" />
                  </div>
                  <div className="w-full border-t border-ink/25 pt-1.5">
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink">
                      EMRUL
                    </p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted tabular-nums">
                      ED · 2026
                    </p>
                  </div>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Filter projects"
                  className="flex flex-wrap items-center gap-1 border border-ink/30 bg-vellum/80 p-1"
                >
                  {FILTERS.map((filter) => {
                    const active = activeFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveFilter(filter)}
                        className={`min-h-[38px] px-3.5 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                          active ? 'bg-ink text-paper' : 'text-ink/75 hover:text-ink'
                        }`}
                      >
                        {filter}
                      </button>
                    );
                  })}
                </div>

                <span className="font-mono text-xs uppercase text-ink-muted tabular-nums">
                  {String(visibleProjects.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Signature Niccolò Miranda Oval Sliding-Arrow CTA */}
            <div className="mt-8">
              <button
                type="button"
                onClick={() => {
                  setErrors({});
                  setAddModalOpen(true);
                }}
                aria-label="Add Project"
                className="group relative flex h-20 w-full items-center justify-center overflow-hidden rounded-[50%] border border-ink/60 bg-vellum/50 transition-colors duration-200 hover:bg-vellum cursor-pointer sm:h-24"
              >
                <span className="inline-flex items-center gap-2 font-display text-3xl font-bold uppercase tracking-tight text-ink transition-transform duration-300 ease-out group-hover:translate-x-[170%] sm:text-4xl">
                  <Plus className="h-6 w-6 stroke-[2.2]" aria-hidden="true" />
                  <span>Add Project</span>
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex -translate-x-full items-center justify-center text-ink transition-transform duration-300 ease-out group-hover:translate-x-0"
                >
                  <ArrowRight className="h-10 w-10 stroke-[1.6]" />
                </span>
              </button>
            </div>
          </div>

          {/* Right 7 Columns (Desktop): 1:1 Miranda Vertical Spine Accordion */}
          <div className="mt-8 hidden min-h-[540px] lg:mt-0 lg:col-span-7 lg:flex lg:divide-x lg:divide-ink/30 lg:pl-6">
            {visibleProjects.map((project) => {
              const isExpanded = project.id === activeSpineId;
              return (
                <motion.div
                  key={project.id}
                  layout={!prefersReduced}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex overflow-hidden transition-[flex-grow] duration-500 ease-out ${
                    isExpanded ? 'flex-[5] bg-vellum/45' : 'flex-[0.85] hover:bg-vellum/35'
                  }`}
                >
                  {isExpanded ? (
                    <div className="flex h-full w-full flex-col justify-between p-5">
                      <div>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          aria-label={`Inspect ${project.title}`}
                          className="group relative block aspect-[16/10] w-full overflow-hidden border border-ink/35 bg-linen cursor-pointer"
                        >
                          <Image
                            src={project.imageSrc}
                            alt={`${project.title} homepage`}
                            fill
                            sizes="(max-width: 1280px) 45vw, 560px"
                            referrerPolicy="no-referrer"
                            className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                          />
                        </button>

                        <div className="mt-5 flex items-baseline justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <h2 className="font-display text-4xl font-bold uppercase leading-none tracking-tight text-ink truncate">
                              {project.title}
                            </h2>
                            {project.badge && (
                              <span className="rounded-[2px] bg-vermilion px-1.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-wider text-paper shrink-0">
                                {project.badge}
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-xs text-ink-muted tabular-nums shrink-0">
                            {project.year}
                          </span>
                        </div>

                        <p className="mt-2 font-serif text-base text-ink/90">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink/25 pt-4">
                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                          {project.stack.join(' · ')}
                        </span>

                        <div className="flex items-center gap-3">
                          {project.liveUrl && (
                            <a
                              href={safeHref(project.liveUrl)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[40px] items-center gap-1 rounded-[2px] bg-ink px-3.5 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-paper transition-colors hover:bg-vermilion"
                            >
                              <span>Live</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                          {project.repoUrl && (
                            <a
                              href={safeHref(project.repoUrl)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[40px] items-center gap-1 border border-ink/40 px-3.5 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-paper"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setExpandedId(project.id)}
                      aria-label={`Expand ${project.title}`}
                      className="flex h-full w-full flex-col items-center justify-between py-5 px-2 cursor-pointer"
                    >
                      <span className="writing-vertical font-display text-3xl font-bold uppercase tracking-tight text-ink transition-colors hover:text-vermilion xl:text-4xl">
                        {project.title}
                      </span>

                      <div className="flex flex-col items-center gap-2">
                        {project.badge && (
                          <span className="writing-vertical rounded-[2px] bg-vermilion px-1 py-1.5 font-display text-[10px] font-bold uppercase tracking-wider text-paper">
                            {project.badge}
                          </span>
                        )}
                        <span className="writing-vertical font-mono text-xs text-ink-muted tabular-nums">
                          {project.year}
                        </span>
                      </div>
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Full Broadsheet Homepage Gallery Grid (Every Project Displays Its Real Homepage Screenshot) */}
        {visibleProjects.length === 0 ? (
          <div className="py-16 text-center">
            <button
              type="button"
              onClick={() => setActiveFilter('All')}
              className="inline-flex min-h-[44px] items-center border border-ink px-5 py-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:bg-ink hover:text-paper cursor-pointer"
            >
              Show All
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {visibleProjects.map((project, index) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between border border-ink/30 bg-vellum/45 p-5 transition-colors duration-150 hover:border-ink"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.title}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden border border-ink/30 bg-linen cursor-pointer"
                  >
                    <Image
                      src={project.imageSrc}
                      alt={`${project.title} homepage`}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                    />
                  </button>

                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-xs text-vermilion tabular-nums shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-ink truncate sm:text-3xl">
                        {project.title}
                      </h3>
                      {project.badge && (
                        <span className="rounded-[2px] bg-vermilion px-1.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider text-paper shrink-0">
                          {project.badge}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-xs text-ink-muted tabular-nums shrink-0">
                      {project.year}
                    </span>
                  </div>

                  <p className="mt-1.5 font-serif text-sm text-ink/90">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-ink/20 pt-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                    {project.stack.join(' · ')}
                  </span>

                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={safeHref(project.liveUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 font-display text-xs font-semibold uppercase tracking-[0.1em] text-vermilion hover:underline"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={safeHref(project.repoUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 font-display text-xs font-semibold uppercase tracking-[0.1em] text-ink hover:text-vermilion"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {project.isUserAdded && (
                      <button
                        type="button"
                        onClick={() => handleRemoveUserProject(project.id)}
                        aria-label={`Remove ${project.title}`}
                        className="inline-flex h-9 w-9 items-center justify-center text-ink-muted hover:text-vermilion cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl border border-ink bg-paper p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-ink/25 pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
                  {selectedProject.category} · {selectedProject.year}
                </p>
                <h3
                  id="project-detail-title"
                  className="mt-1 font-display text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-11 w-11 items-center justify-center border border-ink/30 text-ink hover:bg-ink hover:text-paper cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden border border-ink/30 bg-linen">
              <Image
                src={selectedProject.imageSrc}
                alt={`${selectedProject.title} homepage`}
                fill
                sizes="(max-width: 768px) 95vw, 640px"
                referrerPolicy="no-referrer"
                className="object-cover object-top"
              />
            </div>

            <p className="mt-4 font-serif text-base text-ink">
              {selectedProject.summary}
            </p>

            <p className="mt-2 font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
              {selectedProject.stack.join(' · ')}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {selectedProject.liveUrl && (
                <a
                  href={safeHref(selectedProject.liveUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-vermilion px-5 py-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-paper hover:opacity-90"
                >
                  <span>Visit Live</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {selectedProject.repoUrl && (
                <a
                  href={safeHref(selectedProject.repoUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-ink px-5 py-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-paper hover:bg-vermilion"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Project Modal */}
      {addModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4"
          onClick={() => setAddModalOpen(false)}
        >
          <div
            className="w-full max-w-lg border border-ink bg-paper p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-ink/25 pb-4">
              <h3
                id="add-project-title"
                className="font-display text-3xl font-bold uppercase tracking-tight text-ink"
              >
                Add Project
              </h3>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                aria-label="Close add project form"
                className="inline-flex h-11 w-11 items-center justify-center border border-ink/30 text-ink hover:bg-ink hover:text-paper cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} noValidate className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="proj-title"
                  className="block font-mono text-xs uppercase tracking-[0.1em] text-ink"
                >
                  Title *
                </label>
                <input
                  id="proj-title"
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  placeholder="Project name"
                  className="mt-1.5 min-h-[44px] w-full border border-ink/40 bg-vellum px-3 py-2 font-serif text-sm text-ink placeholder:text-ink-muted/70"
                />
                {errors.title && (
                  <p role="alert" className="mt-1 font-mono text-xs text-vermilion">
                    {errors.title}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="proj-category"
                    className="block font-mono text-xs uppercase tracking-[0.1em] text-ink"
                  >
                    Category
                  </label>
                  <select
                    id="proj-category"
                    value={draft.category}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        category: e.target.value as ProjectCategory,
                      })
                    }
                    className="mt-1.5 min-h-[44px] w-full border border-ink/40 bg-vellum px-3 py-2 font-serif text-sm text-ink"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="proj-year"
                    className="block font-mono text-xs uppercase tracking-[0.1em] text-ink"
                  >
                    Year
                  </label>
                  <input
                    id="proj-year"
                    type="text"
                    value={draft.year}
                    onChange={(e) => setDraft({ ...draft, year: e.target.value })}
                    placeholder="2026"
                    className="mt-1.5 min-h-[44px] w-full border border-ink/40 bg-vellum px-3 py-2 font-mono text-sm text-ink"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="proj-summary"
                  className="block font-mono text-xs uppercase tracking-[0.1em] text-ink"
                >
                  Tagline *
                </label>
                <input
                  id="proj-summary"
                  type="text"
                  value={draft.summary}
                  onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                  placeholder="Short tagline"
                  className="mt-1.5 min-h-[44px] w-full border border-ink/40 bg-vellum px-3 py-2 font-serif text-sm text-ink placeholder:text-ink-muted/70"
                />
                {errors.summary && (
                  <p role="alert" className="mt-1 font-mono text-xs text-vermilion">
                    {errors.summary}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="proj-stack"
                  className="block font-mono text-xs uppercase tracking-[0.1em] text-ink"
                >
                  Stack *
                </label>
                <input
                  id="proj-stack"
                  type="text"
                  value={draft.stackText}
                  onChange={(e) =>
                    setDraft({ ...draft, stackText: e.target.value })
                  }
                  placeholder="Next.js, TypeScript"
                  className="mt-1.5 min-h-[44px] w-full border border-ink/40 bg-vellum px-3 py-2 font-mono text-sm text-ink placeholder:text-ink-muted/70"
                />
                {errors.stackText && (
                  <p role="alert" className="mt-1 font-mono text-xs text-vermilion">
                    {errors.stackText}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="proj-live"
                    className="block font-mono text-xs uppercase tracking-[0.1em] text-ink"
                  >
                    Live URL (https)
                  </label>
                  <input
                    id="proj-live"
                    type="url"
                    value={draft.liveUrl}
                    onChange={(e) => setDraft({ ...draft, liveUrl: e.target.value })}
                    placeholder="https://..."
                    className="mt-1.5 min-h-[44px] w-full border border-ink/40 bg-vellum px-3 py-2 font-mono text-xs text-ink placeholder:text-ink-muted/70"
                  />
                  {errors.liveUrl && (
                    <p role="alert" className="mt-1 font-mono text-xs text-vermilion">
                      {errors.liveUrl}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="proj-repo"
                    className="block font-mono text-xs uppercase tracking-[0.1em] text-ink"
                  >
                    GitHub URL (https)
                  </label>
                  <input
                    id="proj-repo"
                    type="url"
                    value={draft.repoUrl}
                    onChange={(e) => setDraft({ ...draft, repoUrl: e.target.value })}
                    placeholder="https://github.com/..."
                    className="mt-1.5 min-h-[44px] w-full border border-ink/40 bg-vellum px-3 py-2 font-mono text-xs text-ink placeholder:text-ink-muted/70"
                  />
                  {errors.repoUrl && (
                    <p role="alert" className="mt-1 font-mono text-xs text-vermilion">
                      {errors.repoUrl}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="min-h-[44px] border border-ink/40 px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.1em] text-ink hover:bg-vellum cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] rounded-[2px] bg-ink px-5 py-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-paper hover:bg-vermilion cursor-pointer"
                >
                  Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
