import test from 'node:test';
import assert from 'node:assert/strict';
import { createRateLimiter, sanitizeText, validateContactPayload } from './security.ts';
import { maskEmail, maskIp } from './logger.ts';

test('sanitizeText strips angle brackets and control characters', () => {
  const clean = sanitizeText('  <script>alert(1)</script>\u0007Hola  ', 80);
  assert.equal(clean, 'scriptalert(1)/script Hola');
});

test('validateContactPayload validates and normalizes subject allowlist', () => {
  const valid = validateContactPayload({
    name: 'Carlos Vega',
    email: 'CARLOS@EJEMPLO.UY',
    subject: 'Unknown injected value',
    message: 'Necesitamos presupuesto para una galería en Montevideo.',
  });
  assert.equal(valid.isValid, true);
  assert.equal(valid.sanitized?.email, 'carlos@ejemplo.uy');
  assert.equal(valid.sanitized?.subject, 'Página web estática');
});

test('validateContactPayload rejects malformed payloads', () => {
  const invalid = validateContactPayload({
    name: 'A',
    email: 'invalid',
    message: 'short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);
});

test('createRateLimiter enforces maxRequests within sliding window', () => {
  const limiter = createRateLimiter({ windowMs: 60_000, maxRequests: 2 });
  assert.equal(limiter.check('ip1', 1_000).allowed, true);
  assert.equal(limiter.check('ip1', 2_000).allowed, true);
  const third = limiter.check('ip1', 3_000);
  assert.equal(third.allowed, false);
  assert.ok(third.retryAfterSeconds >= 1);
  // After window expires, request is allowed again
  assert.equal(limiter.check('ip1', 62_000).allowed, true);
});

test('maskEmail and maskIp redact PII for structured logs', () => {
  assert.equal(maskEmail('beatriz@piedramora.uy'), 'b***@piedramora.uy');
  assert.equal(maskIp('192.168.10.42'), '192.168.*.*');
});
