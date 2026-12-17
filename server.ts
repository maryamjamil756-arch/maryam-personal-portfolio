import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  generatePortfolioReply,
  getConfiguredApiKey,
} from './src/lib/assistantHandler';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

app.get('/api/assistant/status', (_req, res) => {
  const apiKey = getConfiguredApiKey();
  res.json({
    configured: Boolean(apiKey),
    mode: apiKey ? 'live' : 'demo',
  });
});

app.post('/api/assistant', async (req, res) => {
  const question = typeof req.body?.question === 'string' ? req.body.question : '';
  const result = await generatePortfolioReply(question);
  res.status(result.status).json(result.body);
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Creative Intelligence portfolio server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
