import type { IncomingMessage, ServerResponse } from 'http';
import { getConfiguredApiKey } from '../../src/lib/assistantHandler';

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(data: unknown): void;
}

export default function handler(req: IncomingMessage, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = getConfiguredApiKey();
  res.status(200).json({
    configured: Boolean(apiKey),
    mode: apiKey ? 'live' : 'demo',
  });
}
