import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { buildPortfolioGroundingText } from '../data/portfolioData';

export function getConfiguredApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return key;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isTransientCapacityError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return (
    msg.includes('503') ||
    msg.includes('UNAVAILABLE') ||
    msg.includes('high demand') ||
    msg.includes('429') ||
    msg.includes('RESOURCE_EXHAUSTED')
  );
}

export function cleanAssistantText(raw: string | undefined): string {
  if (!raw) return '';
  return raw
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*/g, '')
    .replace(/#{1,6}\s*/g, '')
    .trim();
}

export async function generatePortfolioReply(question: string): Promise<{
  status: number;
  body: Record<string, unknown>;
}> {
  const apiKey = getConfiguredApiKey();
  if (!apiKey) {
    return {
      status: 503,
      body: {
        configured: false,
        error: 'No AI API key is configured on the server. Running in Demo Preview mode.',
      },
    };
  }

  const trimmed = question.trim();
  if (!trimmed) {
    return {
      status: 400,
      body: { error: 'Please provide a question about Maryam Jamil.' },
    };
  }

  if (trimmed.length > 600) {
    return {
      status: 400,
      body: { error: 'Question must be 600 characters or fewer.' },
    };
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const systemInstruction = `You are a concise, helpful portfolio assistant representing Maryam Jamil, a BS Artificial Intelligence student (3rd Semester, 2025–2029) at Bahauddin Zakariya University, Multan.
Answer visitor questions strictly based on the verified portfolio facts below.
Rules:
- Keep answers warm, clear, professional, and concise (2–4 sentences unless listing specific coursework or projects).
- Output plain text ONLY. Do NOT use Markdown formatting such as **, *, #, or bullet asterisks.
- Never invent jobs, internships, certificates, GPA, research papers, unconfirmed tech stacks, or achievements not stated below.
- If asked about something outside Maryam's provided profile, state politely that it is not listed in her portfolio yet.
- Note that AI Mind Lab is an early project concept (not completed) if asked about it.

Verified Portfolio Facts:
${buildPortfolioGroundingText()}`;

  const attempts: { model: string; useLowThinking: boolean; delayMs: number }[] = [
    { model: 'gemini-4-hydrogen', useLowThinking: true, delayMs: 0 },
    { model: 'gemini-4-hydrogen', useLowThinking: true, delayMs: 350 },
    { model: 'gemini-3.5-flash-lite', useLowThinking: false, delayMs: 600 },
  ];

  let lastError: unknown = null;

  for (const attempt of attempts) {
    if (attempt.delayMs > 0) {
      await sleep(attempt.delayMs);
    }

    try {
      const response = await ai.models.generateContent({
        model: attempt.model,
        contents: trimmed,
        config: {
          systemInstruction,
          ...(attempt.useLowThinking
            ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
            : {}),
        },
      });

      const answer = cleanAssistantText(response.text);
      if (answer) {
        return {
          status: 200,
          body: {
            configured: true,
            answer,
          },
        };
      }
      lastError = new Error('Received an empty response from the AI service.');
    } catch (err: unknown) {
      lastError = err;
      if (!isTransientCapacityError(err)) {
        break;
      }
    }
  }

  const message = lastError instanceof Error ? lastError.message : 'Unexpected server error';
  return {
    status: 503,
    body: {
      configured: true,
      error: `The AI service is temporarily busy. Please try again in a moment. (${message})`,
    },
  };
}
