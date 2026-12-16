import 'dotenv/config';
import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { runBrokerageAssistant } from './server/geminiAssistant.ts';
import {
  getBoatBySlug,
  getLegacyBoatRedirects,
  getRelatedBoats,
  queryInventory,
} from './server/inventoryStore.ts';
import { checkRateLimit, processLeadSubmission } from './server/leadService.ts';
import { generateRobotsTxt, generateSitemapXml, injectRouteSeo } from './server/seoRenderer.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

const LEGACY_REDIRECTS: Record<string, string> = {
  '/boats': '/listings',
  '/inventory': '/listings',
  '/boats-for-sale': '/listings',
  '/buy': '/listings',
  '/sell': '/seller-representation',
  '/concierge': '/buyer-concierge',
  '/private-buyer-concierge': '/buyer-concierge',
  '/get-financing': '/financing',
  '/boat-valuation': '/valuation',
  '/free-valuation': '/valuation',
  '/about': '/contact',
  ...getLegacyBoatRedirects(),
};

function parseOptionalNumber(val: unknown): number | undefined {
  if (typeof val !== 'string' || val.trim() === '') return undefined;
  const parsed = Number(val);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function parseCsvList(val: unknown): string[] | undefined {
  if (typeof val !== 'string' || val.trim() === '') return undefined;
  const parts = val
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : undefined;
}

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  // Basic security headers compatible with AI Studio preview iframe
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Permanent 301 redirects for legacy URL preservation
  app.use((req, res, next) => {
    if (req.method === 'GET') {
      const normalized = req.path.replace(/\/+$/, '').toLowerCase();
      const target = LEGACY_REDIRECTS[normalized];
      if (target) {
        res.redirect(301, target);
        return;
      }
    }
    next();
  });

  // SEO endpoints: XML Sitemap & robots.txt
  app.get('/sitemap.xml', async (_req, res) => {
    try {
      const xml = await generateSitemapXml();
      res.type('application/xml').setHeader('Cache-Control', 'public, max-age=3600').send(xml);
    } catch {
      res.status(500).send('Unable to generate sitemap');
    }
  });

  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain').setHeader('Cache-Control', 'public, max-age=86400').send(generateRobotsTxt());
  });

  // Centralized Single-Source-of-Truth Inventory API
  app.get('/api/inventory', async (req, res) => {
    try {
      const rawTrailer = typeof req.query.trailer === 'string' ? req.query.trailer : 'all';
      const trailer: 'all' | 'included' | 'excluded' =
        rawTrailer === 'included' || rawTrailer === 'excluded' ? rawTrailer : 'all';

      const data = await queryInventory({
        q: typeof req.query.q === 'string' ? req.query.q : undefined,
        manufacturer: typeof req.query.manufacturer === 'string' ? req.query.manufacturer : undefined,
        brands: parseCsvList(req.query.brands),
        model: typeof req.query.model === 'string' ? req.query.model : undefined,
        boatType: typeof req.query.boatType === 'string' ? req.query.boatType : undefined,
        categories: parseCsvList(req.query.categories),
        status: typeof req.query.status === 'string' ? req.query.status : undefined,
        trailer,
        minPrice: parseOptionalNumber(req.query.minPrice),
        maxPrice: parseOptionalNumber(req.query.maxPrice),
        minYear: parseOptionalNumber(req.query.minYear),
        maxYear: parseOptionalNumber(req.query.maxYear),
        minLength: parseOptionalNumber(req.query.minLength),
        maxLength: parseOptionalNumber(req.query.maxLength),
        maxHours: parseOptionalNumber(req.query.maxHours),
        featuredOnly: req.query.featured === 'true',
        sort: (typeof req.query.sort === 'string' ? req.query.sort : 'year-desc') as
          | 'featured'
          | 'price-asc'
          | 'price-desc'
          | 'year-desc'
          | 'year-asc'
          | 'recent'
          | 'hours-asc'
          | 'length-desc',
      });
      res.setHeader('Cache-Control', 'public, max-age=30, stale-while-revalidate=30').json(data);
    } catch {
      res.status(500).json({ error: 'Unable to load boat inventory at this time.' });
    }
  });

  app.get('/api/inventory/:slug', async (req, res) => {
    try {
      const boat = await getBoatBySlug(req.params.slug);
      if (!boat) {
        res.status(404).json({ error: 'Boat listing not found.' });
        return;
      }
      const related = await getRelatedBoats(boat, 3);
      res.setHeader('Cache-Control', 'public, max-age=30, stale-while-revalidate=30').json({ boat, related });
    } catch {
      res.status(500).json({ error: 'Unable to load listing details.' });
    }
  });

  // Validated & Rate-Limited Lead / Inquiry Submission API
  app.post('/api/inquiries', async (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`inquiry:${ip}`, 10, 15 * 60 * 1000)) {
      res.status(429).json({
        ok: false,
        message:
          'Too many inquiries submitted in a short window. Please wait a few minutes or call Bentley Dockside directly at (705) 706-1045.',
        error: 'RATE_LIMITED',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    const result = await processLeadSubmission(body);
    res.status(result.statusCode).json(result.body);
  });

  // Server-Side Gemini AI Brokerage Assistant API (Rate Limited)
  app.post('/api/assistant/chat', async (req, res) => {
    const ip = getClientIp(req);
    if (!checkRateLimit(`assistant:${ip}`, 30, 10 * 60 * 1000)) {
      res.status(429).json({
        error:
          'You have reached the assistant message limit for now. Please wait a few minutes or call/text Bentley Dockside directly at (705) 706-1045.',
      });
      return;
    }

    try {
      const raw = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
      const rawMessages = Array.isArray(raw.messages) ? raw.messages : [];
      const sanitizedMessages = rawMessages
        .filter(
          (m): m is { role: 'user' | 'assistant'; content: string } =>
            Boolean(m) &&
            typeof m === 'object' &&
            ((m as Record<string, unknown>).role === 'user' ||
              (m as Record<string, unknown>).role === 'assistant') &&
            typeof (m as Record<string, unknown>).content === 'string' &&
            ((m as Record<string, unknown>).content as string).trim().length > 0,
        )
        .map((m) => ({
          role: m.role,
          content: m.content.trim().slice(0, 1500),
        }));

      if (sanitizedMessages.length === 0) {
        res.status(400).json({ error: 'Please enter a message to start the conversation.' });
        return;
      }

      const currentRoute = typeof raw.currentRoute === 'string' ? raw.currentRoute.slice(0, 200) : '/';
      const activeBoatSlug =
        typeof raw.activeBoatSlug === 'string' ? raw.activeBoatSlug.slice(0, 120) : undefined;

      const assistantReply = await runBrokerageAssistant({
        messages: sanitizedMessages,
        currentRoute,
        activeBoatSlug,
      });

      res.json(assistantReply);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : '';
      if (message === 'GEMINI_API_KEY_MISSING') {
        res.status(503).json({
          error:
            'The Bentley Dockside Assistant is currently awaiting its Gemini API configuration. Please reach Bentley Dockside directly at (705) 706-1045 or info@bentleydockside.com.',
        });
        return;
      }
      res.status(500).json({
        error:
          'The Bentley Dockside Assistant encountered a temporary issue. Please try again or contact Bentley Dockside directly at (705) 706-1045.',
      });
    }
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const rawHtml = await fs.readFile(path.resolve(__dirname, 'index.html'), 'utf-8');
        const seoHtml = await injectRouteSeo(rawHtml, url);
        const transformed = await vite.transformIndexHtml(url, seoHtml);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(transformed);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '7d',
      }),
    );

    app.use('*', async (req, res) => {
      try {
        const rawHtml = await fs.readFile(path.resolve(distDir, 'index.html'), 'utf-8');
        const seoHtml = await injectRouteSeo(rawHtml, req.originalUrl);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(seoHtml);
      } catch {
        res.status(500).send('Application build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Bentley Dockside server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
