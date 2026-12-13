import type { Request, Response, NextFunction } from 'express';

export interface SanitizedContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof SanitizedContactPayload, string>>;
  sanitized?: SanitizedContactPayload;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTROL_CHARS = /[\u0000-\u001F\u007F]/g;

const ALLOWED_SUBJECTS = new Set([
  'Página web estática',
  'Arquitectura y espacio expositivo',
  'Identidad y señalética',
  'Publicación o catálogo',
]);

export function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(CONTROL_CHARS, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function validateContactPayload(body: unknown): ContactValidationResult {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      isValid: false,
      errors: { message: 'Formato de solicitud inválido.' },
    };
  }

  const raw = body as Record<string, unknown>;
  const name = sanitizeText(raw.name, 120);
  const email = sanitizeText(raw.email, 160).toLowerCase();
  const rawSubject = sanitizeText(raw.subject, 120);
  const subject = ALLOWED_SUBJECTS.has(rawSubject) ? rawSubject : 'Página web estática';
  const message = sanitizeText(raw.message, 2000);

  const errors: Partial<Record<keyof SanitizedContactPayload, string>> = {};

  if (name.length < 2) {
    errors.name = 'Indica tu nombre completo (mínimo 2 caracteres).';
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Introduce una dirección de correo electrónico válida.';
  }

  if (message.length < 10) {
    errors.message = 'Cuéntanos brevemente tu consulta (mínimo 10 caracteres).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: {},
    sanitized: { name, email, subject, message },
  };
}

export function securityHeadersMiddleware(_req: Request, res: Response, next: NextFunction): void {
  // Layered HTTP security headers (iframe-compatible CSP for AI Studio preview)
  res.setHeader(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob:",
      "connect-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; '),
  );
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  res.setHeader('X-XSS-Protection', '0');
  next();
}

export interface RateLimiterOptions {
  windowMs: number;
  maxRequests: number;
}

export function createRateLimiter({ windowMs, maxRequests }: RateLimiterOptions) {
  const buckets = new Map<string, number[]>();

  return {
    check(key: string, now = Date.now()): { allowed: boolean; retryAfterSeconds: number } {
      const cutoff = now - windowMs;
      const history = (buckets.get(key) ?? []).filter((ts) => ts > cutoff);

      if (history.length >= maxRequests) {
        const oldest = history[0] ?? now;
        const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
        buckets.set(key, history);
        return { allowed: false, retryAfterSeconds };
      }

      history.push(now);
      buckets.set(key, history);
      return { allowed: true, retryAfterSeconds: 0 };
    },
  };
}
