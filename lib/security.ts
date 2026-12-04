const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export function sanitizeText(value: string, maxLength: number): string {
  return value
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export interface UrlValidationResult {
  valid: boolean;
  normalized: string;
  error?: string;
}

export function validateExternalUrl(rawUrl: string): UrlValidationResult {
  const cleaned = rawUrl.trim();
  if (!cleaned) {
    return { valid: true, normalized: '' };
  }

  // Block dangerous schemes before URL parsing
  if (/^(javascript|data|vbscript|file):/i.test(cleaned)) {
    return {
      valid: false,
      normalized: '',
      error: 'Only secure https:// links are allowed.',
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(cleaned);
  } catch {
    return {
      valid: false,
      normalized: '',
      error: 'Enter a valid URL starting with https://',
    };
  }

  if (parsed.protocol !== 'https:') {
    return {
      valid: false,
      normalized: '',
      error: 'URL must use https://',
    };
  }

  if (parsed.username || parsed.password) {
    return {
      valid: false,
      normalized: '',
      error: 'URLs with embedded credentials are not permitted.',
    };
  }

  return {
    valid: true,
    normalized: parsed.toString(),
  };
}

export function safeHref(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '#';

  if (trimmed.startsWith('mailto:') || trimmed.startsWith('tel:')) {
    return trimmed;
  }

  const check = validateExternalUrl(trimmed);
  return check.valid && check.normalized ? check.normalized : '#';
}

export interface ImageValidationResult {
  valid: boolean;
  error?: string;
}

export function validateImageFile(file: {
  type: string;
  size: number;
  name: string;
}): ImageValidationResult {
  if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
    return {
      valid: false,
      error: 'Only JPEG, PNG, or WebP images are supported.',
    };
  }

  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    return {
      valid: false,
      error: 'Image must be smaller than 5 MB.',
    };
  }

  return { valid: true };
}
