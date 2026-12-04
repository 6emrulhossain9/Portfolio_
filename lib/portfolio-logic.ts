import {
  ProjectCategory,
  ProjectItem,
  ResumeFocus,
  SkillGroup,
} from './portfolio-data';
import { sanitizeText, validateExternalUrl } from './security';

export type ProjectFilter = 'All' | ProjectCategory;

export function filterProjects(
  projects: ProjectItem[],
  filter: ProjectFilter
): ProjectItem[] {
  if (filter === 'All') return projects;
  return projects.filter((item) => item.category === filter);
}

export interface NewProjectDraft {
  title: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  stackText: string;
  liveUrl: string;
  repoUrl: string;
}

export interface ProjectValidationResult {
  ok: boolean;
  project?: ProjectItem;
  errors: Record<string, string>;
}

export function validateNewProjectInput(
  draft: NewProjectDraft
): ProjectValidationResult {
  const errors: Record<string, string> = {};

  const title = sanitizeText(draft.title, 70);
  const year = sanitizeText(draft.year, 16) || '2026';
  const summary = sanitizeText(draft.summary, 180);
  const stack = draft.stackText
    .split(',')
    .map((item) => sanitizeText(item, 28))
    .filter(Boolean)
    .slice(0, 6);

  if (title.length < 2) {
    errors.title = 'Enter a project title (at least 2 characters).';
  }

  if (summary.length < 4) {
    errors.summary = 'Add a short tagline.';
  }

  if (stack.length === 0) {
    errors.stackText = 'Add at least one technology (comma-separated).';
  }

  const liveCheck = validateExternalUrl(draft.liveUrl);
  if (!liveCheck.valid && liveCheck.error) {
    errors.liveUrl = liveCheck.error;
  }

  const repoCheck = validateExternalUrl(draft.repoUrl);
  if (!repoCheck.valid && repoCheck.error) {
    errors.repoUrl = repoCheck.error;
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  return {
    ok: true,
    errors: {},
    project: {
      id: `user-${slug || 'project'}-${Date.now()}`,
      title,
      category: draft.category,
      year,
      summary,
      stack,
      liveUrl: liveCheck.normalized || undefined,
      repoUrl: repoCheck.normalized || undefined,
      badge: draft.category === 'Web Apps' ? 'NEW' : undefined,
      imageSrc: '/projects/aster-home.png',
      isUserAdded: true,
    },
  };
}

export function matchesResumeFocus(
  group: SkillGroup,
  focus: ResumeFocus
): boolean {
  if (focus === 'All') return true;
  return group.domain === focus;
}

export function formatFigureNumber(index: number): string {
  const num = index + 1;
  return `Fig. ${String(num).padStart(2, '0')}`;
}
