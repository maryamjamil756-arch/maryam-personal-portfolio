import type { IncomingMessage, ServerResponse } from 'http';
import { generatePortfolioReply } from '../src/lib/assistantHandler';

interface VercelRequest extends IncomingMessage {
  body?: { question?: unknown } | string;
}

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(data: unknown): void;
}

async function readJsonBody(req: VercelRequest): Promise<{ question?: unknown }> {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body) as { question?: unknown };
    } catch {
      return {};
    }
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  if (chunks.length === 0) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8')) as { question?: unknown };
  } catch {
    return {};
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const body = await readJsonBody(req);
  const question = typeof body.question === 'string' ? body.question : '';
  const result = await generatePortfolioReply(question);
  res.status(result.status).json(result.body);
}
