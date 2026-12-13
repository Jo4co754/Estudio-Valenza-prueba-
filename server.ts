import express, { type Request, type Response, type NextFunction } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { logSecurityEvent, maskEmail, maskIp, requestAuditMiddleware } from './server/logger.ts';
import {
  createRateLimiter,
  securityHeadersMiddleware,
  validateContactPayload,
} from './server/security.ts';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Layer 1: Security headers & structured request audit logging
  app.use(securityHeadersMiddleware);
  app.use(requestAuditMiddleware);
  app.use(express.json({ limit: '16kb' }));

  const contactLimiter = createRateLimiter({
    windowMs: 60_000,
    maxRequests: 10,
  });

  // Layer 2: Rate-limited & validated contact inquiry endpoint
  app.post('/api/contact', (req: Request, res: Response) => {
    const requestId = String(res.locals.requestId ?? crypto.randomUUID());
    const clientKey = req.ip ?? 'unknown';
    const limitResult = contactLimiter.check(clientKey);

    if (!limitResult.allowed) {
      res.setHeader('Retry-After', String(limitResult.retryAfterSeconds));
      logSecurityEvent({
        level: 'warn',
        event: 'rate_limit_exceeded',
        requestId,
        method: req.method,
        path: req.path,
        status: 429,
        clientIp: maskIp(req.ip),
        detail: { retryAfterSeconds: limitResult.retryAfterSeconds },
      });
      res.status(429).json({
        ok: false,
        error: 'Has realizado demasiadas consultas seguidas. Inténtalo de nuevo en unos segundos.',
      });
      return;
    }

    const validation = validateContactPayload(req.body);
    if (!validation.isValid || !validation.sanitized) {
      logSecurityEvent({
        level: 'warn',
        event: 'contact_validation_rejected',
        requestId,
        method: req.method,
        path: req.path,
        status: 400,
        clientIp: maskIp(req.ip),
        detail: { invalidFields: Object.keys(validation.errors).join(',') },
      });
      res.status(400).json({
        ok: false,
        errors: validation.errors,
      });
      return;
    }

    const referenceId = `VAL-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    logSecurityEvent({
      level: 'info',
      event: 'contact_inquiry_accepted',
      requestId,
      method: req.method,
      path: req.path,
      status: 201,
      clientIp: maskIp(req.ip),
      detail: {
        referenceId,
        subject: validation.sanitized.subject,
        contactEmail: maskEmail(validation.sanitized.email),
      },
    });

    res.status(201).json({
      ok: true,
      referenceId,
      subject: validation.sanitized.subject,
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '1y',
        immutable: true,
      }),
    );
    app.use(
      express.static(distDir, {
        maxAge: '1d',
      }),
    );
    app.get('*', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.setHeader('Cache-Control', 'no-cache');
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  // Layer 3: Safe error boundary without leaking stack traces
  app.use((err: Error, req: Request, res: Response, _next: NextFunction) => {
    logSecurityEvent({
      level: 'error',
      event: 'unhandled_error',
      requestId: String(res.locals.requestId ?? ''),
      method: req.method,
      path: req.path,
      status: 500,
      detail: { errorName: err.name },
    });
    res.status(500).json({ ok: false, error: 'Error interno al procesar la solicitud.' });
  });

  app.listen(PORT, '0.0.0.0', () => {
    logSecurityEvent({
      level: 'info',
      event: 'server_started',
      detail: { port: PORT, mode: isProduction ? 'production' : 'development' },
    });
  });
}

startServer();
