import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import {
  createLedgerEntry,
  deleteLedgerEntry,
  listLedger,
  resetLedgerDemo,
  updateLedgerEntryCash,
} from './server/ledgerStore.ts';
import { synthesizeNaturalSpeech } from './server/ttsService.ts';

async function startServer(): Promise<void> {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'vanitally' });
  });

  app.get('/api/ledger', (_req, res) => {
    try {
      const data = listLedger();
      res.json(data);
    } catch (error) {
      console.error('Failed to load ledger:', error);
      res.status(500).json({ error: 'Failed to load ledger.' });
    }
  });

  app.post('/api/ledger', (req, res) => {
    try {
      const result = createLedgerEntry(req.body ?? {});
      res.status(201).json(result);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Invalid ledger entry.';
      res.status(400).json({ error: message });
    }
  });

  app.patch('/api/ledger/:id', (req, res) => {
    try {
      const id = String(req.params.id || '').trim();
      if (!id) {
        res.status(400).json({ error: 'Entry ID is required.' });
        return;
      }
      const result = updateLedgerEntryCash(id, req.body?.cashPaid);
      res.json(result);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update entry.';
      const status = message.includes('not found') ? 404 : 400;
      res.status(status).json({ error: message });
    }
  });

  app.delete('/api/ledger/:id', (req, res) => {
    try {
      const id = String(req.params.id || '').trim();
      if (!id) {
        res.status(400).json({ error: 'Entry ID is required.' });
        return;
      }
      const result = deleteLedgerEntry(id);
      res.json(result);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete entry.';
      const status = message.includes('not found') ? 404 : 400;
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/ledger/reset', (_req, res) => {
    try {
      const result = resetLedgerDemo();
      res.json(result);
    } catch (error) {
      console.error('Failed to reset demo ledger:', error);
      res.status(500).json({ error: 'Failed to reset demo ledger.' });
    }
  });

  app.post('/api/tts', async (req, res) => {
    try {
      const result = await synthesizeNaturalSpeech({
        text: req.body?.text,
        language: req.body?.language,
      });
      res.json(result);
    } catch (error) {
      const status =
        typeof (error as { statusCode?: unknown })?.statusCode === 'number'
          ? (error as { statusCode: number }).statusCode
          : 500;
      const message =
        status < 500 && error instanceof Error
          ? error.message
          : 'Natural voice playback is temporarily unavailable.';
      if (status >= 500) {
        console.error('TTS synthesis error:', error);
      }
      res.status(status).json({ error: message });
    }
  });

  app.all('/api/*', (_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  app.use(
    (
      err: Error & { status?: number; type?: string },
      _req: express.Request,
      res: express.Response,
      next: express.NextFunction,
    ) => {
      if (err?.type === 'entity.parse.failed' || err?.status === 400) {
        res.status(400).json({ error: 'Invalid JSON request body.' });
        return;
      }
      if (err?.type === 'entity.too.large' || err?.status === 413) {
        res.status(413).json({ error: 'Request payload is too large.' });
        return;
      }
      next(err);
    },
  );

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`VaniTally running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start VaniTally server:', err);
  process.exit(1);
});
