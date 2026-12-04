'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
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
import dhakaImg from '@/src/assets/images/photo_dhaka_rain_1796364120305.jpg';

const STORAGE_KEY = 'emrul_portfolio_projects_v2';
const STORAGE_EVENT = 'emrul-projects-updated';
const FILTERS: ProjectFilter[] = ['All', 'Vibe Coded', 'Web & Desktop', 'Security'];
const CATEGORIES: ProjectCategory[] = ['Vibe Coded', 'Web & Desktop', 'Security'];

const EMPTY_DRAFT: NewProjectDraft = {
  title: '',
  category: 'Vibe Coded',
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
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [draft, setDraft] = useState<NewProjectDraft>(EMPTY_DRAFT);
  const [errors, setErrors] = useState<Record<string, string>>({});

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

  const visibleProjects = filterProjects(projects, activeFilter);
  const featured = projects[0];

  return (
    <section id="projects" className="no-print border-b border-ink/30 py-12 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Miranda Monumental Ink Banner + Vintage Circular Postmark Stamp */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="flex items-center justify-center bg-ink px-4 pt-5 pb-3 sm:px-8 sm:pt-7 sm:pb-5 lg:col-span-9">
            <h2 className="font-display text-[clamp(4rem,13vw,12rem)] font-bold uppercase leading-[0.82] tracking-[-0.025em] text-paper text-center">
              Projects
            </h2>
          </div>

          <div className="flex items-center justify-center border border-ink/30 bg-vellum/50 p-6 lg:col-span-3">
            <div className="relative flex h-40 w-40 items-center justify-center rounded-full border-2 border-ink sm:h-44 sm:w-44">
              <div className="stamp-spin absolute inset-2 rounded-full border border-dashed border-ink/60" />
              <div className="text-center">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  Dhaka · BD
                </p>
                <p className="mt-1 font-display text-2xl font-bold uppercase leading-none text-vermilion">
                  Vibe
                  <br />
                  Coded
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                  Edition 2026
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Miranda Two-Column "UPCOMING NEXT" + "THINK, CREATE, DELIVER" + Oval Sliding Button */}
        <div className="mt-10 grid grid-cols-1 gap-10 border-b border-ink/25 pb-12 lg:grid-cols-12 lg:gap-0">
          {/* Left: Featured Live Entry */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 lg:col-span-7 lg:border-r lg:border-ink/25 lg:pr-10">
            <div className="flex flex-col justify-between sm:col-span-5 sm:border-r sm:border-ink/20 sm:pr-6">
              <div>
                <h3 className="font-display text-4xl font-bold uppercase leading-[0.9] tracking-tight text-ink">
                  Featured
                  <br />
                  Build
                </h3>
                <p className="mt-3 font-serif text-base leading-snug text-ink/90">
                  Fresh entry – live vibe-coded web app shipped with modern TypeScript.
                </p>
              </div>
              <p className="mt-4 font-serif text-xs text-ink-muted">
                <strong className="font-display uppercase tracking-wider text-ink">
                  Tip!
                </strong>{' '}
                Click any card to inspect
              </p>
            </div>

            {featured && (
              <div className="sm:col-span-7">
                <button
                  type="button"
                  onClick={() => setSelectedProject(featured)}
                  aria-label={`Inspect ${featured.title}`}
                  className="group block w-full text-left cursor-pointer"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-ink/35 bg-ink">
                    <Image
                      src={dhakaImg}
                      alt={featured.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 35vw"
                      referrerPolicy="no-referrer"
                      className="object-cover opacity-90 transition-transform duration-300 ease-out group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-paper">
                      <span className="font-display text-2xl font-bold uppercase tracking-tight">
                        {featured.title}
                      </span>
                      <span className="font-mono text-xs tabular-nums">
                        {featured.year}
                      </span>
                    </div>
                  </div>
                  <p className="mt-3 font-serif text-sm leading-snug text-ink-muted">
                    {featured.summary}
                  </p>
                </button>
              </div>
            )}
          </div>

          {/* Right: Think, Create, Deliver + Miranda Signature Oval Sliding-Arrow Button */}
          <div className="flex flex-col justify-between lg:col-span-5 lg:pl-10">
            <div>
              <h3 className="font-display text-5xl font-bold uppercase leading-[0.88] tracking-tight text-ink sm:text-6xl">
                Think, Build
                <span className="block text-ink/90">Deliver</span>
              </h3>
              <p className="editorial-dropcap mt-4 font-serif text-base leading-relaxed text-ink">
                Rapid AI-assisted prototyping paired with hands-on testing, security mindset, and clean deployment.
              </p>
            </div>

            {/* Iconic Niccolò Miranda Oval Button: text slides right, arrow glides in from left */}
            <div className="mt-8">
              <button
                type="button"
                onClick={() => {
                  setErrors({});
                  setAddModalOpen(true);
                }}
                aria-label="Add Project"
                className="group relative flex h-24 w-full items-center justify-center overflow-hidden rounded-[50%] border border-ink/60 bg-vellum/45 transition-colors duration-200 hover:bg-vellum cursor-pointer sm:h-28"
              >
                <span className="inline-flex items-center gap-2 font-display text-4xl font-bold uppercase tracking-tight text-ink transition-transform duration-300 ease-out group-hover:translate-x-[160%] sm:text-5xl">
                  <Plus className="h-7 w-7 stroke-[2.2]" aria-hidden="true" />
                  <span>Add Project</span>
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex -translate-x-full items-center justify-center text-ink transition-transform duration-300 ease-out group-hover:translate-x-0"
                >
                  <ArrowRight className="h-12 w-12 stroke-[1.6]" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 border border-ink/30 bg-vellum p-1"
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

          <p className="font-mono text-xs text-ink-muted tabular-nums">
            {visibleProjects.length} Entries
          </p>
        </div>

        {/* Broadsheet Project Grid */}
        {visibleProjects.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-serif text-lg text-ink-muted">
              No projects in this category yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('All')}
              className="mt-4 inline-flex min-h-[44px] items-center border border-ink px-5 py-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:bg-ink hover:text-paper cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, index) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between border border-ink/30 bg-vellum/55 p-5 transition-colors duration-150 hover:border-ink"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.title}`}
                    className="flex aspect-[16/10] w-full flex-col justify-between border border-ink/25 bg-ink p-4 text-left text-paper transition-transform duration-200 group-hover:-translate-y-0.5 cursor-pointer"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] text-paper/70 tabular-nums">
                      <span>NO. {String(index + 1).padStart(2, '0')}</span>
                      <span>{project.year}</span>
                    </div>
                    <p className="font-display text-3xl font-bold uppercase leading-[0.9] tracking-tight">
                      {project.title}
                    </p>
                    <p className="font-mono text-[11px] text-paper/75 truncate">
                      {project.stack.join(' · ')}
                    </p>
                  </button>

                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-ink truncate">
                        {project.title}
                      </h3>
                      {project.badge && (
                        <span className="rounded-[2px] bg-vermilion px-1.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider text-paper shrink-0">
                          {project.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-1.5 font-serif text-sm leading-snug text-ink/90">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-ink/20 pt-3">
                  <span className="font-mono text-[11px] text-ink-muted">
                    {project.category}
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-xl border border-ink bg-paper p-6 sm:p-8"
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

            <p className="mt-5 font-serif text-base leading-relaxed text-ink">
              {selectedProject.summary}
            </p>

            <div className="mt-5 border-t border-ink/20 pt-4">
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
                Stack
              </p>
              <p className="mt-1 font-serif text-sm text-ink">
                {selectedProject.stack.join(' · ')}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {selectedProject.liveUrl && (
                <a
                  href={safeHref(selectedProject.liveUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-vermilion px-5 py-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-paper hover:opacity-90"
                >
                  <span>Open Live App</span>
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
                  <span>View Repository</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Vibe-Coded Project Modal */}
      {addModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4"
          onClick={() => setAddModalOpen(false)}
        >
          <div
            className="w-full max-w-lg border border-ink bg-paper p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-ink/25 pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
                  Vibe-Coded Showcase
                </p>
                <h3
                  id="add-project-title"
                  className="mt-1 font-display text-3xl font-bold uppercase tracking-tight text-ink"
                >
                  Add Project
                </h3>
              </div>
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
                  Project Title *
                </label>
                <input
                  id="proj-title"
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  placeholder="e.g. Cipher Lab"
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
                    Date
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
                  One-Line Description *
                </label>
                <input
                  id="proj-summary"
                  type="text"
                  value={draft.summary}
                  onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                  placeholder="Concise summary of what it does."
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
                  Tech Stack (comma-separated) *
                </label>
                <input
                  id="proj-stack"
                  type="text"
                  value={draft.stackText}
                  onChange={(e) =>
                    setDraft({ ...draft, stackText: e.target.value })
                  }
                  placeholder="Next.js, TypeScript, Tailwind"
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
                    placeholder="https://app.example.com"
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
                  Publish Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
