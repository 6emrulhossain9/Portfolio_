import test from 'node:test';
import assert from 'node:assert/strict';
import {
  safeHref,
  sanitizeText,
  validateExternalUrl,
  validateImageFile,
  MAX_UPLOAD_BYTES,
} from './security';
import {
  filterProjects,
  formatFigureNumber,
  matchesResumeFocus,
  validateNewProjectInput,
} from './portfolio-logic';
import { ACHIEVEMENT_METRICS, INITIAL_PROJECTS, UNIFIED_RESUME } from './portfolio-data';

test('validateExternalUrl allows https URLs and rejects javascript/data/http schemes', () => {
  assert.equal(validateExternalUrl('https://aster.knowfriend.workers.dev/').valid, true);
  assert.equal(validateExternalUrl('https://quietpages.ai.studio').valid, true);
  assert.equal(validateExternalUrl('').valid, true);

  assert.equal(validateExternalUrl('javascript:alert(1)').valid, false);
  assert.equal(validateExternalUrl('DATA:text/html,<script>alert(1)</script>').valid, false);
  assert.equal(validateExternalUrl('http://insecure.example.com').valid, false);
  assert.equal(validateExternalUrl('https://user:pass@example.com').valid, false);
});

test('safeHref permits safe protocols and neutralizes XSS vectors', () => {
  assert.equal(safeHref('mailto:6emrulhossain9@gmail.com'), 'mailto:6emrulhossain9@gmail.com');
  assert.equal(safeHref('tel:+8801753990590'), 'tel:+8801753990590');
  assert.equal(safeHref('javascript:alert(document.cookie)'), '#');
});

test('validateImageFile enforces JPEG/PNG/WebP allowlist and rejects SVG or oversized files', () => {
  assert.equal(
    validateImageFile({ type: 'image/jpeg', size: 1024 * 500, name: 'shot.jpg' }).valid,
    true
  );
  assert.equal(
    validateImageFile({ type: 'image/svg+xml', size: 1200, name: 'xss.svg' }).valid,
    false
  );
  assert.equal(
    validateImageFile({ type: 'image/png', size: MAX_UPLOAD_BYTES + 1, name: 'huge.png' }).valid,
    false
  );
});

test('sanitizeText strips control characters and caps length', () => {
  assert.equal(sanitizeText('  Hello\u0000\nWorld  ', 10), 'Hello Worl');
});

test('filterProjects includes Aster and QuietPages and excludes removed projects', () => {
  const all = filterProjects(INITIAL_PROJECTS, 'All');
  assert.equal(all.length, INITIAL_PROJECTS.length);

  const webApps = filterProjects(INITIAL_PROJECTS, 'Web Apps');
  assert.equal(webApps.length, 2);
  assert.equal(webApps[0].title, 'Aster');
  assert.equal(webApps[0].liveUrl, 'https://aster.knowfriend.workers.dev/');
  assert.equal(webApps[1].title, 'QuietPages');
  assert.equal(webApps[1].liveUrl, 'https://quietpages.ai.studio');

  const titles = INITIAL_PROJECTS.map((item) => item.title.toLowerCase());
  assert.equal(titles.some((t) => t.includes('findfriend')), false);
  assert.equal(titles.some((t) => t.includes('nub')), false);
  assert.equal(titles.some((t) => t.includes('opengl')), false);
  assert.equal(INITIAL_PROJECTS.every((item) => item.imageSrc.startsWith('/projects/')), true);
  assert.equal(ACHIEVEMENT_METRICS[3].overline, 'Experience');
});

test('validateNewProjectInput rejects unsafe URLs and accepts clean web projects', () => {
  const bad = validateNewProjectInput({
    title: 'Test App',
    category: 'Web Apps',
    year: '2026',
    summary: 'Web utility.',
    stackText: 'Next.js, TypeScript',
    liveUrl: 'javascript:alert(1)',
    repoUrl: '',
  });
  assert.equal(bad.ok, false);
  assert.ok(bad.errors.liveUrl);

  const good = validateNewProjectInput({
    title: 'Cipher Lab',
    category: 'Web Apps',
    year: '2026',
    summary: 'Browser XOR inspector.',
    stackText: 'Next.js, TypeScript, Tailwind',
    liveUrl: 'https://cipher-lab.example.com',
    repoUrl: 'https://github.com/6emrulhossain9/cipher-lab',
  });
  assert.equal(good.ok, true);
  assert.equal(good.project?.title, 'Cipher Lab');
  assert.equal(good.project?.stack.length, 3);
  assert.equal(good.project?.badge, 'NEW');
});

test('matchesResumeFocus and formatFigureNumber behave deterministically', () => {
  const secGroup = UNIFIED_RESUME.skillGroups[0];
  assert.equal(matchesResumeFocus(secGroup, 'All'), true);
  assert.equal(matchesResumeFocus(secGroup, 'Cybersecurity'), true);
  assert.equal(matchesResumeFocus(secGroup, 'Cloud & DevOps'), false);
  assert.equal(formatFigureNumber(0), 'Fig. 01');
  assert.equal(formatFigureNumber(9), 'Fig. 10');
});
