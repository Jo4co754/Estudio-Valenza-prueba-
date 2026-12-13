import type { Request, Response, NextFunction } from 'express';
import crypto from 'node:crypto';

export type SecurityEventType =
  | 'http_access'
  | 'contact_inquiry_accepted'
  | 'contact_validation_rejected'
  | 'rate_limit_exceeded'
  | 'server_started'
  | 'unhandled_error';

export interface LogRecord {
  timestamp: string;
  level: 'info' | 'warn' | 'error';
  event: SecurityEventType;
  requestId?: string;
  method?: string;
  path?: string;
  status?: number;
  latencyMs?: number;
  clientIp?: string;
  detail?: Record<string, string | number | boolean>;
}

export function maskEmail(email: string): string {
  const trimmed = email.trim();
  const atIndex = trimmed.indexOf('@');
  if (atIndex <= 1) {
    return '***';
  }
  const local = trimmed.slice(0, atIndex);
  const domain = trimmed.slice(atIndex + 1);
  return `${local[0]}***@${domain}`;
}

export function maskIp(ip: string | undefined): string {
  if (!ip) return 'unknown';
  if (ip.includes(':')) {
    const parts = ip.split(':').filter(Boolean);
    return `${parts.slice(0, 2).join(':')}:****`;
  }
  const octets = ip.split('.');
  if (octets.length === 4) {
    return `${octets[0]}.${octets[1]}.*.*`;
  }
  return 'masked';
}

export function logSecurityEvent(record: Omit<LogRecord, 'timestamp'>): void {
  const entry: LogRecord = {
    timestamp: new Date().toISOString(),
    ...record,
  };
  process.stdout.write(`${JSON.stringify(entry)}\n`);
}

export function requestAuditMiddleware(req: Request, res: Response, next: NextFunction): void {
  const startedAt = performance.now();
  const requestId = crypto.randomUUID();
  res.locals.requestId = requestId;
  res.setHeader('X-Request-Id', requestId);

  res.on('finish', () => {
    // Skip logging high-frequency Vite internal asset/HMR noise in dev while preserving API & document logs
    if (req.path.startsWith('/@') || req.path.startsWith('/node_modules/')) {
      return;
    }
    const latencyMs = Math.round((performance.now() - startedAt) * 100) / 100;
    const status = res.statusCode;
    logSecurityEvent({
      level: status >= 500 ? 'error' : status >= 400 ? 'warn' : 'info',
      event: 'http_access',
      requestId,
      method: req.method,
      path: req.path,
      status,
      latencyMs,
      clientIp: maskIp(req.ip),
    });
  });

  next();
}
